/**
 * Centralized Export Product Portfolio & Summer 2026 Shipment Catalog
 * Powers Home.jsx, Products.jsx, Contact.jsx, Footer.jsx, and SEO metadata.
 */

export const SUMMER_2026_HIGHLIGHTS = [
  {
    id: 'mango-2026',
    badge: 'Summer 2026 Air & Sea Exports',
    title: 'Fresh Indian Mangoes — 5 South Indian Varieties',
    route: 'South India Orchards → Middle East, USA, Canada, Europe & SE Asia',
    metrics: 'Up to 10 MT/day capacity · HWT & Pre-Cooled · 3 kg & 5 kg Foam-Net Cartons',
    sectorId: 'agri',
  },
  {
    id: 'seattle-2026',
    badge: 'Summer 2026 Container Shipment',
    title: 'Multi-Category FCL Export to Port of Seattle, USA',
    route: 'Nhava Sheva Port, India → Port of Seattle, WA, USA',
    metrics: '27 Pallets · 8,499 kg Net / 9,387 kg Gross · Packaging, Machinery, Cookware, Brass & Textiles',
    sectorId: 'packaging',
  },
];

export const PRODUCT_SECTORS = [
  {
    id: 'agri',
    num: '01',
    navLabel: 'Agri & Mangoes',
    title: 'Agri Commodities &',
    accentTitle: 'Fresh Produce',
    homeTitle: 'Agri Commodities & Food',
    homeExcerpt:
      'Fresh South Indian mangoes (Banganapalli, Alphonso, Kesar, Rasalu, Himayat), aromatic Basmati rice, spices, pulses, and sugar.',
    image: '/images/indian-mangoes-agri.jpg',
    imageAlt: 'Fresh Indian mangoes in export foam-net packaging with basmati rice and spices',
    description:
      "India's agricultural bounty is legendary — from orchard-selected Summer 2026 fresh mangoes to aromatic Basmati rice and whole spices. Our mangoes undergo Hot Water Treatment (HWT), pre-cooling, and foam-net grading in 3 kg and 5 kg export-grade cartons with up to 10 MT/day supply capacity.",
    tags: [
      'Fresh Mangoes (Banganapalli)',
      'Alphonso Mangoes',
      'Kesar Mangoes',
      'Rasalu & Himayat Mangoes',
      'Basmati Rice',
      'Non-Basmati Rice',
      'Turmeric',
      'Red Chili',
      'Cumin Seeds',
      'Cardamom',
      'Pulses & Lentils',
      'Sugar',
    ],
    specGroups: [
      {
        heading: 'Summer 2026 Fresh Mango Exports',
        items: [
          { name: 'Banganapalli (Golden & Firm)', spec: '3 kg / 5 kg export cartons, foam-net packed' },
          { name: 'Alphonso (Rich Aroma)', spec: 'HWT treated, pre-cooled & export graded' },
          { name: 'Kesar (Vibrant & Sweet)', spec: 'Orchard-selected, custom branding available' },
          { name: 'Rasalu (Juicy & Traditional)', spec: 'Air & reefer sea freight ready' },
          { name: 'Himayat (Exclusive Sweet)', spec: 'Up to 10 MT/day packhouse capacity' },
        ],
      },
      {
        heading: 'Staple Grains & Spices',
        items: [
          { name: 'Basmati & Non-Basmati Rice', spec: 'APEDA & FSSAI certified bulk bags' },
          { name: 'Turmeric, Red Chili, Cumin & Cardamom', spec: 'Whole & ground, residue-tested lots' },
          { name: 'Pulses, Lentils & Sugar', spec: 'FCL / LCL container-load supply' },
        ],
      },
    ],
  },
  {
    id: 'packaging',
    num: '02',
    navLabel: 'Tableware & Packaging',
    title: 'Eco-Friendly Tableware &',
    accentTitle: 'Food Packaging',
    homeTitle: 'Eco Tableware & Packaging',
    homeExcerpt:
      'Sugarcane bagasse plates, bowls, and clamshells, birchwood cutlery, custom-printed IML containers, and compostable carry bags.',
    image: '/images/eco-tableware-packaging.jpg',
    imageAlt: 'Biodegradable bagasse plates, clamshells, wooden cutlery and custom IML food containers',
    description:
      'High-volume, foodservice-ready sustainable tableware and custom private-label packaging exported to North American supermarkets, restaurants, and food brands. From heavy-duty sugarcane bagasse disposables and birchwood cutlery to custom-printed In-Mold Labeling (IML) containers and tri-laminate food pouches.',
    tags: [
      '10" Bagasse Round Plates',
      '10" 3CP Bagasse Plates',
      '7" Bagasse Plates',
      '16oz Bagasse Bowls',
      '6×6 / 9×6 / 9×9 Clamshells',
      '160mm Wooden Spoons & Forks',
      '140mm Coffee Stirrers',
      'IML Containers (500–2000ml)',
      'Printed Tri-Laminate Pouches',
      'Compostable U-Cut Bags',
    ],
    specGroups: [
      {
        heading: 'Sugarcane Bagasse Tableware',
        items: [
          { name: '10" Round Bagasse Plate', hsn: '4823', spec: '500 pcs/ctn · Export bulk supply' },
          { name: '10" 3-Compartment (3CP) Round Plate', hsn: '48239090', spec: '500 pcs/ctn · Heavy-duty' },
          { name: '7" Round Bagasse Plate', hsn: '48237010', spec: '1,800 pcs/ctn' },
          { name: '16oz Bagasse Bowl', hsn: '4823', spec: '1,200 pcs/ctn' },
          { name: 'Bagasse Clamshell Boxes (6×6, 9×6, 9×9)', hsn: '48237010', spec: '500 / 250 / 200 pcs per carton' },
        ],
      },
      {
        heading: 'Birchwood Cutlery & Stirrers',
        items: [
          { name: '160 mm Wooden Spoon', hsn: '44219090', spec: '10,000 pcs/ctn · Smooth food-grade' },
          { name: '160 mm Wooden Fork', hsn: '4823', spec: '6,000 pcs/ctn · Export cartons' },
          { name: '140 mm Wooden Coffee Stirrer', hsn: '4823', spec: '40 packs/ctn' },
        ],
      },
      {
        heading: 'Custom IML Containers, Pouches & Bags',
        items: [
          { name: 'Custom-Printed IML Food Containers', hsn: '39231090', spec: '500 ml (Red/Green), 1000 ml RL & 2000 ml RAK tamper-evident tubs' },
          { name: 'Printed Tri-Laminate Food Pouches', hsn: '39239090', spec: '1,200 pcs/ctn · Chapathi & frozen food grade' },
          { name: 'Compostable U-Cut Carry Covers', hsn: '39232990', spec: 'Sizes: 10×12, 11×14, 13×16, 16×20' },
        ],
      },
    ],
  },
  {
    id: 'kitchenware',
    num: '03',
    navLabel: 'Kitchen Machinery & Cookware',
    title: 'Commercial Kitchen Machinery &',
    accentTitle: 'HORECA Cookware',
    homeTitle: 'Kitchen Machinery & Cookware',
    homeExcerpt:
      'SS 304 tilting wet grinders (20L/30L), masala pulverizers, commercial rice washers, heavy SS handis, strainers, ladles, and mops.',
    image: '/images/commercial-kitchen-machinery.jpg',
    imageAlt: 'SS 304 commercial tilting wet grinder, stainless steel biryani handis, strainers and ladles',
    description:
      'Complete turnkey exports for commercial Indian kitchens, cloud kitchens, and ethnic food manufacturers abroad. Combining heavy-duty SS 304 food-processing machinery with commercial cookware, prep tools, pressure cooker spares, and facility cleaning supplies.',
    tags: [
      'SS 304 Tilting Grinder (30L)',
      'SS 304 Tilting Grinder (20L)',
      '8" Wet & Dry Pulverizer',
      'SS 304 Rice Washer (25–30 kg)',
      'Grinder Roller Spare Sets',
      'SS Biryani Handi & Tope',
      'Commercial Strainers & Zara',
      'SS Taper Ladles & Palta',
      'Peelers & Lemon Squeezers',
      'Pressure Cooker Spares',
      'Cotton Mops & Brooms',
    ],
    specGroups: [
      {
        heading: 'SS 304 Food-Processing Machinery',
        items: [
          { name: 'SS 304 Grade Tilting Grinder — 30L', hsn: '73231000', spec: 'Pallet-crated · 275 kg net / 305 kg gross' },
          { name: 'SS 304 Grade Tilting Grinder — 20L', hsn: '73231000', spec: 'Pallet-crated · 140 kg net / 165 kg gross' },
          { name: '8" Pulverizer Masala Machine (Wet & Dry)', hsn: '73231000', spec: 'Pallet-crated · 110 kg net' },
          { name: 'SS 304 Grade Rice Washer (25–30 kg)', hsn: '73231000', spec: 'Pallet-crated · 150 kg net' },
          { name: 'Grinder Roller Spare Sets', hsn: '73231000', spec: 'Replacement commercial stone/roller assemblies' },
        ],
      },
      {
        heading: 'Commercial Cookware, Utensils & Spares',
        items: [
          { name: 'Heavy SS Biryani Handi & SS Tope (FB 25-50)', hsn: '732393', spec: 'Commercial restaurant gauge' },
          { name: 'Oil, Rice, Coffee & Conical Strainers', hsn: '82159900 / 73239390', spec: 'Wooden flat handle (28/32cm), 30cm SS rice & 12" heavy conical' },
          { name: 'Commercial Ladles, Zara & Chinese Palta', hsn: '82159900 / 73239390', spec: 'All-steel & wooden-handle commercial tools' },
          { name: 'Serrated Peelers & Lemon Squeezers', hsn: '82119200 / 761510', spec: 'Y-type peelers, SS & powder-coated aluminium squeezers' },
          { name: 'Pressure Cooker Spare Kits & Aprons', hsn: '40169340 / 76161000', spec: 'Mini/Jr gaskets, SS valve sleeves, safety plugs, fabric & plastic aprons' },
        ],
      },
      {
        heading: 'Facility Cleaning & Maintenance',
        items: [
          { name: 'Clip-N-Fit Cotton Mops & Refills', hsn: '96039000', spec: 'Complete mops & bulk replacement mop heads' },
          { name: 'Commercial & Household Brooms', hsn: '9603', spec: 'Bulk PP-bagged export bundles (Happy & Cuckoo variants)' },
        ],
      },
    ],
  },
  {
    id: 'handicrafts',
    num: '04',
    navLabel: 'Brass & Handicrafts',
    title: 'Brass Artifacts &',
    accentTitle: 'Cultural Handicrafts',
    homeTitle: 'Brass Idols & Handicrafts',
    homeExcerpt:
      'Handcrafted solid brass temple idols (Balaji, Ganesha, Krishna, Nataraja), pooja deepams, temple bells, and artisan lac bangles.',
    image: '/images/brass-handicrafts-idols.jpg',
    imageAlt: 'Handcrafted solid Indian brass temple deity idols, oil lamps, and pooja bells',
    description:
      'Authentic Indian craftsmanship exported for cultural centers, temples, specialty retail stores, and diaspora households worldwide. Every brass idol, ritual lamp, and temple bell is carefully packed in export-grade protective cartons.',
    tags: [
      'Brass Balaji & Shanku Chakram',
      'Brass Ganesh (Lotus / Dancing)',
      'Radha Krishna & Cow Krishna',
      'Lakshmi Narayana & Narasimha',
      'Saraswathi, Durga & Hanuman',
      'Nataraj, Shiva & Murugan',
      'Srivari Padalu',
      'Kundulu Set & Sankhu Deepam',
      'Brass Temple Bells (Ghantalu)',
      'Agarbatti Stands & Figurines',
      'Lac Bangles & Handicrafts',
    ],
    specGroups: [
      {
        heading: 'Brass Deity Idols & Sculptures (HSN 83062910)',
        items: [
          { name: 'Lord Balaji & Balaji Shanku Chakram', hsn: '83062910', spec: 'Traditional temple-finish solid brass' },
          { name: 'Ganesha Collection (Lotus, Plain, Dancing, Murthy)', hsn: '83062910', spec: 'Multiple sizes (Standard & Big)' },
          { name: 'Krishna & Vishnu Forms', hsn: '83062910', spec: 'Radha Krishna, Cow Krishna, Standing Krishna, Lakshmi Narayana, Lakshmi Narasimha' },
          { name: 'Devi, Shiva & Murugan Sculptures', hsn: '83062910', spec: 'Saraswathi, Laxmi, Durga Matha, Shiva, Nataraj, Murugan, Hanuman' },
        ],
      },
      {
        heading: 'Pooja Ritual Ware, Bells & Figurines',
        items: [
          { name: 'Pooja Lamps & Stands', hsn: '83062990', spec: 'Kundulu Set, Sankhu Deepam, Srivari Padalu, Agarbatti Stands (Small/Big)' },
          { name: 'Temple Bells (Ghantalu & Ghanta)', hsn: '83061000', spec: 'Resonant cast brass ritual bells' },
          { name: 'Brass Elephant, Tortoise & Lac Bangles', hsn: '83062990', spec: 'Vastu figurines & traditional Indian crafts' },
        ],
      },
    ],
  },
  {
    id: 'textiles',
    num: '05',
    navLabel: 'Textiles & Apparel',
    title: 'Textiles &',
    accentTitle: 'Traditional Apparel',
    homeTitle: 'Textiles & Traditional Wear',
    homeExcerpt:
      'Raw cotton, yarn, woven & knitted fabrics, garments, home textiles, plus traditional 9×5 cotton dhotis and cool cotton lungis.',
    image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Indian cotton textiles, fabrics, and traditional woven dhotis',
    description:
      "From raw cotton and woven fabrics to India's iconic traditional ethnic wear, our textile exports meet international compliance standards and serve both industrial apparel buyers and ethnic retail chains globally.",
    tags: [
      '9×5 Cotton Dhotis',
      'Border & Zari Dhotis (Shella)',
      'Cool Cotton Lungis',
      'Raw Cotton',
      'Cotton Yarn',
      'Woven Fabrics',
      'Knitted Fabrics',
      'Ready-made Garments',
      'Home Textiles',
    ],
    specGroups: [
      {
        heading: 'Summer 2026 Ethnic & Handloom Exports (HSN 52082990)',
        items: [
          { name: 'Traditional 9×5 Cotton Dhotis', hsn: '52082990', spec: 'Akshayapet, Mandalam, Border, Mango Jaguvar & Shella varieties' },
          { name: 'Cool Cotton Lungis', hsn: '52082990', spec: 'Breathable combed cotton, retail-ready packs' },
        ],
      },
      {
        heading: 'Industrial & Home Textiles',
        items: [
          { name: 'Raw Cotton, Cotton Yarn & Fabrics', spec: 'Woven & knitted bulk rolls' },
          { name: 'Ready-made Garments & Home Textiles', spec: 'Custom private-label production' },
        ],
      },
    ],
  },
  {
    id: 'feed',
    num: '06',
    navLabel: 'Animal Feed',
    title: 'Animal Feed',
    accentTitle: 'Ingredients',
    homeTitle: 'Animal Feed Ingredients',
    homeExcerpt:
      'Rice DDGS, Maize DDGS, and Black Soldier Fly (BSF) larvae, meal, and oil — sustainable, protein-rich feed solutions.',
    image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Animal feed ingredients and sustainable protein solutions',
    description:
      'Our animal feed portfolio represents the intersection of nutrition science and sustainable sourcing. We specialize in protein-rich, cost-effective feed ingredients that are transforming the global aquaculture and livestock industries.',
    tags: [
      'Rice DDGS',
      'Maize DDGS',
      'BSF Larvae (Dried)',
      'BSF Meal',
      'BSF Oil',
      'Soybean Meal',
      'Fish Meal',
    ],
  },
  {
    id: 'bioenergy',
    num: '07',
    navLabel: 'Bio-Energy',
    title: 'Bio-Energy &',
    accentTitle: 'Organic Fertilizers',
    homeTitle: 'Bio-Energy & Fertilizers',
    homeExcerpt:
      'Organic frass fertilizer, biomass pellets, briquettes, and biodiesel — powering a sustainable circular economy.',
    image: 'https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Sustainable bio-energy and organic fertilizers',
    description:
      'We convert agricultural waste and byproducts into high-value energy sources and nutrient-rich organic fertilizers, contributing to a circular economy.',
    tags: ['Frass Fertilizer', 'Biomass Pellets', 'Biomass Briquettes', 'Biodiesel', 'Vermicompost'],
  },
  {
    id: 'engineering',
    num: '08',
    navLabel: 'Industrial Goods',
    title: 'Engineering &',
    accentTitle: 'Industrial Goods',
    homeTitle: 'Engineering & Industrial',
    homeExcerpt:
      'Precision industrial components, machinery parts, custom metal castings, and fabricated assemblies from Indian manufacturers.',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Engineering and industrial manufacturing components',
    description:
      "Delivering precision-engineered components, machinery spares, and custom metal castings that reflect the breadth and reliability of India's modern manufacturing capability.",
    tags: ['Industrial Components', 'Machinery Parts', 'Metal Castings', 'Custom Fabrication', 'OEM Spares'],
  },
  {
    id: 'healthcare',
    num: '09',
    navLabel: 'Healthcare',
    title: 'Healthcare &',
    accentTitle: 'Wellness',
    homeTitle: 'Healthcare & Wellness',
    homeExcerpt:
      'Herbal medicines, dietary supplements, Ayurvedic formulations, essential oils, and organic honey for global wellness brands.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop&q=80',
    imageAlt: 'Ayurvedic and natural healthcare wellness products',
    description:
      "Drawing from India's ancient Ayurvedic tradition and modern pharmaceutical capabilities, our healthcare products offer natural solutions for global consumers.",
    tags: ['Herbal Medicines', 'Dietary Supplements', 'Ayurvedic Products', 'Essential Oils', 'Natural Extracts', 'Organic Honey'],
  },
];
