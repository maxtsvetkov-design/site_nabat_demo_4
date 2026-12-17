// All page copy that repeats across templates. `~` renders as the green full stop.
export const URL = {
  demo: 'https://nabat.ai/book-a-demo',
  contact: 'https://nabat.ai/get-in-touch',
  signin: 'https://app.nabat.ai/',
  signup: 'https://app.nabat.ai/nabat-os/signup',
  careers: 'https://nabat.ai/careers',
  linkedin: 'https://www.linkedin.com/company/nabatai/',
  x: 'https://x.com/Nabat_ai/',
  instagram: 'https://www.instagram.com/nabat.ai/',
  film: '1150076619', // Vimeo id, "Learn about Nabat"
};

export const products = [
  {
    id: 'protect', name: 'Protect', aud: 'Governments and environmental regulators',
    card: 'Map and monitor habitats, detect environmental violations and inform permit decisions at landscape and national scales.',
    h1: 'National habitat<br class="d"> mapping & protection~',
    bullets: ['Map and monitor habitats', 'Detect environmental change & violations', 'Take every violation from flag to closure'],
    why: 'Built for governments and environmental regulators responsible for protecting habitats, monitoring environmental change and enforcing regulations at scale.',
    personas: [
      ['Keep one current habitat map.', 'Outdated habitat maps and disconnected surveys.', 'Map habitats and land cover across entire jurisdictions, aligned with national classification schemes.'],
      ['See change at every new capture.', 'Environmental damage is often discovered after it has occurred.', 'Generate change alerts and ecosystem health indicators, with a dated history for every area.'],
      ['From detection to resolution.', 'Violations, permits and field operations are managed across disconnected systems.', 'Flag, assign and manage suspected violations in one case record, alongside permits and their conditions.'],
    ],
    modules: [
      ['Habitat mapping', 'Classify habitats against national classification schemes, quantify habitat extent and compare mapping cycles.'],
      ['Habitat monitoring', 'Detect environmental change and track vegetation, soil, water and carbon condition over time.'],
      ['Biodiversity monitoring', 'Track biodiversity indicators and identify areas of high biodiversity value or risk.'],
      ['Environmental surveillance', 'Flag suspected violations, manage inspections and record field verification through to closure.'],
      ['Permits', 'Review permit applications against habitat data, track conditions and flag potential breaches.'],
      ['Protected area planning', 'Prioritise conservation areas, define protected area boundaries and track progress against protection targets.'],
      ['Natural capital accounts', 'Quantify ecosystem extent, condition and services through SEEA EA-aligned natural capital accounting.'],
    ],
    spans: [3, 3, 3, 3, 4, 4, 4], modulesTitle: 'Every module,<br>one record in NabatOS~',
    storyWidth: 780,
    story: ['Every habitat on one map, emirate-wide~', 'Combining specialist AI models with environmental science to classify terrestrial and marine habitats and assess ecosystem health at scale.',
      [['16', 'habitat types mapped'], ['54', 'habitat subtypes mapped'], ['Emirate-wide', 'coverage']]],
    cta: 'Protect nature at the scale of entire nations~', btn: 'Book a briefing',
  },
  {
    id: 'restore', name: 'Restore', aud: 'Project developers and investors',
    card: 'Plan, deliver and verify ecosystem restoration and blue carbon projects using AI-powered suitability scoring, ecological monitoring and carbon MRV.',
    h1: 'Blue carbon restoration & MRV~',
    bullets: ['Plant where it will survive', 'Hold every contractor to the plan', 'Prove the outcome'],
    why: 'Built for project developers and investors to plan, deliver and verify restoration and blue carbon projects at scale, from AI-powered site suitability scoring to field-calibrated carbon estimates and MRV.',
    personas: [
      ['Plant where it will survive.', 'Seeds are dispersed in areas that cannot support establishment and survival.', 'Score site suitability using 23+ environmental predictors and develop seeding plans before deployment.'],
      ['Hold every contractor to the plan.', 'Contractor-reported progress is difficult to verify at scale.', 'Track progress against targets and verify contractor claims for each site.'],
      ['Show the evidence funders ask for.', 'Funders and auditors require evidence that planting numbers alone cannot provide.', 'Generate biomass and carbon estimates calibrated against field plots, reported at each MRV cycle.'],
    ],
    modules: [
      ['Restoration planner', 'Score site suitability from 0–100%, establish ecological baselines and develop restoration management and seeding plans, including species, density and method per zone.'],
      ['Projects', 'Track restoration delivery, seeding progress, survival and growth against approved restoration plans.'],
      ['Contractors', 'Track contractor performance against site-level targets and verify delivery claims using independent survey data.'],
      ['Carbon and MRV', 'Assess carbon credit eligibility, establish carbon baselines, quantify biomass, carbon stocks and biodiversity uplift, and generate field-calibrated reports ready for verification at each MRV cycle.', 'Carbon & MRV'],
    ],
    spans: [3, 3, 3, 3], modulesTitle: 'Every module, one record in NabatOS~',
    storyWidth: 904,
    story: ['Restoration at scale.<br>Impact measured~', 'AI-powered site selection, autonomous drone seeding and AI-based seed and seedling monitoring, delivering restoration at scale with measurable establishment outcomes.',
      [['10M+', 'mangrove seeds dispersed by drone'], ['45%', 'establishment rate'], ['90%+', 'AI monitoring accuracy']]],
    cta: 'Make verified recovery the benchmark for restoration~', btn: 'Book a demo',
  },
  {
    id: 'cultivate', name: 'Cultivate', aud: 'Forest and agroforestry managers',
    card: 'Know every tree, monitor forest health, detect irrigation faults and disease, and direct field operations.',
    h1: 'Forest health & operations~',
    bullets: ['Know every tree', 'Catch problems before they spread', 'Direct field operations where they matter most'],
    why: 'Built for forest and agroforestry managers to understand their assets, monitor forest health and optimise field operations at scale.',
    personas: [
      ['Know every tree.', 'Nobody knows how many trees there are, or what condition they’re in.', 'Inventory individual trees and shrubs, identifying genus, height and canopy dimensions, with estimated diameter at breast height (DBH).'],
      ['Catch problems before they spread.', 'Vegetation stress, irrigation faults and disease are often detected too late.', 'Detect vegetation stress, irrigation faults, disease and pests, with issues flagged area by area.'],
      ['Send crews where they’re needed.', 'Fixed maintenance schedules do not reflect actual forest conditions.', 'Direct field operations through work orders, crew assignments and activity logs.'],
    ],
    modules: [
      ['Tree and asset inventory', 'Map individual trees and shrubs, identify genus and species where imagery supports it, measure height and canopy, and estimate trunk diameter.'],
      ['Forest health monitoring', 'Assess tree health and vigour, detect vegetation stress and canopy changes, and estimate standing biomass.'],
      ['Irrigation', 'Detect leaks, blockages and dry irrigation lines, estimate soil moisture and map irrigation network conditions.'],
      ['Disease & pests', 'Detect symptoms of disease and pest infestation, map outbreaks and track their spread and treatment status over time.'],
      ['Workforce operations', 'Create work orders from monitoring alerts, assign field crews and maintain a record of completed activities.'],
    ],
    spans: [6, 6, 4, 4, 4], modulesTitle: 'Every module,<br>one record in NabatOS~',
    storyWidth: 760,
    story: ['Surveying a forest estate,<br class="d">tree by tree~', 'Proprietary AI models applied to high-resolution imagery to establish forest asset baselines and monitor individual tree health and growth at scale.',
      [['95%+', 'canopy height accuracy'], ['90%+', 'genus classification precision'], ['90%+', 'crown diameter accuracy']]],
    cta: 'Manage entire forests at the resolution of a single tree~', btn: 'Book a briefing',
  },
  {
    id: 'sustain', name: 'Sustain', aud: 'Municipalities and urban planners',
    card: 'Map and manage urban green spaces and trees, monitor environmental conditions and track greening programmes.',
    h1: 'Urban green space & climate~',
    bullets: ['Keep one register for the whole city', 'Measure progress by district', 'Keep programmes on target'],
    why: 'Built for municipalities and cities to manage urban green spaces, monitor environmental conditions and track the delivery of greening programmes at scale.',
    personas: [
      ['Keep one register for the whole city', 'Green space and urban tree records are scattered across departments, systems and spreadsheets, with no single, reliable inventory.', 'Map urban green spaces and individual trees, including species and asset attributes, in one geospatial platform.'],
      ['Measure progress by district', 'Heat and greening targets are set, but progress at district level is difficult to measure.', 'Quantify greenness, heat and liveability indicators at district level.'],
      ['Keep programmes on target.', 'Manual inspections and disconnected reporting make it difficult to track delivery.', 'Track greening targets, inspections and follow-up activities against programme objectives.'],
    ],
    modules: [
      ['Green space inventory', 'Map parks, verges and planted areas, monitor vegetation cover and assess heat, shade and liveability indicators by district.'],
      ['Urban tree management', 'Inventory street and park trees, identify species and attributes, and assess individual tree health and condition.'],
      ['Inspections', 'Schedule inspections by area and asset, record findings and track follow-up actions through to closure.'],
      ['Greening programmes', 'Set planting and vegetation cover targets and measure delivery against each target by programme and district.'],
    ],
    spans: [3, 3, 3, 3], modulesTitle: 'Every module,<br>one record in NabatOS~',
    storyWidth: 900,
    story: ['A greener, more liveable city starts with better intelligence.', 'Map urban green assets, assess individual tree condition, quantify heat and greenness indicators and measure progress against city-wide greening targets.',
      [['City-wide', 'Green space mapping and inventory'], ['Tree-level', 'Health and condition assessment'], ['District-level', 'Health, greenness and liveability indicators']]],
    cta: 'Manage urban nature as critical infrastructure~', btn: 'Book a briefing',
  },
  {
    id: 'comply', name: 'Comply', aud: 'Environmental consultancies and regulated companies',
    card: 'Establish ecological baselines, conduct environmental impact assessments and monitor permit conditions throughout construction and operation.',
    h1: 'Environmental Impact<br class="d"> & Compliance~',
    bullets: ['Start from a baseline that covers the whole area', 'See change between site visits', 'Report from one record'],
    why: 'Built for environmental consultancies and regulated companies to assess environmental impacts, monitor permit conditions and demonstrate compliance throughout construction and operation.',
    personas: [
      ['Start with the whole picture.', 'Traditional ecological baselines require weeks of fieldwork and often cover only sample plots.', 'Establish habitat and condition baselines across entire project areas and screen for impacts on sensitive habitats.'],
      ['See change between site visits.', 'Environmental changes can go undetected between field surveys.', 'Detect changes within and around project areas and track permit conditions throughout construction and operation.'],
      ['Report from one record.', 'Environmental reports are manually compiled from disconnected files and data sources.', 'Generate draft EIA ecology chapters and monitoring reports from a centralised project record.'],
    ],
    modules: [
      ['Client projects', 'Maintain a centralised register of client projects, including project boundaries, status, dates, ecological baselines and reports.'],
      ['Environmental impact assessment', 'Establish habitat and condition baselines, screen development impacts against sensitive habitats and generate draft EIA ecology chapters for consultant review.'],
      ['Compliance monitoring', 'Detect environmental changes within and around project areas, track permit conditions and generate periodic monitoring reports for clients and regulators.'],
    ],
    spans: [4, 4, 4], modulesTitle: 'Every module,<br>one record in NabatOS~',
    storyWidth: 960,
    story: ['Environmental compliance backed by evidence,<br>not assumptions~', 'Combine AI-powered habitat classification, impact screening against sensitive habitats and satellite-based change detection to assess environmental impacts and monitor permit conditions throughout construction and operation.',
      [['Project-wide', 'Habitat and condition baselines'], ['Ongoing', 'Environmental change detection'], ['Evidence-led', 'Compliance monitoring and reporting']]],
    cta: 'Make every environmental assessment and compliance decision defensible~', btn: 'Book a briefing',
  },
];

export const latest = [
  ['Blog', '30 Nov 2026', 'Using Data and AI to Understand Nature', 'Remote Sensing · Geospatial AI', '/insights/blog/using-data-and-ai-to-understand-nature'],
  ['Blog', '27 Nov 2026', 'Mangroves Are Making a Comeback. But Are We Mistaking Growth for Recovery?', 'Ecosystem Restoration · Digital MRV', '/insights/blog/mangroves-are-making-a-comeback'],
  ['Blog', '27 Nov 2026', 'The Scale Problem', 'Ecosystem Intelligence · Remote Sensing', '/insights/blog/the-scale-problem'],
  ['News', '20 Nov 2026', 'Nabat and Indonesia’s Coordinating Ministry for Food Affairs partner on AI for mangrove restoration at COP31', 'Climate & Nature', '/insights/news/nabat-indonesia-cmfa-cop31-ai-mangrove-restoration'],
];

export const services = [
  ['Implementation & delivery', 'Model fine-tuning, system integration, historical data import and custom datasets.'],
  ['Field operations', 'Drone surveys, drone seeding, manual seeding and planting.'],
  ['Ecology', 'Field surveys, ecology advisory and restoration management plans.'],
  ['Programmes', 'Nature restoration programmes and community engagement.'],
];

export const principles = [
  ['Mission over ego', 'We work for something bigger than ourselves.'],
  ['High agency', 'We are creators, not spectators.'],
  ['Integrity and craft', 'High standards, grounded in science and reality.'],
  ['High trust, high care', 'People first. Always.'],
];

export const team = [
  ['reda', 'Reda Nidhakou', 'Chief Executive Officer'],
  ['taha', 'Taha Ghaznavi', 'Chief Product Officer'],
  ['mehdi', 'Mehdi Ajana', 'Vice President of Strategy and Growth'],
  ['georges', 'Georges Ibrahim', 'Vice President of Operations'],
  ['amr', 'Amr Nasr', 'Director of Technology'],
  ['scott', 'Scott Breadmore', 'Sales Director'],
  ['melanie', 'Melanie Angerer', 'Lead Product Manager'],
  ['nada', 'Nada El Shanawany', 'Senior Ecology Manager'],
];

export const cases = [
  { id: 'restore', who: 'Government agency', title: 'Technology-led mangrove restoration', challenge: 'Restoring mangrove ecosystems at scale while ensuring long-term establishment and recovery.', approach: 'AI-powered site selection, autonomous aerial seeding and ongoing ecosystem monitoring.',
    results: [[['10M+', 'seeds dispersed']], [['90%+', 'AI monitoring accuracy']], [['45%', 'establishment rate']]] },
  { id: 'protect', who: 'Government and national regulator', title: 'Terrestrial and marine habitat classification', challenge: 'Building one consistent, up-to-date picture of every terrestrial and marine habitat across the emirate.', approach: 'AI habitat classification from satellite and drone imagery, validated in the field and delivered as a single habitat map.',
    results: [[['16', 'habitat types'], ['54', 'habitat sub types']], [['90%+', 'target accuracy']], [['Emirate-wide', 'coverage']]] },
  { id: 'cultivate', who: 'Forest management operator', title: 'Large-scale forest survey', challenge: 'Measuring forest structure and species tree by tree across large, hard-to-access areas.', approach: 'Drone and satellite surveys with AI tree detection, measuring canopy height, crown size and genus for every tree.',
    results: [[['95%+', 'canopy height accuracy']], [['90%+', 'genus precision']], [['90%+', 'crown diameter accuracy']]] },
];

export const faq = [
  ['What do I actually get with free access?', 'Full Stage 1 access, including scores, the underlying maps and layers, and KML export.'],
  // The design has no answers for the questions below yet. Add them as the second item.
  ['How reliable is a score built only from satellites?'],
  ['Which regions and habitats can I screen?'],
  ['Do I need to send you data or arrange a site visit first?'],
  ['What if my site scores low?'],
  ['How do I get access to the full product?'],
];
