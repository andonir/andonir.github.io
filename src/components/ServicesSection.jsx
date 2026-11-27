export default function ServicesSection({ t }) {
  return (
    <section id="servicios" className="border-t border-zinc-200/80 bg-[#F7F7F5] py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            {t.services.title}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-zinc-600">
            {t.services.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.services.items.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-zinc-200/90 bg-white p-6"
            >
              <h3 className="text-base font-semibold text-zinc-950">{service.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}