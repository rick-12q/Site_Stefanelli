import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { ATELIER_IMAGE, TEAM_MEMBERS } from '../data/studioData';
import { PageRoute } from '../types/portfolio';
import { GlassPanel } from '../components/ui/GlassPanel';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

const STUDIO_PILLARS = [
  {
    number: '01',
    title: 'Estética & Composição',
    description:
      'A mescla criteriosa entre estilos, proporções e paletas sensoriais cria ambientes atemporais, distantes de modismos passageiros.',
  },
  {
    number: '02',
    title: 'Funcionalidade & Ergonomia',
    description:
      'Cada centímetro é projetado para a fluidez da rotina real do usuário, unindo conforto físico, acústico e visual.',
  },
  {
    number: '03',
    title: 'Conexão Humana',
    description:
      'O que nos inspira é o poder da Arquitetura e do Design de conectar pessoas aos seus espaços, tornando cada cliente parte do processo.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#F6F4F0] pt-28 pb-24">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
        {/* Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#A36930]">Quem Somos</p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-[#1C1917]">
              Nossa história nasce da paixão por transformar espaços em vivências.
            </h1>

            <div className="mt-7 space-y-4 text-sm sm:text-base leading-relaxed text-[#463E34]">
              <p>
                O Escritório{' '}
                <strong className="font-semibold text-[#1C1917]">
                  Stefanelli — Arquitetura &amp; Interiores
                </strong>{' '}
                traduz a autenticidade expressa em arquitetura e design por{' '}
                <strong className="font-semibold text-[#1C1917]">Francine Stefanelli</strong>,{' '}
                <strong className="font-semibold text-[#1C1917]">Larissa Andrade</strong> e um
                time multidisciplinar de profissionais dedicados.
              </p>
              <p>
                Nossa missão é aplicar e traduzir a personalidade do cliente, fazendo com que ele se
                sinta verdadeiramente parte do projeto. A harmonia entre estética, composições e
                acabamentos — aliada à funcionalidade — proporciona obras completas e plenas, com
                foco constante no conforto físico e visual.
              </p>
              <p>
                Cada detalhe é pensado para evocar sensações de bem-estar. Ouvimos, entendemos e
                aplicamos aos projetos as necessidades e os desejos de quem vai viver cada ambiente.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-[#5F5440]/15 min-h-[380px]">
            <img
              src={ATELIER_IMAGE}
              alt="Materiais naturais, latão e desenhos técnicos sobre a mesa do escritório Stefanelli"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-4 bottom-4">
              <GlassPanel variant="dark" className="p-5">
                <p className="font-editorial text-xl italic text-[#F6F4F0]">
                  “Cada detalhe é pensado para evocar sensações de bem-estar ao usuário.”
                </p>
                <p className="mt-2 text-xs text-[#C79E73]">
                  Stefanelli Associados · Sorocaba, SP
                </p>
              </GlassPanel>
            </div>
          </div>
        </motion.div>

        {/* Leadership Profiles */}
        <section className="mt-20 border-t border-[#5F5440]/14 pt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#A36930]">Liderança</p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium text-[#1C1917]">
              Sócias à frente do escritório
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <GlassPanel className="flex h-full flex-col justify-between p-7 sm:p-9">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A36930]">
                      <span className="font-semibold">{member.role}</span>
                      <span className="font-numeric text-[#6E655C]">0{index + 1}</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#1C1917]">
                      {member.name}
                    </h3>

                    <p className="mt-1.5 text-xs font-medium text-[#6E655C]">
                      {member.credentials}
                    </p>

                    <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#463E34]">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#5F5440]/12 pt-5">
                    <p className="text-xs font-semibold text-[#5F5440]">Áreas de foco</p>
                    <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {member.specialties.map((specialty) => (
                        <li
                          key={specialty}
                          className="flex items-center gap-2 text-xs text-[#1C1917]"
                        >
                          <Check className="h-3.5 w-3.5 text-[#A36930] shrink-0" />
                          <span>{specialty}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlassPanel>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Pillars Band */}
        <section className="mt-20 rounded-2xl bg-[#121014] p-8 sm:p-12 lg:p-14 text-[#F6F4F0] architectural-grid-dark">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#C79E73]">
                Filosofia Projetual
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                Pilares de cada entrega
              </h2>
            </div>
            <Sparkles className="hidden h-5 w-5 text-[#C79E73] md:block" />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STUDIO_PILLARS.map((pillar) => (
              <GlassPanel key={pillar.number} variant="dark" className="p-6">
                <span className="font-numeric text-xs font-semibold text-[#C79E73]">
                  {pillar.number}.
                </span>
                <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F6F4F0]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C6BEB4]">
                  {pillar.description}
                </p>
              </GlassPanel>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
            <p className="text-sm text-[#C6BEB4]">
              Quer conhecer nossas obras e materiais pessoalmente?
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projetos')}
                className="focus-ring rounded-xl border border-white/20 px-5 py-3 text-xs font-semibold text-[#F6F4F0] hover:border-[#C79E73] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ver Portfólio
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contato')}
                className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[#C79E73] px-5 py-3 text-xs font-semibold text-[#141216] hover:bg-[#D8B38B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Agendar Visita
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
