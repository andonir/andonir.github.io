import { getWhatsAppUrl } from '../data/portfolioData';

export default function ContactSection({
  t,
  siteConfig,
  formData,
  sent,
  onChange,
  onSubmit,
  whatsappMessage,
}) {
  return (
    <section id="contacto" className="border-t border-zinc-200/80 bg-[#F7F7F5] py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              {t.contact.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              {t.contact.subtitle}
            </p>

            <div className="mt-8 space-y-4 text-sm">
              <div>
                <span className="block text-zinc-500">{t.contact.whatsappLabel}</span>
                <a
                  href={getWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[#1E3A5F] underline decoration-[#1E3A5F]/30 underline-offset-4 hover:decoration-[#1E3A5F]"
                >
                  {t.contact.whatsappAction}
                </a>
              </div>
              <div>
                <span className="block text-zinc-500">{t.contact.emailLabel}</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={onSubmit}
              className="space-y-5 rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-800">
                    {t.contact.form.name}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={onChange}
                    className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="business" className="block text-sm font-medium text-zinc-800">
                    {t.contact.form.business}
                  </label>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    value={formData.business}
                    onChange={onChange}
                    placeholder={t.contact.form.businessPlaceholder}
                    className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/15 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-800">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={onChange}
                  placeholder={t.contact.form.messagePlaceholder}
                  className="mt-1.5 w-full rounded-md border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 focus:border-[#1E3A5F] focus:ring-2 focus:ring-[#1E3A5F]/15 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="rounded-md bg-[#1E3A5F] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                {t.contact.form.submit}
              </button>

              {sent && (
                <p className="rounded-md bg-[#F7F7F5] p-3.5 text-sm text-zinc-700">
                  {t.contact.form.readyText}{' '}
                  <a
                    href={getWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-[#1E3A5F] underline"
                  >
                    {t.contact.form.readyLink}
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}