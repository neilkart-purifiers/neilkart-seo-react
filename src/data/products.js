// Product data, transcribed from the Commercial and Domestic catalogues. Edit prices and specs here.
const files = import.meta.glob('../assets/products/*.webp', { eager: true, import: 'default' });
const src = (file) => files[`../assets/products/${file}.webp`];

/** Gallery image. `photo` marks a full scene (not a cut-out product). */
const img = (file, label, photo = false) => ({ src: src(file), label, photo });

export const RANGES = [
  { id: 'commercial', label: 'Commercial', title: 'Commercial', accent: 'range.', text: 'Stainless steel ATIS purifiers for offices, colleges, hotels, banquets and water coolers.' },
  { id: 'domestic', label: 'Domestic', title: 'Domestic', accent: 'range.', text: 'AXLE, CITRON and BETEL purifiers for your kitchen. Every model comes with a free pre-filter.' },
];

const COMMERCIAL_APPS = [
  { icon: 'office', title: 'Offices', text: 'Corporate and business workplaces.' },
  { icon: 'college', title: 'Colleges', text: 'Campuses and institutions.' },
  { icon: 'hotel', title: 'Hotels', text: 'Hospitality and dining areas.' },
  { icon: 'banquet', title: 'Banquets', text: 'Event halls and other commercial places.' },
];
const HOME_APPS = [
  { icon: 'home', title: 'Family homes', text: 'Everyday drinking and cooking water.' },
  { icon: 'flat', title: 'Apartments', text: 'A compact unit for city flats.' },
  { icon: 'kitchen', title: 'Kitchens', text: 'Sits neatly in your cooking space.' },
];

const PRE = ['Pre-filter', 'Sediment', 'Carbon'];
const ATIS_PRE = ['PPF (sediment)', 'GTO (granular carbon)', 'CTO (carbon block)'];
const MINERAL = ['Copper-zinc', 'Alkaline'];

function commercial({ id, name, model, price, flow, daily, size, stages, tds, cooler, people, body, filters, suitable, images }) {
  return {
    id, range: 'commercial', series: 'ATIS', name, model, price, images,
    summary: `A wall-mounted stainless steel purifier delivering up to ${flow} litres an hour, for water coolers up to ${cooler} litres and ${people} people a day.`,
    facts: [['Flow rate', `${flow} LPH`], ['Stages', `${stages}`], ['Warranty', '1 year']],
    highlights: ['Auto cut-off technology and LED power indicator', `Complete stainless steel ${body} body`, 'Low maintenance'],
    filters,
    specs: [
      ['Model number', model], ['Installation', 'Wall mounting'], ['Flow rate', `Up to ${flow} LPH (litres per hour)`],
      ['Daily water output', `${daily} litres`], ['Product dimensions', size], ['Filtration stages', `${stages} stage${tds ? ' with TDS control' : ''}`],
      ['Body', `Complete stainless steel, ${body}`], ['Water cooler capacity', `Up to ${cooler} litres`], ['Recommended usage', `${people} persons per day`],
      suitable, ['Warranty', '1 year'],
    ],
    applications: COMMERCIAL_APPS,
  };
}

function domestic({ id, series, name, model, price, type, flow, daily, size, tank, stages, warranty = '1 year', colors, filters, summary, note, extra = [], images, apps = HOME_APPS, isNew }) {
  return {
    id, range: 'domestic', series, name, model, price, images, isNew, note,
    summary,
    facts: [['Flow rate', `${flow} LPH`], ['Stages', `${stages}`], ['Warranty', warranty]],
    highlights: ['Free pre-filter inside', ...extra],
    filters,
    specs: [
      ['Model number', model], ['Purification', type], ['Filtration stages', `${stages} stages`], ['Flow rate', `Up to ${flow} LPH`],
      ['Daily output', daily], ...(tank ? [['Tank capacity', `${tank} litres`]] : []), ['Dimensions (W x D x H)', size],
      ...(colors ? [['Colour options', colors]] : []), ['Warranty', warranty],
    ],
    applications: apps,
  };
}

const AXLE_IMAGES = [img('axle-white', 'White'), img('axle-black', 'Black'), img('axle-kitchen', 'In the kitchen', true)];
const BETEL_FILTERS = ['Pre-filter', 'Sediment', 'Sediment 2X', 'Carbon', 'RO', 'UV', 'UF', ...MINERAL, 'Anti-scalant'];
const uptoTds = ['Suitable water', 'Up to 2500 TDS'];

export const PRODUCTS = [
  commercial({ id: 'atis-60-uv-uf', name: 'ATIS 60 UV+UF', model: 'AT60NK03', price: 20000, flow: 120, daily: '400 - 480', size: '34 cm (L) x 30 cm (W) x 50 cm (H)', stages: 6, cooler: 200, people: '10-150', body: 'rust proof',
    filters: [...ATIS_PRE, 'UV', 'UF', 'Post carbon'], suitable: ['Suitable water', 'Corporation / NMC water only, up to 250 TDS'],
    images: [img('atis60uv', 'Front'), img('atis60uv-panel', 'Control panel'), img('atis60-kitchen', 'Installed', true), img('atis60-glass', 'In use', true)] }),
  commercial({ id: 'atis-30-ro-uv', name: 'ATIS 30 RO+UV', model: 'AT30NK05', price: 30000, flow: 30, daily: '120 - 150', size: '34 cm (L) x 30 cm (W) x 50 cm (H)', stages: 7, tds: true, cooler: 60, people: '10-50', body: 'rust proof',
    filters: [...ATIS_PRE, 'RO', 'UV', 'Post carbon', 'Anti-scalant'], suitable: uptoTds,
    images: [img('atis30', 'Front'), img('atis30-panel', 'Control panel'), img('atis30-family', 'In use', true)] }),
  commercial({ id: 'atis-60-ro-uv', name: 'ATIS 60 RO+UV', model: 'AT60NK06', price: 40000, flow: 60, daily: '240 - 300', size: '34 cm (L) x 47 cm (W) x 77 cm (H)', stages: 7, tds: true, cooler: 150, people: '50-100', body: 'rust proof and insect proof',
    filters: [...ATIS_PRE, 'RO', 'UV', 'Post carbon', 'Anti-scalant'], suitable: uptoTds,
    images: [img('atis60ro', 'Front'), img('atis60ro-panel', 'Control panel'), img('atis-workspace', 'ATIS in a commercial kitchen', true)] }),
  commercial({ id: 'atis-90-ro-uv', name: 'ATIS 90 RO+UV', model: 'AT90NK07', price: 60000, flow: 90, daily: '360 - 450', size: '34 cm (L) x 47 cm (W) x 77 cm (H)', stages: 6, tds: true, cooler: 400, people: '100-200', body: 'rust proof and insect proof',
    filters: [...ATIS_PRE, 'RO', 'UV', 'Anti-scalant'], suitable: uptoTds,
    images: [img('atis90', 'Front'), img('atis90-panel', 'Control panel'), img('atis-workspace', 'ATIS in a commercial kitchen', true)] }),

  domestic({ id: 'axle-uv-uf', series: 'AXLE', name: 'AXLE UV+UF', model: 'AX60NK01', price: 10000, type: 'UV + UF with pre-filter', flow: 60, daily: 'Up to 200 litres', tank: 8, size: '33 x 25 x 42 cm', stages: 5, colors: 'White / Black',
    filters: [...PRE, 'UV', 'UF'], summary: 'UV and UF purification with a pre-filter, made for municipal water supplies.',
    note: 'Suitable only for NMC / Corporation water.', extra: ['8 litre storage tank', 'Up to 200 litres a day'], images: AXLE_IMAGES }),
  domestic({ id: 'axle-ro-uv', series: 'AXLE', name: 'AXLE RO+UV', model: 'AX15NK02', price: 14000, type: 'RO + UV + Cu-Zn + Alkaline', flow: 15, daily: '60 litres', tank: 8, size: '33 x 25 x 42 cm', stages: 7, colors: 'White / Black',
    filters: [...PRE, 'RO', 'UV', ...MINERAL], summary: 'Seven-stage RO and UV purification with copper-zinc and alkaline filtration.',
    extra: ['TDS control', 'Copper-zinc and alkaline filtration'], images: AXLE_IMAGES }),
  domestic({ id: 'axle-utc', series: 'AXLE', name: 'AXLE UTC', model: 'AX15NK03', price: 18000, type: 'RO + UV + Cu-Zn + Alkaline, under the counter', flow: 20, daily: '80 litres', size: '38 x 22 x 30 cm', stages: 7, colors: 'White / Black',
    filters: [...PRE, 'RO', 'UV', ...MINERAL, 'Anti-scalant'], summary: 'An under-the-counter RO purifier that stays out of sight and keeps your counter clear.',
    note: 'Suitable only with a pressure tank or water cooler.', extra: ['Under-the-counter installation', 'TDS control'],
    images: [img('utc-unit', 'Purifier'), img('utc-tank', 'Tap and pressure tank')],
    apps: [{ icon: 'kitchen', title: 'Modular kitchens', text: 'Fits under the counter, out of sight.' }, { icon: 'cooler', title: 'Water coolers', text: 'Feeds a water cooler or pressure tank.' }, HOME_APPS[0]] }),
  domestic({ id: 'citron-ro-uv-uf', series: 'CITRON', name: 'CITRON RO+UV+UF', model: 'CT15NK02', price: 20000, type: 'RO + UV + UF + Cu-Zn + Alkaline + Anti-scalant', flow: 20, daily: '80 litres', tank: 12, size: '36 x 29 x 42 cm', stages: 9, colors: 'White / Black',
    filters: [...PRE, 'RO', 'UV', 'UF', ...MINERAL, 'Anti-scalant'], summary: 'Nine stages of filtration with our largest domestic storage tank.',
    extra: ['12 litre storage tank', 'TDS control'], images: [img('citron-white', 'White'), img('citron-black', 'Black')] }),
  domestic({ id: 'betel-ro-uv-uf-2x', series: 'BETEL', name: 'BETEL RO+UV+UF 2X', model: 'BE20NK01', price: 22000, isNew: true, type: 'RO + UV + UF + TDS + Cu-Zn + Alkaline + Anti-scalant', flow: 20, daily: '80 litres', tank: 8, size: '35 x 28 x 48 cm', stages: 10, warranty: '2 years', colors: 'Grey / Black',
    filters: BETEL_FILTERS, summary: 'Ten-stage purification with double sediment filtering and a two-year warranty.',
    extra: ['2 year warranty', 'Double sediment filtration', 'TDS control'], images: [img('betel-white', 'Light finish'), img('betel-black', 'Black')] }),
  domestic({ id: 'betel-ss-2x', series: 'BETEL', name: 'BETEL RO+UV+UF SS 2X', model: 'BE20NK02', price: 24000, isNew: true, type: 'RO + UV + UF + TDS + Cu-Zn + Alkaline + Anti-scalant', flow: 20, daily: '80 litres', tank: 8, size: '35 x 28 x 48 cm', stages: 10, warranty: '2 years',
    filters: BETEL_FILTERS, summary: 'The BETEL 2X with a complete stainless steel (SS304) rust-proof storage tank.',
    extra: ['Complete SS304 rust-proof tank', '2 year warranty', 'TDS control'], images: [img('betel-ss', 'Grey'), img('betel-tank', 'SS304 stainless steel tank')] }),
];

export const productsIn = (range) => PRODUCTS.filter((p) => p.range === range);
export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
