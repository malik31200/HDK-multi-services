type ContactEnvironment = {
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_EXPECTED_HOSTNAME?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
};

type ContactData = {
  name: string;
  phone: string;
  email: string;
  city: string;
  workType: string;
  message: string;
  turnstileToken: string;
};

const allowedWorkTypes = new Set([
  "Salle de bain",
  "Cuisine",
  "Séjour",
  "Peinture",
  "Placo",
  "Plomberie",
  "Parquet",
  "Montage de meubles",
  "Autre",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function jsonResponse(message: string, status: number): Response {
  return Response.json({ message }, { status });
}

function parseContactData(value: unknown): ContactData | null {
  if (!isRecord(value)) {
    return null;
  }

  const data = {
    name: text(value.name),
    phone: text(value.phone),
    email: text(value.email),
    city: text(value.city),
    workType: text(value.workType),
    message: text(value.message),
    turnstileToken: text(value.turnstileToken),
  };

  const phoneDigits = data.phone.replace(/\D/g, "").length;
  const validEmail =
    data.email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);

  if (
    data.name.length < 2 ||
    data.name.length > 100 ||
    phoneDigits < 7 ||
    phoneDigits > 20 ||
    !/^[+()\d.\-\s]+$/.test(data.phone) ||
    !validEmail ||
    data.city.length < 2 ||
    data.city.length > 100 ||
    !allowedWorkTypes.has(data.workType) ||
    data.message.length < 10 ||
    data.message.length > 5000 ||
    data.turnstileToken.length < 10 ||
    data.turnstileToken.length > 4096
  ) {
    return null;
  }

  return data;
}

export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: ContactEnvironment;
}): Promise<Response> {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonResponse("Format de demande invalide.", 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 16_384) {
    return jsonResponse("La demande est trop volumineuse.", 413);
  }

  let requestText: string;
  try {
    requestText = await request.text();
  } catch (error) {
    console.error("Contact form request body could not be read.", error);
    return jsonResponse("Le contenu de la demande est invalide.", 400);
  }

  if (new TextEncoder().encode(requestText).byteLength > 16_384) {
    return jsonResponse("La demande est trop volumineuse.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(requestText);
  } catch {
    return jsonResponse("Le contenu de la demande est invalide.", 400);
  }

  const contact = parseContactData(body);
  if (!contact) {
    return jsonResponse(
      "Vérifiez les champs du formulaire et la vérification anti-robot.",
      400,
    );
  }

  if (
    !env.TURNSTILE_SECRET_KEY ||
    !env.RESEND_API_KEY ||
    !env.RESEND_FROM_EMAIL ||
    !env.CONTACT_TO_EMAIL
  ) {
    console.error("Contact form environment is incomplete.");
    return jsonResponse(
      "Le formulaire n’est pas encore configuré. Réessayez plus tard.",
      503,
    );
  }

  const turnstileBody = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: contact.turnstileToken,
  });
  const clientIp = request.headers.get("CF-Connecting-IP");
  if (clientIp) {
    turnstileBody.set("remoteip", clientIp);
  }

  let turnstileResponse: Response;
  try {
    turnstileResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: turnstileBody,
      },
    );
  } catch (error) {
    console.error("Turnstile verification request failed.", error);
    return jsonResponse(
      "La vérification anti-robot est temporairement indisponible.",
      502,
    );
  }

  if (!turnstileResponse.ok) {
    console.error(
      "Turnstile verification returned an unexpected status.",
      turnstileResponse.status,
    );
    return jsonResponse(
      "La vérification anti-robot est temporairement indisponible.",
      502,
    );
  }

  let verification: unknown;
  try {
    verification = await turnstileResponse.json();
  } catch (error) {
    console.error("Turnstile verification response was invalid.", error);
    return jsonResponse(
      "La vérification anti-robot est temporairement indisponible.",
      502,
    );
  }

  if (
    !isRecord(verification) ||
    verification.success !== true ||
    (env.TURNSTILE_EXPECTED_HOSTNAME &&
      verification.hostname !== env.TURNSTILE_EXPECTED_HOSTNAME)
  ) {
    return jsonResponse(
      "La vérification anti-robot a échoué. Réessayez.",
      400,
    );
  }

  const emailText = [
    `Nom : ${contact.name}`,
    `Téléphone : ${contact.phone}`,
    `E-mail : ${contact.email}`,
    `Ville : ${contact.city}`,
    `Type de travaux : ${contact.workType}`,
    "",
    "Message :",
    contact.message,
  ].join("\n");

  let emailResponse: Response;
  try {
    emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.RESEND_FROM_EMAIL,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: contact.email,
        subject: `Demande de devis — ${contact.workType}`,
        text: emailText,
      }),
    });
  } catch (error) {
    console.error("Resend email request failed.", error);
    return jsonResponse(
      "L’envoi de votre demande a échoué. Réessayez plus tard.",
      502,
    );
  }

  if (!emailResponse.ok) {
    console.error("Resend returned an unexpected status.", emailResponse.status);
    return jsonResponse(
      "L’envoi de votre demande a échoué. Réessayez plus tard.",
      502,
    );
  }

  return jsonResponse("Votre demande a bien été envoyée.", 200);
}
