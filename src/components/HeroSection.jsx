import { getWhatsAppUrl } from '../data/portfolioData';

export default function HeroSection({
  t,
  selectedOption,
  currentOption,
  onSelectScenario,
}) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#1E3A5F]">{t.hero.eyebrow}</p>

          <h1 className="mt-4 text-3xl font-semibold leading-[1.18] tracking-tight text-zinc-950 sm:text-[42px]">
            {t.hero.title}
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-600">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={getWhatsAppUrl(currentOption.prefill)}
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-[#1E3A5F] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href="#proyectos"
              className="text-sm font-medium text-zinc-800 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Bloque interactivo: guía rápida para quien duda por dónde empezar */}
        <div className="lg:col-span-5">
          <div className="rounded-xl border border-zinc-200/90 bg-[#F7F7F5] p-6">
            <h2 className="text-base font-semibold text-zinc-950">{t.hero.selectorTitle}</h2>
            <p className="mt-1 text-sm text-zinc-600">{t.hero.selectorSubtitle}</p>

            <div className="mt-4 space-y-2.5">
              {t.hero.options.map((option) => {
                const isSelected = selectedOption === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectScenario(option)}
                    aria-pressed={isSelected}
                    className={`w-full rounded-lg border p-3.5 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                      isSelected
                        ? 'border-[#1E3A5F] bg-white shadow-2xs'
                        : 'border-zinc-200/90 bg-white/70 hover:border-zinc-300 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-950">
                        {option.label}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full border ${
                          isSelected
                            ? 'border-[#1E3A5F] bg-[#1E3A5F]'
                            : 'border-zinc-300 bg-transparent'
                        }`}
                      />
                    </div>
                    <span className="mt-0.5 block text-xs text-zinc-500">{option.detail}</span>
                  </button>
                );
              })}
            </div>

            <a
              href="#contacto"
              onClick={() => onSelectScenario(currentOption)}
              className="mt-4 inline-block text-sm font-medium text-[#1E3A5F] underline decoration-[#1E3A5F]/30 underline-offset-4 hover:decoration-[#1E3A5F]"
            >
              {t.hero.selectorCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}