"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { workTypes } from "@/data/services";

type TurnstileWidget = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
      theme: "light";
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileWidget;
  }
}

type ContactResponse = {
  message?: string;
};

export function ContactForm({ siteKey }: { siteKey: string }) {
  const captchaContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const renderCaptcha = useCallback(() => {
    if (
      !siteKey ||
      !captchaContainer.current ||
      !window.turnstile ||
      widgetId.current
    ) {
      return;
    }

    widgetId.current = window.turnstile.render(captchaContainer.current, {
      sitekey: siteKey,
      theme: "light",
      callback: setCaptchaToken,
      "expired-callback": () => setCaptchaToken(""),
      "error-callback": () => setCaptchaToken(""),
    });
  }, [siteKey]);

  useEffect(() => {
    if (window.turnstile) {
      renderCaptcha();
    }

    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, [renderCaptcha]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setErrorMessage("");
    setSuccessMessage("");

    if (!captchaToken) {
      setErrorMessage(
        siteKey
          ? "Veuillez valider la vérification anti-robot."
          : "La vérification anti-robot n’est pas encore configurée.",
      );
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, turnstileToken: captchaToken }),
      });
      const result = (await response.json()) as ContactResponse;

      if (!response.ok) {
        setErrorMessage(
          result.message ??
            "Votre demande n’a pas pu être envoyée. Réessayez plus tard.",
        );
        if (widgetId.current) {
          window.turnstile?.reset(widgetId.current);
        }
        setCaptchaToken("");
        return;
      }

      form.reset();
      setSuccessMessage(
        result.message ?? "Votre demande a bien été envoyée.",
      );
      if (widgetId.current) {
        window.turnstile?.reset(widgetId.current);
      }
      setCaptchaToken("");
    } catch {
      setErrorMessage(
        "Une erreur de connexion a empêché l’envoi. Réessayez plus tard.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {siteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderCaptcha}
        />
      )}
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Nom
            <input
              autoComplete="name"
              maxLength={100}
              name="name"
              required
            />
          </label>
          <label>
            Téléphone
            <input
              autoComplete="tel"
              maxLength={30}
              name="phone"
              required
              type="tel"
            />
          </label>
          <label>
            E-mail
            <input
              autoComplete="email"
              maxLength={254}
              name="email"
              required
              type="email"
            />
          </label>
          <label>
            Ville
            <input
              autoComplete="address-level2"
              maxLength={100}
              name="city"
              required
            />
          </label>
          <label className="form-wide">
            Type de travaux
            <select name="workType" required defaultValue="">
              <option value="" disabled>
                Choisir…
              </option>
              {workTypes.map((type) => (
                <option key={type} value={type}>
                  {type === "Autre" ? "Autre / plusieurs travaux" : type}
                </option>
              ))}
            </select>
          </label>
          <label className="form-wide">
            Message
            <textarea
              maxLength={5000}
              minLength={10}
              name="message"
              required
              rows={5}
            />
          </label>
        </div>
        <div className="captcha-area">
          {siteKey ? (
            <div ref={captchaContainer} />
          ) : (
            <p className="captcha-note">
              La vérification anti-robot sera disponible après configuration de
              la clé Turnstile du site.
            </p>
          )}
        </div>
        <p className="privacy-note">
          Les informations saisies servent uniquement à traiter votre demande.
          Consultez notre{" "}
          <a href="/politique-de-confidentialite/">
            politique de confidentialité
          </a>
          .
        </p>
        {errorMessage && (
          <p className="form-message form-error" role="alert">
            {errorMessage}
          </p>
        )}
        {successMessage && (
          <p className="form-message form-success" role="status">
            {successMessage}
          </p>
        )}
        <button
          className="button button-primary"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Envoi en cours…" : "Envoyer ma demande"}
        </button>
      </form>
    </>
  );
}
