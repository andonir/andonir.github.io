import { useState } from 'react';
import { siteConfig, content } from './data/portfolioData';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import FeaturedProjectSection from './components/FeaturedProjectSection';
import DemosSection from './components/DemosSection';
import TrustAndFaqSection from './components/TrustAndFaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('es');
  const [selectedOption, setSelectedOption] = useState('tienda');
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const isEu = lang === 'eu';
  const t = content[lang];
  const displayName =
    siteConfig.fullName !== 'Tu Nombre' ? siteConfig.fullName : siteConfig.brandName;

  // Fallback seguro hasta que añadas `featuredProject` en portfolioData.js
  const featuredProject = t.featuredProject || {
    eyebrow: isEu ? 'Proiektu nabarmendua · Benetako bezeroa' : 'Proyecto destacado · Cliente real',
    title: isEu ? 'Zure bezeroaren proiektua' : 'Proyecto de tu cliente',
    businessType: isEu ? 'Sektorea · Hiria' : 'Sector · Ciudad',
    summary: isEu
      ? 'Azaldu bi lerrotan zer behar zuen bezeroak eta nola konpondu zenuen bere webgune berriarekin.'
      : 'Explica en dos líneas qué necesitaba el cliente y qué resolviste con su nueva web.',
    result: isEu
      ? 'Emaitza: webgune azkarra, mugikorretik erraz kudeatzeko eta bezero berriak erakartzeko prest.'
      : 'Resultado: web rápida, fácil de gestionar desde el móvil y lista para captar clientes.',
    quote: '',
    liveUrl: '',
    imageUrl: '',
    cta: isEu ? 'Webgunea ikusi →' : 'Ver web publicada →',
  };

  const currentOption =
    t.hero.options.find((opt) => opt.id === selectedOption) || t.hero.options[0];

  const handleSelectScenario = (option) => {
    setSelectedOption(option.id);
    setFormData((prev) => ({
      ...prev,
      message: option.prefill,
    }));
    setSent(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (sent) setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const whatsappMessage = formData.message
    ? `${isEu ? 'Kaixo' : 'Hola'} ${displayName}, ${
        formData.name ? `${isEu ? 'nire izena' : 'soy'} ${formData.name}` : ''
      }${formData.business ? ` (${formData.business})` : ''}. ${formData.message}`.replace(
        /\s+/g,
        ' '
      )
    : t.contact.defaultWhatsapp;

  return (
    <div className="min-h-screen bg-white text-zinc-900" lang={lang}>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#1E3A5F] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.skipLink}
      </a>

      <Navbar displayName={displayName} lang={lang} setLang={setLang} t={t} />

      <main id="contenido">
        <HeroSection
          t={t}
          selectedOption={selectedOption}
          currentOption={currentOption}
          onSelectScenario={handleSelectScenario}
        />

        <ServicesSection t={t} />

        <FeaturedProjectSection featuredProject={featuredProject} isEu={isEu} />

        <DemosSection t={t} lang={lang} isEu={isEu} displayName={displayName} />

        <TrustAndFaqSection t={t} />

        <ContactSection
          t={t}
          siteConfig={siteConfig}
          formData={formData}
          sent={sent}
          onChange={handleChange}
          onSubmit={handleSubmit}
          whatsappMessage={whatsappMessage}
        />
      </main>

      <Footer displayName={displayName} t={t} isEu={isEu} />
    </div>
  );
}