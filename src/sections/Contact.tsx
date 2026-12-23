import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
  botcheck: string;
}

const CONTACT_EMAIL = "nzahyama@gmail.com";
const WHATSAPP_NUMBER = "237671950633";
const WEB3FORMS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
)?.trim();

function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function Contact() {
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    topic: "Stage / Opportunité",
    message: "",
    botcheck: "",
  });
  const [sending, setSending] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);

  const composedMessage = form.message.trim()
    ? `Bonjour Hamadou, je suis ${form.name || "un visiteur"} (${form.email || "sans e-mail"}). Objet : ${form.topic}.\n\n${form.message}`
    : "Bonjour Hamadou, je suis intéressé par ton profil (DevSecOps Cloud / FullStack+IA).";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (form.botcheck || sending) {
      return;
    }

    if (!WEB3FORMS_KEY) {
      toast.error(
        "Clé Web3Forms manquante (VITE_WEB3FORMS_ACCESS_KEY). Utilise WhatsApp ou copie l'e-mail."
      );
      return;
    }

    setSending(true);
    const toastId = toast.loading("Envoi du message en cours...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Portfolio — ${form.topic}] Message de ${form.name}`,
          from_name: form.name,
          email: form.email,
          replyto: form.email,
          topic: form.topic,
          message: form.message,
          botcheck: false,
        }),
      });

      const rawText = await response.text();
      let data: { success?: boolean; message?: string } = {};
      try {
        data = JSON.parse(rawText) as { success?: boolean; message?: string };
      } catch {
        data = {};
      }

      if (response.ok && data.success) {
        toast.success(`Message envoyé vers ${CONTACT_EMAIL}.`, { id: toastId });
        setForm({
          name: "",
          email: "",
          topic: "Stage / Opportunité",
          message: "",
          botcheck: "",
        });
      } else {
        toast.error(
          data.message || `Échec de l'envoi (HTTP ${response.status}).`,
          { id: toastId }
        );
      }
    } catch {
      toast.error(
        "Réseau bloqué ou indisponible. Réessaie ou passe par WhatsApp.",
        { id: toastId }
      );
    } finally {
      setSending(false);
    }
  };

  const handleWhatsAppSend = () => {
    window.open(
      buildWhatsAppUrl(composedMessage),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      toast.success("Adresse e-mail copiée.");
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      toast.error("Impossible de copier l'adresse.");
    }
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(`+${WHATSAPP_NUMBER}`);
      setCopiedPhone(true);
      toast.success("Numéro WhatsApp copié.");
      window.setTimeout(() => setCopiedPhone(false), 2200);
    } catch {
      toast.error("Impossible de copier le numéro.");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 md:py-20 border-t border-base-300"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 md:mb-10">
          <span className="badge badge-secondary badge-outline mb-3">
            Contact direct
          </span>
          <h2 id="contact-heading" className="text-3xl md:text-4xl font-bold">
            Me contacter
          </h2>
          <p className="text-base-content/75 mt-2 max-w-2xl">
            Une opportunité en DevSecOps Cloud, FullStack+IA, un stage ou une
            collaboration ? Envoie un message directement depuis le site ou via
            WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-5 space-y-4">
            <div className="card bg-base-200 border border-base-300 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <span className="p-2.5 rounded-xl bg-primary/15 text-primary shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-base-content/60">
                    E-mail
                  </p>
                  <p className="font-medium truncate">{CONTACT_EMAIL}</p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn btn-xs btn-ghost mt-1.5 gap-1.5 px-2 border border-base-300"
                  >
                    {copiedEmail ? (
                      <>
                        <Check
                          className="w-3.5 h-3.5 text-success"
                          aria-hidden="true"
                        />
                        Copié
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copier l&apos;adresse
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="divider my-1" />

              <div className="flex items-start gap-3">
                <span className="p-2.5 rounded-xl bg-secondary/20 text-primary shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-base-content/60">
                    WhatsApp
                  </p>
                  <p className="font-medium">+{WHATSAPP_NUMBER}</p>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    <a
                      href={buildWhatsAppUrl(composedMessage)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-xs btn-primary gap-1"
                    >
                      Discuter
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="btn btn-xs btn-ghost gap-1 px-2 border border-base-300"
                    >
                      {copiedPhone ? (
                        <>
                          <Check
                            className="w-3.5 h-3.5 text-success"
                            aria-hidden="true"
                          />
                          Copié
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copier
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="divider my-1" />

              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-accent/15 text-accent shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-base-content/60">
                    Localisation
                  </p>
                  <p className="text-sm font-medium">
                    Ngaoundéré, Adamaoua · Cameroun
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://github.com/Nzahyama"
                target="_blank"
                rel="noreferrer"
                className="card bg-base-200 border border-base-300 p-4 hover:border-primary transition-colors flex flex-row items-center justify-between"
              >
                <span className="inline-flex items-center gap-2 font-medium text-sm">
                  <ExternalLink
                    className="w-4 h-4 text-primary"
                    aria-hidden="true"
                  />
                  GitHub
                </span>
                <ExternalLink
                  className="w-3.5 h-3.5 opacity-60"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://linkedin.com/in/hamadou-nzahyama-478989445"
                target="_blank"
                rel="noreferrer"
                className="card bg-base-200 border border-base-300 p-4 hover:border-primary transition-colors flex flex-row items-center justify-between"
              >
                <span className="inline-flex items-center gap-2 font-medium text-sm">
                  <Globe className="w-4 h-4 text-primary" aria-hidden="true" />
                  LinkedIn
                </span>
                <ExternalLink
                  className="w-3.5 h-3.5 opacity-60"
                  aria-hidden="true"
                />
              </a>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            noValidate
            translate="no"
            className="notranslate lg:col-span-7 ..."
          >
            {/* Honeypot anti-bot */}
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              checked={Boolean(form.botcheck)}
              onChange={(e) =>
                setForm({ ...form, botcheck: e.target.checked ? "1" : "" })
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-control">
                <label htmlFor="contact-name" className="label pb-1.5">
                  <span className="label-text font-medium">Nom complet</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Ton nom"
                  className="input input-bordered bg-base-100 w-full"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label htmlFor="contact-email" className="label pb-1.5">
                  <span className="label-text font-medium">Adresse e-mail</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="nom@exemple.com"
                  className="input input-bordered bg-base-100 w-full"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-control">
              <label htmlFor="contact-topic" className="label pb-1.5">
                <span className="label-text font-medium">Objet</span>
              </label>
              <select
                id="contact-topic"
                className="select select-bordered bg-base-100 w-full"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
              >
                <option value="Stage / Opportunité">Stage / Opportunité</option>
                <option value="Projet FullStack+IA">Projet FullStack+IA</option>
                <option value="DevSecOps Cloud">DevSecOps Cloud</option>
                <option value="Autre demande">Autre demande</option>
              </select>
            </div>

            <div className="form-control">
              <label htmlFor="contact-message" className="label pb-1.5">
                <span className="label-text font-medium">Message</span>
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                placeholder="Décris ton besoin, le contexte ou tes disponibilités..."
                className="textarea textarea-bordered bg-base-100 w-full resize-y"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={sending}
                className="btn btn-primary gap-2"
              >
                <span className="inline-flex items-center justify-center w-4 h-4" aria-hidden="true">
                  {sending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </span>
                <span>{sending ? "Envoi en cours..." : "Envoyer le message"}</span>
              </button>
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="btn btn-outline gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}