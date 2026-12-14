import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/studioData';

interface ContactSectionProps {
  selectedService: string;
}

interface FormErrors {
  name?: string;
  message?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [service, setService] = useState(selectedService || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setPrepared(false);
    }
  }, [selectedService]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Informe seu nome (mínimo de 2 caracteres).';
    }
    if (trimmedMessage.length < 5) {
      nextErrors.message = 'Escreva sua dúvida ou preferência de atendimento.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setPrepared(false);
      return;
    }
    setPrepared(true);
  };

  const formattedMessage = `Olá, Macy bronze! Meu nome é ${name.trim()}.\nServiço de interesse: ${service}.\nMensagem: ${message.trim()}`;
  const whatsappPreparedUrl = `${STUDIO_INFO.whatsappHref}?text=${encodeURIComponent(
    formattedMessage
  )}`;
  const emailPreparedUrl = `${STUDIO_INFO.emailHref}?subject=${encodeURIComponent(
    `Atendimento Macy bronze · ${service}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  return (
    <section
      id="contato"
      className="py-20 sm:py-28 bg-white border-t border-[#16181d]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#C2477A] tracking-wide">Onde estamos</p>
          <h2 className="mt-2.5 text-[clamp(2rem,3.5vw,2.75rem)] font-extrabold tracking-tight text-[#16181d] [text-wrap:balance]">
            Fale conosco
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Contact info + quick validated form + direct CTAs */}
          <div className="lg:col-span-6 space-y-8">
            {/* Contact info list */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-6 rounded-[20px] bg-[#FBEAF1]/55 border border-[#C2477A]/15">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C2477A] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-[#5b616e]">Endereço</dt>
                  <dd className="mt-1 text-sm font-medium text-[#16181d]">
                    {STUDIO_INFO.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#C2477A] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-[#5b616e]">Telefone e WhatsApp</dt>
                  <dd className="mt-1 text-sm font-medium text-[#16181d]">
                    <a
                      href={STUDIO_INFO.phoneHref}
                      className="hover:text-[#C2477A] transition-colors"
                    >
                      {STUDIO_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#C2477A] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-[#5b616e]">E-mail</dt>
                  <dd className="mt-1 text-sm font-medium text-[#16181d] break-all">
                    <a
                      href={STUDIO_INFO.emailHref}
                      className="hover:text-[#C2477A] transition-colors"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Share2 className="w-5 h-5 text-[#C2477A] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-[#5b616e]">Rede social</dt>
                  <dd className="mt-1 text-sm font-medium text-[#16181d]">
                    <a
                      href={STUDIO_INFO.facebookHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#C2477A] hover:underline"
                    >
                      <span>Página no Facebook</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            {/* Quick validated form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[20px] bg-white border border-[#16181d]/10 p-6 sm:p-7 shadow-[0_14px_40px_-18px_rgba(22,24,29,0.1)] space-y-5"
            >
              <div>
                <h3 className="text-lg font-bold text-[#16181d]">Envie sua dúvida rapidamente</h3>
                <p className="mt-1 text-sm text-[#5b616e]">
                  Preencha os campos para preparar sua mensagem com link direto para WhatsApp ou e-mail.
                </p>
              </div>

              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-[#16181d]">
                  Seu nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    setPrepared(false);
                  }}
                  placeholder="Como podemos chamar você?"
                  aria-invalid={Boolean(errors.name)}
                  className={`mt-1.5 w-full px-4 py-3 rounded-2xl border text-sm text-[#16181d] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#C2477A]/30 ${
                    errors.name
                      ? 'border-red-600 focus:border-red-600'
                      : 'border-[#16181d]/15 focus:border-[#C2477A]'
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-sm font-semibold text-[#16181d]"
                >
                  Serviço de interesse
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    setPrepared(false);
                  }}
                  className="mt-1.5 w-full px-4 py-3 rounded-2xl border border-[#16181d]/15 focus:border-[#C2477A] text-sm text-[#16181d] bg-white focus:outline-none focus:ring-2 focus:ring-[#C2477A]/30"
                >
                  {SERVICES.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                  <option value="Dúvida geral sobre atendimento">
                    Dúvida geral sobre atendimento
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#16181d]"
                >
                  Sua dúvida ou mensagem
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    setPrepared(false);
                  }}
                  placeholder="Informe o dia desejado ou tire sua dúvida..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-1.5 w-full px-4 py-3 rounded-2xl border text-sm text-[#16181d] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#C2477A]/30 ${
                    errors.message
                      ? 'border-red-600 focus:border-red-600'
                      : 'border-[#16181d]/15 focus:border-[#C2477A]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-shine w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#C2477A] hover:bg-[#b03c6c] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Preparar mensagem
              </button>

              {prepared && (
                <div
                  role="status"
                  className="rounded-2xl bg-[#FBEAF1] border border-[#C2477A]/30 p-4 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-sm font-semibold text-[#4A1830]">
                    <CheckCircle2 className="w-5 h-5 text-[#C2477A] shrink-0 mt-0.5" />
                    <span>Mensagem pronta. Escolha como deseja enviar agora:</span>
                  </div>

                  <p className="text-xs text-[#5b616e] whitespace-pre-line bg-white/80 rounded-xl p-3 border border-[#C2477A]/15">
                    {formattedMessage}
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={whatsappPreparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C2477A] text-white text-xs font-semibold hover:bg-[#b03c6c] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Enviar pelo WhatsApp</span>
                    </a>
                    <a
                      href={emailPreparedUrl}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#16181d]/15 text-[#16181d] text-xs font-semibold hover:border-[#C2477A] transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#C2477A]" />
                      <span>Enviar por e-mail</span>
                    </a>
                  </div>
                </div>
              )}
            </form>

            {/* Same 3 direct buttons as Hero */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#C2477A] hover:bg-[#b03c6c] text-white text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FBEAF1] hover:bg-[#f7d9e6] text-[#4A1830] text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C2477A]" />
                <span>Ligar agora</span>
              </a>

              <a
                href={STUDIO_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-[#16181d]/15 hover:border-[#C2477A] text-[#16181d] text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C2477A]" />
                <span>Enviar e-mail</span>
              </a>
            </div>
          </div>

          {/* Right column: Google Map embed + direct link */}
          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-[20px] overflow-hidden border border-[#16181d]/10 shadow-[0_14px_40px_-18px_rgba(22,24,29,0.12)] bg-[#FBEAF1]/30">
              <iframe
                title="Mapa de localização da Macy bronze em Maracanaú, CE"
                src={STUDIO_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[380px] sm:h-[460px] lg:h-[520px] border-0"
              />
            </div>

            <div className="flex items-center justify-between gap-4 px-1">
              <p className="text-xs sm:text-sm text-[#5b616e]">{STUDIO_INFO.addressSeparated}</p>
              <a
                href={STUDIO_INFO.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2477A] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Abrir no Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
