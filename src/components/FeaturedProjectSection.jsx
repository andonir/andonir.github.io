export default function FeaturedProjectSection({ featuredProject, isEu }) {
  return (
    <section id="proyecto-real" className="border-t border-zinc-200/80 bg-white py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="rounded-2xl border border-zinc-200/90 bg-[#F7F7F5] p-6 sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-xs">
                <div className="flex items-center justify-between border-b border-zinc-200/70 bg-zinc-50 px-4 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  </div>
                  <span className="rounded-full bg-[#1E3A5F]/10 px-2.5 py-0.5 text-[10px] font-medium text-[#1E3A5F]">
                    {isEu ? 'Benetako proiektua' : 'Proyecto real'}
                  </span>
                  <span className="w-8" />
                </div>

                <div className="aspect-[16/10] bg-zinc-100">
                  {featuredProject.imageUrl ? (
                    <img
                      src={featuredProject.imageUrl}
                      alt={featuredProject.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center p-6 text-center text-xs text-zinc-500">
                      <span className="font-medium text-zinc-700">
                        {isEu
                          ? 'Gehitu zure bezeroaren pantaila-argazkia'
                          : 'Añade aquí la captura de tu cliente'}
                      </span>
                      <span className="mt-1 text-[11px] text-zinc-400">
                        featuredProject.imageUrl
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="md:col-span-6">
              <p className="text-xs font-medium uppercase tracking-wider text-[#1E3A5F]">
                {featuredProject.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                {featuredProject.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-500">{featuredProject.businessType}</p>

              <p className="mt-4 text-base leading-relaxed text-zinc-700">
                {featuredProject.summary}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">
                {featuredProject.result}
              </p>

              {featuredProject.quote && (
                <blockquote className="mt-4 border-l-2 border-[#1E3A5F] pl-3.5 text-sm italic text-zinc-700">
                  “{featuredProject.quote}”
                </blockquote>
              )}

              {featuredProject.liveUrl && (
                <a
                  href={featuredProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block rounded-md bg-[#1E3A5F] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#162C49]"
                >
                  {featuredProject.cta}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}