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
const VALID_DDDS = new Set(['11','12','13','14','15','16','17','18','19','21','22','24','27','28','31','32','33','34','35','37','38','41','42','43','44','45','46','47','48','49','51','53','54','55','61','62','63','64','65','66','67','68','69','71','73','74','75','77','79','81','82','83','84','85','86','87','88','89','91','92','93','94','95','96','97','98','99']);

const onlyDigits = (value: string) => value.replace(/\D/g, '');
const PHONE_COUNTRIES = [
  { code: 'BR', dial: '+55', flag: '🇧🇷', name: 'Brasil' },
  { code: 'US', dial: '+1', flag: '🇺🇸', name: 'Estados Unidos' },
  { code: 'CA', dial: '+1', flag: '🇨🇦', name: 'Canadá' },
  { code: 'PT', dial: '+351', flag: '🇵🇹', name: 'Portugal' },
  { code: 'GB', dial: '+44', flag: '🇬🇧', name: 'Reino Unido' },
  { code: 'ES', dial: '+34', flag: '🇪🇸', name: 'Espanha' },
  { code: 'FR', dial: '+33', flag: '🇫🇷', name: 'França' },
  { code: 'DE', dial: '+49', flag: '🇩🇪', name: 'Alemanha' },
  { code: 'IT', dial: '+39', flag: '🇮🇹', name: 'Itália' },
  { code: 'CH', dial: '+41', flag: '🇨🇭', name: 'Suíça' },
  { code: 'AR', dial: '+54', flag: '🇦🇷', name: 'Argentina' },
  { code: 'CL', dial: '+56', flag: '🇨🇱', name: 'Chile' },
  { code: 'CO', dial: '+57', flag: '🇨🇴', name: 'Colômbia' },
  { code: 'MX', dial: '+52', flag: '🇲🇽', name: 'México' },
  { code: 'UY', dial: '+598', flag: '🇺🇾', name: 'Uruguai' },
  { code: 'PY', dial: '+595', flag: '🇵🇾', name: 'Paraguai' },
  { code: 'JP', dial: '+81', flag: '🇯🇵', name: 'Japão' },
  { code: 'CN', dial: '+86', flag: '🇨🇳', name: 'China' },
  { code: 'IN', dial: '+91', flag: '🇮🇳', name: 'Índia' },
  { code: 'AU', dial: '+61', flag: '🇦🇺', name: 'Austrália' },
  { code: 'NZ', dial: '+64', flag: '🇳🇿', name: 'Nova Zelândia' },
  { code: 'ZA', dial: '+27', flag: '🇿🇦', name: 'África do Sul' },
  { code: 'AE', dial: '+971', flag: '🇦🇪', name: 'Emirados Árabes' },
  { code: 'NL', dial: '+31', flag: '🇳🇱', name: 'Países Baixos' },
  { code: 'BE', dial: '+32', flag: '🇧🇪', name: 'Bélgica' },
  { code: 'IE', dial: '+353', flag: '🇮🇪', name: 'Irlanda' },
  { code: 'SE', dial: '+46', flag: '🇸🇪', name: 'Suécia' },
  { code: 'NO', dial: '+47', flag: '🇳🇴', name: 'Noruega' },
  { code: 'DK', dial: '+45', flag: '🇩🇰', name: 'Dinamarca' },
  { code: 'RU', dial: '+7', flag: '🇷🇺', name: 'Rússia' },
] as const;
const formatPhone = (value: string, countryCode: string) => {
  const digits = onlyDigits(value).slice(0, countryCode === 'BR' ? 11 : 15);
  if (countryCode !== 'BR') return digits;
  if (digits.length <= 2) return digits;
  const area = digits.slice(0, 2);
  const subscriber = digits.slice(2);
  if (subscriber.length <= 4) return `(${area}) ${subscriber}`;
  return subscriber.length > 8
    ? `(${area}) ${subscriber.slice(0, 5)}-${subscriber.slice(5)}`
    : `(${area}) ${subscriber.slice(0, 4)}-${subscriber.slice(4)}`;
};
const formatCep = (value: string) => {
  const digits = onlyDigits(value).slice(0, 8);
  return digits.length > 5 ? digits.replace(/^(\d{5})(\d{0,3})$/, '$1-$2') : digits;
};

export const ContactPage: React.FC<ContactPageProps> = ({ initialCategory = 'Residencial' }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneCountry, setPhoneCountry] = useState<string>('BR');
  const [phone, setPhone] = useState('');
  const [cep, setCep] = useState('');
  const [category, setCategory] = useState<ProjectCategory>(initialCategory);
  const [area, setArea] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [invalid, setInvalid] = useState<{ name?: boolean; email?: boolean; phone?: boolean; cep?: boolean; message?: boolean }>({});
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    const phoneDigits = onlyDigits(phone);
    const phoneAreaCode = phoneDigits.slice(0, 2);
    const phoneIsValid = phoneCountry === 'BR'
      ? (phoneDigits.length === 10 || phoneDigits.length === 11) && VALID_DDDS.has(phoneAreaCode)
      : phoneDigits.length >= 7 && phoneDigits.length <= 15;
    const cepDigits = onlyDigits(cep);
    const nextInvalid = {
      name: !name.trim(),
      email: !emailIsValid,
      phone: !phoneIsValid,
      cep: cepDigits.length !== 8,
      message: !message.trim(),
    };
    setInvalid(nextInvalid);

    if (Object.values(nextInvalid).some(Boolean)) {
      if (nextInvalid.name) {
        setErrorMsg('Informe seu nome.');
        document.getElementById('contact-name')?.focus();
      } else if (nextInvalid.email) {
        setErrorMsg('Informe um e-mail válido, no formato nome@dominio.com.');
        document.getElementById('contact-email')?.focus();
      } else if (nextInvalid.phone) {
        setErrorMsg(phoneCountry === 'BR' ? 'Informe um telefone brasileiro válido, incluindo o DDD.' : 'Informe um telefone válido com código de país.');
        document.getElementById('contact-phone')?.focus();
      } else if (nextInvalid.cep) {
        setErrorMsg('Informe um CEP válido com 8 dígitos.');
        document.getElementById('contact-cep')?.focus();
      } else {
        setErrorMsg('Conte um pouco sobre o projeto para continuarmos.');
        document.getElementById('contact-message')?.focus();
      }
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
    const selectedCountry = PHONE_COUNTRIES.find((country) => country.code === phoneCountry) ?? PHONE_COUNTRIES[0];
    const summary = `Olá equipe Stefanelli! Meu nome é ${name || 'Visitante'} (${email || 'sem e-mail'}). Telefone/WhatsApp: ${selectedCountry.dial} ${phone}. CEP: ${cep}. Gostaria de conversar sobre um projeto ${category}${area ? ` de aproximadamente ${area} m²` : ''}. Detalhes: ${message || 'Agendamento de reunião inicial.'}`;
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
                que deseja <span className="font-normal text-[#6B1D2F]">transformar.</span>
              </>,
            ]}
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE_ARCH }}
            className="mt-6 max-w-[58ch] text-sm sm:text-base leading-relaxed text-[#473239]"
          >
            Atendimento em Sorocaba e reuniões presenciais ou online.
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
                    Seu resumo está pronto, {name.split(' ')[0]}.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#473239]">
                    Tudo certo! Seu resumo está pronto. Clique abaixo para enviá-lo pelo WhatsApp.
                  </p>

                  <div className="mt-6 rounded-md bg-[#EFE9E1] p-5 text-xs leading-relaxed text-[#473239] border border-[#6B1D2F]/14">
                    <p>
                      <strong>Nome:</strong> {name} · <strong>E-mail:</strong> {email}
                      {phone ? ` · WhatsApp: ${PHONE_COUNTRIES.find((country) => country.code === phoneCountry)?.dial} ${phone}` : ''} · <strong>CEP:</strong> {cep}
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
                      Enviar pelo WhatsApp
                      <ArrowUpRight className="h-4 w-4 text-[#DFBE7D]" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhoneCountry('BR');
                        setPhone('');
                        setCep('');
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
                      Tipo de projeto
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
                        Nome
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Digite seu nome"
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
                        placeholder="Digite seu email"
                        autoComplete="email"
                        inputMode="email"
                        spellCheck={false}
                        aria-invalid={invalid.email || undefined}
                        className={fieldClass(invalid.email)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#473239]">
                      Telefone / WhatsApp
                    </label>
                    <div className={`mt-2 flex w-full overflow-hidden rounded-md border bg-[#FFFDFA] transition-[border-color,box-shadow] duration-200 hover:border-[#6B1D2F]/45 focus-within:shadow-[0_0_0_4px_rgba(107,29,47,0.08)] ${invalid.phone ? 'border-[#8A1826]' : 'border-[#6B1D2F]/22'}`}>
                      <div className="relative flex shrink-0 items-center border-r border-[#6B1D2F]/15 pl-3 pr-2">
                        <span className="pointer-events-none text-base" aria-hidden="true">
                          {PHONE_COUNTRIES.find((country) => country.code === phoneCountry)?.flag}
                        </span>
                        <select
                          aria-label="País e código telefônico"
                          value={phoneCountry}
                          onChange={(e) => {
                            setPhoneCountry(e.target.value);
                            setPhone('');
                            setInvalid((current) => ({ ...current, phone: false }));
                          }}
                          className="max-w-[92px] cursor-pointer appearance-none bg-transparent py-3.5 pl-1 pr-5 text-sm font-medium text-[#1D1216] outline-none"
                        >
                          {PHONE_COUNTRIES.map((country) => (
                            <option key={country.code} value={country.code}>
                              {country.dial} · {country.name}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute right-2 text-[10px] text-[#6C545C]" aria-hidden="true">▾</span>
                      </div>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(formatPhone(e.target.value, phoneCountry))}
                        placeholder={phoneCountry === 'BR' ? '(15) 99999-9999' : 'Número de telefone'}
                        autoComplete="tel"
                        inputMode="tel"
                        aria-invalid={invalid.phone || undefined}
                        className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-[15px] text-[#1D1216] placeholder:text-[#6C545C] outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-cep" className="block text-xs font-semibold text-[#473239]">
                        CEP
                      </label>
                      <input
                        id="contact-cep"
                        type="text"
                        value={cep}
                        onChange={(e) => setCep(formatCep(e.target.value))}
                        placeholder="00000-000"
                        autoComplete="postal-code"
                        inputMode="numeric"
                        maxLength={9}
                        aria-invalid={invalid.cep || undefined}
                        className={fieldClass(invalid.cep)}
                        required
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
                        placeholder="ex 250m2"
                        inputMode="numeric"
                        className={`${fieldClass()} font-numeric`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#473239]">
                      Conte um pouco sobre o projeto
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
                      Preparar resumo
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
              <p className="text-xs font-semibold text-[#DFBE7D]">Fale conosco</p>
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
