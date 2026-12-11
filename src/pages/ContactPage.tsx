import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Instagram, Mail, MapPin, Phone, Send } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';
import { ProjectCategory } from '../types/portfolio';
import { GlassPanel } from '../components/ui/GlassPanel';
import { EASE_ARCH, LineReveal } from '../components/ui/Motion';

interface ContactPageProps {
  initialCategory?: ProjectCategory;
}

const CATEGORIES: ProjectCategory[] = ['Residencial', 'Comercial', 'Corporativo'];

export const ContactPage: React.FC<ContactPageProps> = ({ initialCategory = 'Residencial' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<ProjectCategory>(initialCategory);
  const [area, setArea] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [invalid, setInvalid] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextInvalid = {
      name: !name.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      message: !message.trim(),
    };
    setInvalid(nextInvalid);
    if (nextInvalid.name || nextInvalid.message) {
      setErrorMsg('Preencha seu nome e uma breve descrição do projeto para continuarmos.');
      document.getElementById(nextInvalid.name ? 'contact-name' : 'contact-message')?.focus();
      return;
    }
    if (nextInvalid.email) {
      setErrorMsg('Confira o e-mail informado — ele precisa estar no formato nome@dominio.com.br.');
      document.getElementById('contact-email')?.focus();
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
    requestAnimationFrame(() => successRef.current?.focus());
  };

  const fieldClass = (bad?: boolean) =>
    `focus-ring mt-2 w-full rounded-md border bg-[#FFFDFA] px-4 py-3.5 text-[15px] text-[#1D1216] placeholder:text-[#6C545C] transition-[border-color,box-shadow] duration-200 hover:border-[#6B1D2F]/45 focus:shadow-[0_0_0_4px_rgba(107,29,47,0.08)] ${
      bad ? 'border-[#8A1826]' : 'border-[#6B1D2F]/22'
    }`;

  const buildWhatsappHref = () => {
    const summary = `Olá equipe Stefanelli! Meu nome é ${name || 'Visitante'} (${email || 'sem e-mail'}). Gostaria de conversar sobre um projeto ${category}${area ? ` de aproximadamente ${area} m²` : ''}. Detalhes: ${message || 'Agendamento de reunião inicial.'}`;
    return `${STUDIO_INFO.contacts.whatsappUrl}?text=${encodeURIComponent(summary)}`;
  };

  return (
    <div className="min-h-screen bg-[#F8F5F1] pt-32 sm:pt-40 pb-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
        <div className="max-w-4xl">
          <LineReveal
            className="font-editorial display-xl font-medium text-[#1D1216]"
            delay={0.1}
            lines={[
              'Conte-nos sobre o espaço',
              <>
                que deseja <em className="font-normal italic text-[#6B1D2F]">transformar.</em>
              </>,
            ]}
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE_ARCH }}
            className="mt-6 max-w-[58ch] text-sm sm:text-base leading-relaxed text-[#473239]"
          >
            Atendemos em nosso escritório no Jardim Emília em Sorocaba e realizamos reuniões
            presenciais ou online para todo o estado de São Paulo.
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <GlassPanel className="p-7 sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.5, ease: EASE_ARCH }}
                  className="py-6"
                  role="status"
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.1 }}
                    className="flex h-12 w-12 items-center justify-center rounded-md bg-[#6B1D2F]/10 text-[#6B1D2F]"
                  >
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </motion.div>
                  <h2
                    ref={successRef}
                    tabIndex={-1}
                    className="mt-5 font-editorial text-4xl font-medium leading-tight text-[#1D1216] outline-none"
                  >
                    Briefing registrado com sucesso, {name.split(' ')[0]}.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#473239]">
                    Preparamos um resumo do seu interesse em arquitetura{' '}
                    <strong className="font-semibold text-[#6B1D2F]">{category}</strong>. Como este
                    ambiente é uma demonstração exclusivamente visual, você pode enviar este resumo
                    diretamente para o WhatsApp oficial do escritório ou copiar os dados abaixo.
                  </p>

                  <div className="mt-6 rounded-md bg-[#EFE9E1] p-5 text-xs leading-relaxed text-[#473239] border border-[#6B1D2F]/14">
                    <p>
                      <strong>Nome:</strong> {name} · <strong>E-mail:</strong> {email}
                      {phone ? ` · ${phone}` : ''}
                    </p>
                    <p className="mt-1">
                      <strong>Tipologia:</strong> {category}
                      {area ? ` · Área estimada: ${area} m²` : ''}
                    </p>
                    <p className="mt-2">{message}</p>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring ui-press inline-flex items-center gap-2 rounded-lg bg-[#6B1D2F] px-5 py-3.5 text-xs font-semibold text-[#F8F5F1] hover:bg-[#4F1321] whitespace-nowrap"
                    >
                      Enviar resumo via WhatsApp
                      <ArrowUpRight className="h-4 w-4 text-[#DFBE7D]" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setArea('');
                        setMessage('');
                        setInvalid({});
                      }}
                      className="focus-ring ui-press rounded-lg border border-[#6B1D2F]/25 px-5 py-3.5 text-xs font-semibold text-[#1D1216] hover:border-[#6B1D2F] cursor-pointer"
                    >
                      Preencher novo briefing
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  aria-describedby={errorMsg ? 'contact-error' : undefined}
                >
                  <div>
                    <span id="tipologia-label" className="block text-xs font-semibold text-[#473239]">
                      Tipologia do Projeto
                    </span>
                    <div
                      className="mt-2.5 grid grid-cols-3 gap-1 rounded-lg bg-[#EAE2D8] p-1 border border-[#6B1D2F]/12"
                      role="group"
                      aria-labelledby="tipologia-label"
                    >
                      {CATEGORIES.map((item) => {
                        const active = category === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setCategory(item)}
                            aria-pressed={active}
                            className={`${active ? 'focus-ring-dark' : 'focus-ring'} relative rounded-md py-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              active ? 'text-[#F8F5F1]' : 'text-[#473239] hover:text-[#6B1D2F]'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="contact-category-pill"
                                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                                className="absolute inset-0 rounded-md bg-[#6B1D2F]"
                              />
                            )}
                            <span className="relative">{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#473239]">
                        Nome completo
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex.: Mariana Albuquerque"
                        autoComplete="name"
                        aria-invalid={invalid.name || undefined}
                        className={fieldClass(invalid.name)}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#473239]">
                        E-mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@empresa.com.br"
                        autoComplete="email"
                        inputMode="email"
                        spellCheck={false}
                        aria-invalid={invalid.email || undefined}
                        className={fieldClass(invalid.email)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#473239]">
                        Telefone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(15) 99999-9999"
                        autoComplete="tel"
                        inputMode="tel"
                        className={fieldClass()}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-area" className="block text-xs font-semibold text-[#473239]">
                        Área aproximada (m²)
                      </label>
                      <input
                        id="contact-area"
                        type="number"
                        min={1}
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="Ex.: 280"
                        inputMode="numeric"
                        className={`${fieldClass()} font-numeric`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#473239]">
                      Sobre o projeto e prazo desejado
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte-nos se o imóvel está na planta, em construção ou reforma, e quais ambientes deseja priorizar."
                        aria-invalid={invalid.message || undefined}
                        className={`${fieldClass(invalid.message)} resize-y min-h-[132px]`}
                      required
                    />
                  </div>

                  {errorMsg && (
                    <p id="contact-error" role="alert" className="text-sm font-medium text-[#8A1826]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="focus-ring ui-press inline-flex items-center gap-2 rounded-lg bg-[#6B1D2F] px-6 py-3.5 text-sm font-semibold text-[#F8F5F1] hover:bg-[#4F1321] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Preparar Briefing
                      <Send className="h-3.5 w-3.5 text-[#DFBE7D]" aria-hidden="true" />
                    </button>

                    <a
                      href={STUDIO_INFO.contacts.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring group inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1D2F] hover:text-[#4F1321] transition-colors"
                    >
                      <span className="link-rule pb-0.5">Ou fale direto no WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.form>
              )}
              </AnimatePresence>
            </GlassPanel>
          </div>

          {/* Direct Channels & Stylized Sorocaba Vector Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-md bg-[#160C10] p-7 sm:p-8 text-[#F8F5F1]">
              <p className="text-xs font-semibold text-[#DFBE7D]">Canais Diretos</p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#F8F5F1]">
                Escritório Sorocaba
              </h2>

              <div className="mt-6 space-y-5 text-sm text-[#E6DCE0]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#DFBE7D] shrink-0" />
                  <div>
                    <p className="font-medium text-[#F8F5F1]">{STUDIO_INFO.address.street}</p>
                    <p className="text-xs text-[#D8CBD0]">
                      {STUDIO_INFO.address.neighborhood}, {STUDIO_INFO.address.city} ·{' '}
                      {STUDIO_INFO.address.cep}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 text-[#DFBE7D] shrink-0" />
                  <div className="font-numeric">
                    <p>{STUDIO_INFO.contacts.phonePrimary}</p>
                    <p className="text-[#D8CBD0]">{STUDIO_INFO.contacts.phoneSecondary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 text-[#DFBE7D] shrink-0" />
                  <a
                    href={`mailto:${STUDIO_INFO.contacts.email}`}
                    className="focus-ring-dark hover:text-[#DFBE7D] transition-colors break-all"
                  >
                    {STUDIO_INFO.contacts.email}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Instagram className="h-4 w-4 text-[#DFBE7D] shrink-0" />
                  <a
                    href={STUDIO_INFO.contacts.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring-dark hover:text-[#DFBE7D] transition-colors"
                  >
                    {STUDIO_INFO.contacts.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            {/* Architectural Vector Map Card of Jardim Emília, Sorocaba */}
            <GlassPanel className="overflow-hidden p-6">
              <div className="flex items-center justify-between text-xs text-[#5F4850]">
                <span className="font-semibold text-[#6B1D2F]">Localização</span>
                <span className="font-numeric font-medium text-[#7A5518]">
                  Jardim Emília · Sorocaba
                </span>
              </div>

              <div className="mt-4 overflow-hidden rounded-md border border-[#6B1D2F]/14 bg-[#EFE9E1] p-4">
                <svg viewBox="0 0 360 190" className="w-full h-auto" aria-hidden="true">
                  <g stroke="#6B1D2F" strokeOpacity="0.22" strokeWidth="1" fill="none">
                    <line x1="20" y1="35" x2="340" y2="55" />
                    <line x1="15" y1="95" x2="345" y2="108" strokeWidth="2.4" strokeOpacity="0.48" />
                    <line x1="30" y1="150" x2="335" y2="142" />
                    <line x1="85" y1="12" x2="72" y2="178" />
                    <line x1="185" y1="10" x2="178" y2="180" strokeWidth="1.8" strokeOpacity="0.4" />
                    <line x1="275" y1="14" x2="290" y2="176" />
                    <rect x="108" y="54" width="52" height="32" rx="2" fill="#FFFFFF" fillOpacity="0.55" />
                    <rect x="196" y="60" width="60" height="30" rx="2" fill="#FFFFFF" fillOpacity="0.55" />
                    <rect x="104" y="114" width="58" height="26" rx="2" fill="#FFFFFF" fillOpacity="0.55" />
                  </g>
                  <text x="24" y="88" fill="#473239" fontSize="9.5" fontFamily="Plus Jakarta Sans">
                    Av. Washington Luiz
                  </text>
                  <circle cx="182" cy="101" r="14" fill="#6B1D2F" fillOpacity="0.18" />
                  <circle cx="182" cy="101" r="5.5" fill="#6B1D2F" />
                  <circle cx="182" cy="101" r="2" fill="#DFBE7D" />
                  <text
                    x="196"
                    y="118"
                    fill="#1D1216"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans"
                  >
                    Stefanelli · nº 685
                  </text>
                </svg>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>
    </div>
  );
};
