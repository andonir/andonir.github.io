import { getWhatsAppUrl } from '../data/portfolioData';
import ProjectPreview from './ProjectPreview';

export default function DemosSection({ t, lang, isEu, displayName }) {
  return (
    <section id="proyectos" className="border-t border-zinc-200/80 bg-white py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-wider text-[#1E3A5F]">
            {isEu ? 'Adibide interaktiboak' : 'Demos interactivas'}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            {t.projects.title}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-zinc-600">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-14">
          {t.projects.items.map((project, index) => (
            <article
              key={project.id}
              className="grid items-center gap-8 md:grid-cols-12 md:gap-10"
            >
              <div className={`md:col-span-7 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-xs">
                  <div className="flex items-center justify-between border-b border-zinc-200/70 bg-zinc-50 px-4 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                    </div>
                    <span className="rounded-full bg-zinc-200/70 px-2.5 py-0.5 text-[10px] font-medium text-zinc-600">
                      {isEu ? 'Adibide interaktiboa' : 'Ejemplo interactivo'}
                    </span>
                    <span className="w-8" />
                  </div>

                  <div className="min-h-[270px] sm:aspect-[16/10]">
                    {project.imageUrl ? (
                      <img
                        src={project.imageUrl}
                        alt={project.businessType}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ProjectPreview projectId={project.id} lang={lang} />
                    )}
                  </div>
                </div>
              </div>

              <div className={`md:col-span-5 ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                <p className="text-xs font-medium uppercase tracking-wider text-[#1E3A5F]">
                  {isEu ? 'Adibide interaktiboa' : 'Ejemplo'}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
                  {project.businessType}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600">
                  {project.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-500">{project.result}</p>
                <a
                  href={getWhatsAppUrl(
                    `${isEu ? 'Kaixo' : 'Hola'} ${displayName}, ${
                      isEu
                        ? `"${project.businessType}" adibidearen antzeko zerbait interesatzen zait.`
                        : `me interesa algo parecido al ejemplo de "${project.businessType}" para mi local.`
                    }`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block text-sm font-medium text-[#1E3A5F] underline decoration-[#1E3A5F]/30 underline-offset-4 transition hover:decoration-[#1E3A5F]"
                >
                  {t.projects.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}