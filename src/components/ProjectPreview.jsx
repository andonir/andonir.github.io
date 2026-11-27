import { useState } from 'react';

export default function ProjectPreview({ projectId, lang }) {
  const [size, setSize] = useState('M');
  const [addedToBag, setAddedToBag] = useState(false);

  const [selectedService, setSelectedService] = useState(0);
  const [selectedTime, setSelectedTime] = useState('12:00');
  const [booked, setBooked] = useState(false);

  const isEu = lang === 'eu';

  const categories = isEu
    ? [
        {
          id: 'novedades',
          label: 'Berritasunak',
          itemTitle: 'Sasoi honetako aukeraketa',
          note: 'Ale mugatuak · Eskuz prestaturik',
          action: 'Disponibilitatea galdetu',
          confirmed: 'Kontsulta prest · Erantzun azkarra ✓',
        },
        {
          id: 'especiales',
          label: 'Bereziak',
          itemTitle: 'Eguneko pieza edo sorta berezia',
          note: 'Bertako hornidura',
          action: 'Erreserba eskatu',
          confirmed: 'Erreserba-eskaera prest ✓',
        },
        {
          id: 'regalo',
          label: 'Oparitzeko',
          itemTitle: 'Opari txartela edo sorta prestatua',
          note: 'Bilketa lokalean · Mezua barne',
          action: 'Oparirako prestatu',
          confirmed: 'Opari aukera aukeratua ✓',
        },
      ]
    : [
        {
          id: 'novedades',
          label: 'Novedades',
          itemTitle: 'Selección de temporada',
          note: 'Unidades limitadas · Preparado al día',
          action: 'Consultar disponibilidad',
          confirmed: 'Consulta lista · Respuesta directa ✓',
        },
        {
          id: 'especiales',
          label: 'Especiales',
          itemTitle: 'Lote o pieza especial del día',
          note: 'Origen local',
          action: 'Pedir apartado',
          confirmed: 'Apartado listo para pedir ✓',
        },
        {
          id: 'regalo',
          label: 'Para regalar',
          itemTitle: 'Detalle o pack listo para regalar',
          note: 'Recogida en local · Con dedicatoria',
          action: 'Solicitar para regalo',
          confirmed: 'Opción de regalo marcada ✓',
        },
      ];

  const [activeCatId, setActiveCatId] = useState('novedades');
  const [requested, setRequested] = useState(false);

  // DEMO 1: Marca de ropa local
  if (projectId === 'marca-ropa') {
    return (
      <div className="flex h-full flex-col justify-between bg-[#FAF9F6] p-5 text-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-2.5 text-xs">
          <span className="font-semibold tracking-wide uppercase">
            {isEu ? 'Tokiko arropa marka' : 'Marca de ropa local'}
          </span>
          <span className="text-zinc-500">
            {isEu ? 'Saskia' : 'Cesta'} ({addedToBag ? 1 : 0})
          </span>
        </div>

        <div className="my-auto grid grid-cols-12 items-center gap-4 py-4">
          <div className="col-span-5 flex aspect-[4/5] flex-col justify-between rounded-lg bg-[#EAE4D9] p-3">
            <span className="w-fit rounded bg-white/80 px-2 py-0.5 text-[10px] font-medium text-zinc-700">
              {isEu ? 'Ehun naturala' : 'Tejido natural'}
            </span>
            <div className="space-y-1">
              <div className="h-1.5 w-10 rounded-full bg-zinc-400/50" />
              <div className="h-1.5 w-16 rounded-full bg-zinc-400/30" />
            </div>
          </div>

          <div className="col-span-7 space-y-3">
            <div>
              <p className="text-[11px] text-zinc-500">
                {isEu ? 'Bilduma berria' : 'Nueva colección'}
              </p>
              <h4 className="text-sm font-semibold text-zinc-950">
                {isEu ? 'Oinarrizko jantzia' : 'Prenda básica'}
              </h4>
              <p className="mt-0.5 text-sm font-medium text-zinc-800">58,00 €</p>
            </div>

            <div>
              <span className="block text-[11px] text-zinc-500">
                {isEu ? 'Neurria:' : 'Talla:'}
              </span>
              <div className="mt-1.5 flex gap-1.5">
                {['S', 'M', 'L', 'XL'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSize(s);
                      setAddedToBag(false);
                    }}
                    className={`h-7 w-8 rounded border text-xs font-medium transition ${
                      size === s
                        ? 'border-zinc-900 bg-zinc-900 text-white'
                        : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAddedToBag(true)}
              className="w-full rounded-md bg-[#1E3A5F] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#162C49]"
            >
              {addedToBag
                ? isEu
                  ? `Saskian gehituta (${size}) ✓`
                  : `Añadida a la cesta (${size}) ✓`
                : isEu
                  ? 'Saskira gehitu'
                  : 'Añadir a la cesta'}
            </button>

            <p className="text-[10px] text-zinc-500">
              {isEu
                ? 'Bidalketa 24-48h · Lokalean jasotzea doan'
                : 'Envío 24-48h · Recogida gratis en local'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // DEMO 2: Peluquería o estudio
  if (projectId === 'peluqueria') {
    const services = isEu
      ? [
          { name: '1. zerbitzua', time: '45 min', price: '28 €' },
          { name: '2. zerbitzua', time: '75 min', price: '45 €' },
        ]
      : [
          { name: 'Servicio 1', time: '45 min', price: '28 €' },
          { name: 'Servicio 2', time: '75 min', price: '45 €' },
        ];
    const times = ['10:30', '12:00', '16:30', '18:00'];

    return (
      <div className="flex h-full flex-col justify-between bg-white p-5 text-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200/80 pb-2.5 text-xs">
          <span className="font-semibold text-zinc-950">
            {isEu ? 'Ile-apaindegia / estudioa' : 'Peluquería / estudio'}
          </span>
          <span className="text-zinc-500">
            {isEu ? 'Tokiko zerbitzua' : 'Servicio local'}
          </span>
        </div>

        <div className="my-auto space-y-3 py-3">
          <div className="space-y-1.5">
            {services.map((srv, idx) => (
              <button
                key={srv.name}
                type="button"
                onClick={() => {
                  setSelectedService(idx);
                  setBooked(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                  selectedService === idx
                    ? 'border-[#1E3A5F] bg-[#F7F7F5]'
                    : 'border-zinc-200 hover:border-zinc-300'
                }`}
              >
                <div>
                  <span className="font-medium text-zinc-950">{srv.name}</span>
                  <span className="ml-2 text-[11px] text-zinc-500">{srv.time}</span>
                </div>
                <span className="font-semibold text-zinc-900">{srv.price}</span>
              </button>
            ))}
          </div>

          <div>
            <p className="text-[11px] font-medium text-zinc-600">
              {isEu ? 'Ordu libreak:' : 'Horas disponibles:'}
            </p>
            <div className="mt-1.5 grid grid-cols-4 gap-1.5">
              {times.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => {
                    setSelectedTime(time);
                    setBooked(false);
                  }}
                  className={`rounded-md border py-1.5 text-xs font-medium transition ${
                    selectedTime === time
                      ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setBooked(true)}
            className="w-full rounded-md bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition hover:bg-zinc-800"
          >
            {booked
              ? isEu
                ? `Hitzordua prest · ${selectedTime} ✓`
                : `Cita pre-reservada · ${selectedTime} ✓`
              : isEu
                ? `Hitzordua eskatu (${selectedTime})`
                : `Reservar cita (${selectedTime})`}
          </button>
        </div>
      </div>
    );
  }

  // DEMO 3: Comercio local con catálogo por categorías y consulta de disponibilidad
  const activeCat = categories.find((c) => c.id === activeCatId) || categories[0];

  return (
    <div className="flex h-full flex-col justify-between bg-[#FAF9F6] p-5 text-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-200/80 pb-2.5 text-xs">
        <span className="font-semibold text-zinc-950">
          {isEu ? 'Tokiko denda' : 'Comercio local'}
        </span>
        <span className="rounded bg-zinc-200/70 px-2 py-0.5 text-[10px] font-medium text-zinc-700">
          {isEu ? 'Katalogo argia' : 'Catálogo sencillo'}
        </span>
      </div>

      <div className="my-auto space-y-3 py-3">
        <div className="grid grid-cols-3 gap-1.5" role="tablist">
          {categories.map((cat) => {
            const selected = cat.id === activeCat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveCatId(cat.id);
                  setRequested(false);
                }}
                className={`rounded-md border px-2 py-1.5 text-[11px] font-medium transition ${
                  selected
                    ? 'border-[#1E3A5F] bg-[#1E3A5F] text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-zinc-200/90 bg-white p-3.5 text-xs">
          <p className="text-[10px] font-medium uppercase tracking-wider text-[#1E3A5F]">
            {activeCat.label}
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-950">
            {activeCat.itemTitle}
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">{activeCat.note}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setRequested(true)}
        className="w-full rounded-md bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-zinc-800"
      >
        {requested ? activeCat.confirmed : `${activeCat.action} →`}
      </button>
    </div>
  );
}