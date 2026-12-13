import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ATELIER_IMAGE, TEAM_MEMBERS } from '../data/studioData';
import { PageRoute } from '../types/portfolio';
import { FadeUp, LineReveal, MaskReveal } from '../components/ui/Motion';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const STUDIO_PILLARS = [
  {
    title: 'Estética & Composição',
    description:
      'Proporção, materiais e paletas que atravessam tendências.',
  },
  {
    title: 'Funcionalidade & Ergonomia',
    description:
      'Espaços práticos, confortáveis e pensados para a rotina.',
  },
  {
    title: 'Conexão Humana',
    description:
      'Escuta e colaboração para criar espaços com significado.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F8F5F1] pt-24 sm:pt-28 pb-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
        {/* Editorial intro */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <LineReveal
              className="font-editorial display-lg font-medium text-[#1D1216]"
              delay={0.1}
              lines={[
                'Arquitetura feita para',
                <>
                  pessoas e suas <span className="font-normal text-[#6B1D2F]">histórias</span>
                </>,
              ]}
            />

            <FadeUp delay={0.45} className="mt-10 max-w-[62ch] space-y-4 text-[15px] sm:text-base leading-relaxed text-[#473239]">
              <p>
                O escritório <strong className="font-semibold text-[#1D1216]">Stefanelli</strong>,
                liderado por <strong className="font-semibold text-[#1D1216]">Francine Stefanelli</strong> e{' '}
                <strong className="font-semibold text-[#1D1216]">Larissa Andrade</strong>, reúne arquitetura,
                interiores e gestão de obras.
              </p>
              <p>
                Cada projeto traduz a personalidade do cliente em espaços funcionais, acolhedores e atemporais.
              </p>
              <p>
                Ouvimos, planejamos e acompanhamos cada etapa, do conceito à entrega.
              </p>
            </FadeUp>
          </div>

          <figure className="lg:col-span-5">
            <MaskReveal from="center" delay={0.2} className="relative aspect-[4/5] lg:aspect-[4/3] overflow-hidden rounded-md">
              <img
                src={ATELIER_IMAGE}
                alt="Materiais naturais, latão e desenhos técnicos sobre a mesa do escritório Stefanelli"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </MaskReveal>
            <blockquote className="mt-6 border-l-0 border-t border-[#6B1D2F]/20 pt-5">
              <p className="font-editorial text-2xl leading-snug text-[#1D1216]">
                “Espaços com identidade, pensados para a vida real.”
              </p>
              <footer className="mt-3 text-xs text-[#7A5518]">Stefanelli Associados · Sorocaba, SP</footer>
            </blockquote>
          </figure>
        </div>

        {/* Leadership */}
        <section className="mt-20 sm:mt-24" aria-labelledby="lideranca-titulo">
          <h2 id="lideranca-titulo" className="font-editorial display-lg font-medium text-[#1D1216]">
            Sócias à frente do escritório
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
            {TEAM_MEMBERS.map((member, index) => (
              <FadeUp key={member.id} inView delay={index * 0.1}>
                <article className="flex h-full flex-col border-t border-[#1D1216] pt-6">
                  <p className="text-xs font-semibold text-[#6B1D2F]">{member.role}</p>

                  <h3 className="mt-3 font-editorial text-4xl sm:text-5xl font-medium leading-[1.02] text-[#1D1216]">
                    {member.name}
                  </h3>

                  <p className="mt-2 text-xs font-medium text-[#5F4850]">{member.credentials}</p>

                  <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-[#473239]">
                    {member.bio}
                  </p>

                  <div className="mt-auto pt-8">
                    <h4 className="text-xs font-semibold text-[#6B1D2F]">Áreas de foco</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {member.specialties.map((specialty) => (
                        <li
                          key={specialty}
                          className="rounded-sm border border-[#6B1D2F]/18 px-3 py-1.5 text-xs text-[#1D1216]"
                        >
                          {specialty}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeUp>
            ))}
          </div>
        </section>

        {/* Philosophy band */}
        <section
          className="relative mt-28 sm:mt-36 overflow-hidden rounded-md bg-[#160C10] p-8 sm:p-12 lg:p-16 text-[#F8F5F1]"
          aria-labelledby="filosofia-titulo"
        >
          <div className="relative">
            <h2 id="filosofia-titulo" className="max-w-[18ch] font-editorial display-lg font-medium">
              O que orienta cada <span className="font-normal text-[#EBD099]">projeto</span>
            </h2>

            <dl className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
              {STUDIO_PILLARS.map((pillar, index) => (
                <FadeUp key={pillar.title} inView delay={index * 0.08}>
                  <div className="border-t border-[#DFBE7D]/30 pt-5">
                    <dt className="font-editorial text-[28px] font-medium leading-tight text-[#F8F5F1]">
                      {pillar.title}
                    </dt>
                    <dd className="mt-3 text-sm leading-relaxed text-[#D8CBD0]">{pillar.description}</dd>
                  </div>
                </FadeUp>
              ))}
            </dl>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-[#DFBE7D]/18 pt-8">
              <p className="text-sm text-[#D8CBD0]">Vamos conversar sobre seu projeto?</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projetos')}
                  className="focus-ring-dark ui-press rounded-lg border border-[#DFBE7D]/30 px-5 py-3 text-xs font-semibold text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#EBD099] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ver Portfólio
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contato')}
                  className="focus-ring-dark ui-press inline-flex items-center gap-2 rounded-lg bg-[#DFBE7D] px-5 py-3 text-xs font-semibold text-[#160C10] hover:bg-[#EBD099] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Agendar Visita
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
