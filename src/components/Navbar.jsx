export default function Navbar({ displayName, lang, setLang, t }) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <a
          href="#"
          className="text-base font-semibold tracking-tight text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
        >
          {displayName}
        </a>

        <div className="flex items-center gap-5">
          <nav aria-label="Principal" className="hidden items-center gap-6 text-sm md:flex">
            <a
              href="#servicios"
              className="text-zinc-600 transition hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              {t.nav.services}
            </a>
            <a
              href="#proyecto-real"
              className="text-zinc-600 transition hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              {t.nav.projects}
            </a>
            <a
              href="#confianza"
              className="text-zinc-600 transition hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              {t.nav.about}
            </a>
          </nav>

          {/* Selector de idioma ES / EU */}
          <div
            role="group"
            aria-label="Idioma / Hizkuntza"
            className="inline-flex rounded-md border border-zinc-200 bg-[#F7F7F5] p-0.5 text-xs font-medium"
          >
            <button
              type="button"
              onClick={() => setLang('es')}
              aria-pressed={lang === 'es'}
              className={`rounded px-2.5 py-1 transition ${
                lang === 'es'
                  ? 'bg-white text-zinc-950 shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang('eu')}
              aria-pressed={lang === 'eu'}
              className={`rounded px-2.5 py-1 transition ${
                lang === 'eu'
                  ? 'bg-white text-zinc-950 shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              EU
            </button>
          </div>

          <a
            href="#contacto"
            className="rounded-md bg-[#1E3A5F] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
          >
            {t.nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
}