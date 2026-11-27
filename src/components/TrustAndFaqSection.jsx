export default function TrustAndFaqSection({ t }) {
  return (
    <>
      {/* Confianza: Ingeniería Informática + Euskera/Castellano + trato directo */}
      <section id="confianza" className="border-t border-zinc-200/80 bg-[#F7F7F5] py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                {t.trust.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-600">{t.trust.subtitle}</p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 md:col-span-8">
              {t.trust.points.map((point) => (
                <div key={point.title} className="border-t border-zinc-300/80 pt-4">
                  <h3 className="text-base font-semibold text-zinc-950">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dudas frecuentes para desbloquear indecisos */}
      <section className="border-t border-zinc-200/80 bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            {t.faq.title}
          </h2>

          <div className="mt-10 divide-y divide-zinc-200/80 border-y border-zinc-200/80">
            {t.faq.items.map((item) => (
              <div key={item.q} className="grid gap-3 py-6 md:grid-cols-12 md:gap-8">
                <h3 className="text-base font-semibold text-zinc-950 md:col-span-5">{item.q}</h3>
                <p className="text-sm leading-relaxed text-zinc-600 md:col-span-7">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}