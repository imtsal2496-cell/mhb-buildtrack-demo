/* ==========================================================================
   MHB CONSTRUCTION & MHB BUILDTRACK — OBJECT-CENTRIC PHYSICAL MOTION ENGINE
   Vanilla JS + GSAP 3.12.5 (ScrollTrigger, Flip, Draggable, MotionPathPlugin) + Lenis
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. INLINE ARCHITECTURAL SVG BUILDING MODELS (Cutout Isometric / Elevation)
     ------------------------------------------------------------------------ */
  const MODELS = {
    craneFrame: `
      <svg viewBox="0 0 260 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Base Plinth -->
        <polygon points="34,242 130,268 226,242 130,216" fill="#DDD8CE" stroke="#111315" stroke-width="1.6"/>
        <!-- Concrete Core & Slab Floors -->
        <polygon points="56,232 130,252 204,232 204,108 130,88 56,108" fill="#F4F2EE" fill-opacity="0.7" stroke="#111315" stroke-width="1.6"/>
        <path d="M56 202L130 222L204 202M56 172L130 192L204 172M56 142L130 162L204 142" stroke="#111315" stroke-width="1.5"/>
        <path d="M130 88V252M92 98V242M168 98V242" stroke="#111315" stroke-width="1.3"/>
        <!-- Diagonal Structural Bracing -->
        <path d="M92 182L130 222M168 152L130 192M92 122L130 162" stroke="#111315" stroke-opacity="0.35" stroke-width="1"/>
        <!-- Amber Safety Perimeter Band -->
        <polyline points="56,112 130,132 204,112" stroke="#F2A900" stroke-width="3"/>
        <!-- Tower Crane Mast & Jib -->
        <rect x="184" y="34" width="12" height="198" fill="#111315"/>
        <path d="M184 54L196 66M196 54L184 66M184 78L196 90M196 78L184 90M184 102L196 114" stroke="#F2A900" stroke-width="1.2"/>
        <g class="crane-jib">
          <line x1="68" y1="42" x2="238" y2="42" stroke="#111315" stroke-width="3.2"/>
          <polyline points="68,42 190,22 238,42" stroke="#111315" stroke-width="1.3"/>
          <rect x="216" y="37" width="18" height="10" fill="#F2A900" stroke="#111315" stroke-width="1.2"/>
          <g class="crane-hook" style="transform-origin: 102px 42px;">
            <line x1="102" y1="42" x2="102" y2="90" stroke="#111315" stroke-width="1.3"/>
            <rect x="94" y="88" width="16" height="8" fill="#F2A900" stroke="#111315" stroke-width="1.2"/>
            <path d="M102 96V104C102 107 106 107 106 104" stroke="#111315" stroke-width="1.5"/>
          </g>
        </g>
      </svg>`,

    modernVilla: `
      <svg viewBox="0 0 260 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Ground Terrace Deck -->
        <polygon points="22,202 130,230 238,202 130,174" fill="#DCD7CD" stroke="#111315" stroke-width="1.5"/>
        <!-- Ground Floor Volume -->
        <polygon points="44,194 130,216 130,144 44,122" fill="#FAF9F6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="130,216 218,194 218,122 130,144" fill="#E5E1D8" stroke="#111315" stroke-width="1.6"/>
        <!-- Recessed Charcoal Glazing -->
        <polygon points="56,186 116,202 116,154 56,138" fill="#181B1F"/>
        <polygon points="142,202 204,186 204,142 142,158" fill="#181B1F"/>
        <line x1="86" y1="146" x2="86" y2="194" stroke="#EDEAE4" stroke-opacity="0.4" stroke-width="1.2"/>
        <!-- Cantilevered Upper Floor Slab -->
        <polygon points="34,126 130,152 228,126 228,68 130,42 34,68" fill="#FAF9F6" stroke="#111315" stroke-width="1.7"/>
        <polygon points="130,152 228,126 228,68 130,94" fill="#EBE7DF" stroke="#111315" stroke-width="1.7"/>
        <!-- Amber Architectural Fascia Accent -->
        <polygon points="34,74 130,100 130,92 34,66" fill="#F2A900"/>
        <!-- Timber Louver Window -->
        <polygon points="52,118 114,135 114,92 52,75" fill="#111315"/>
        <path d="M64 78V121M76 82V125M88 85V128M100 88V131" stroke="#F2A900" stroke-width="1.2"/>
        <!-- Upper Balcony Glass -->
        <polygon points="144,136 210,119 210,84 144,101" fill="#1D2228"/>
        <line x1="176" y1="92" x2="176" y2="128" stroke="#EDEAE4" stroke-opacity="0.45" stroke-width="1.2"/>
      </svg>`,

    commercialPlaza: `
      <svg viewBox="0 0 260 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="32,244 130,270 228,244 130,218" fill="#DAD5CB" stroke="#111315" stroke-width="1.5"/>
        <!-- Left & Right Facades -->
        <polygon points="54,234 130,256 130,52 54,32" fill="#FAF9F6" stroke="#111315" stroke-width="1.7"/>
        <polygon points="130,256 206,234 206,32 130,52" fill="#E3DFD6" stroke="#111315" stroke-width="1.7"/>
        <!-- Roof Crown -->
        <polygon points="54,32 130,52 206,32 130,12" fill="#111315"/>
        <polygon points="94,28 130,38 166,28 130,18" fill="#F2A900"/>
        <!-- Glazed Curtain Wall Bands -->
        <g fill="#16191D">
          <polygon points="62,64 122,80 122,94 62,78"/>
          <polygon points="62,96 122,112 122,126 62,110"/>
          <polygon points="62,128 122,144 122,158 62,142"/>
          <polygon points="62,160 122,176 122,190 62,174"/>
          <polygon points="62,194 122,210 122,238 62,222"/>
        </g>
        <g fill="#22272D">
          <polygon points="138,80 198,64 198,78 138,94"/>
          <polygon points="138,112 198,96 198,110 138,126"/>
          <polygon points="138,144 198,128 198,142 138,158"/>
          <polygon points="138,176 198,160 198,174 138,190"/>
          <polygon points="138,210 198,194 198,222 138,238"/>
        </g>
        <!-- Vertical Architectural Fins -->
        <path d="M82 40V242M102 45V248M158 45V248M178 40V242" stroke="#111315" stroke-opacity="0.32" stroke-width="1.1"/>
        <line x1="130" y1="52" x2="130" y2="256" stroke="#F2A900" stroke-width="2.2"/>
      </svg>`,

    apartmentBlock: `
      <svg viewBox="0 0 260 265" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="28,230 130,256 232,230 130,204" fill="#DCD7CD" stroke="#111315" stroke-width="1.5"/>
        <!-- Main Podium + Stepped Tower -->
        <polygon points="48,222 130,244 130,78 48,56" fill="#FAF9F6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="130,244 212,222 212,56 130,78" fill="#E6E2D9" stroke="#111315" stroke-width="1.6"/>
        <polygon points="48,56 130,78 212,56 130,34" fill="#EFECE6" stroke="#111315" stroke-width="1.5"/>
        <!-- Cantilevered Balcony Slabs -->
        <polygon points="42,108 130,132 130,124 42,100" fill="#111315"/>
        <polygon points="42,152 130,176 130,168 42,144" fill="#111315"/>
        <polygon points="42,196 130,220 130,212 42,188" fill="#F2A900"/>
        <polygon points="130,132 218,108 218,100 130,124" fill="#2A2F36"/>
        <polygon points="130,176 218,152 218,144 130,168" fill="#2A2F36"/>
        <!-- Window Bays -->
        <polygon points="62,74 114,88 114,104 62,90" fill="#181B1F"/>
        <polygon points="62,118 114,132 114,148 62,134" fill="#181B1F"/>
        <polygon points="62,162 114,176 114,192 62,178" fill="#181B1F"/>
        <polygon points="146,88 198,74 198,90 146,104" fill="#181B1F"/>
        <polygon points="146,132 198,118 198,134 146,148" fill="#181B1F"/>
        <polygon points="146,176 198,162 198,178 146,192" fill="#181B1F"/>
      </svg>`,

    medicalTower: `
      <svg viewBox="0 0 260 275" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="30,238 130,264 230,238 130,212" fill="#DCD7CD" stroke="#111315" stroke-width="1.5"/>
        <!-- Lift Core Shaft -->
        <polygon points="104,244 130,252 130,28 104,20" fill="#111315"/>
        <polygon points="130,252 156,244 156,20 130,28" fill="#22262C"/>
        <rect x="122" y="16" width="16" height="8" fill="#F2A900"/>
        <!-- Clinical Wing Left & Right -->
        <polygon points="44,230 112,248 112,72 44,54" fill="#FAF9F6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="148,248 216,230 216,54 148,72" fill="#E6E2D9" stroke="#111315" stroke-width="1.6"/>
        <!-- Horizontal Sun Breakers -->
        <path d="M44 96L112 114M44 132L112 150M44 168L112 186M44 204L112 222" stroke="#111315" stroke-width="2.4"/>
        <path d="M148 114L216 96M148 150L216 132M148 186L216 168M148 222L216 204" stroke="#111315" stroke-width="2.4"/>
        <polygon points="56,104 100,116 100,136 56,124" fill="#1A1E24" fill-opacity="0.88"/>
        <polygon points="160,116 204,104 204,124 160,136" fill="#1A1E24" fill-opacity="0.88"/>
        <polygon points="56,142 100,154 100,174 56,162" fill="#F2A900" fill-opacity="0.85"/>
      </svg>`,

    townhouseCluster: `
      <svg viewBox="0 0 260 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="18,194 130,222 242,194 130,166" fill="#DCD7CD" stroke="#111315" stroke-width="1.5"/>
        <!-- Unit A -->
        <polygon points="36,186 106,204 106,96 36,78" fill="#FAF9F6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="106,204 136,196 136,88 106,96" fill="#E2DDD4" stroke="#111315" stroke-width="1.5"/>
        <!-- Unit B -->
        <polygon points="116,192 186,210 186,84 116,66" fill="#FAF9F6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="186,210 222,200 222,74 186,84" fill="#E2DDD4" stroke="#111315" stroke-width="1.5"/>
        <!-- Amber Entry Portals & Windows -->
        <polygon points="48,144 92,155 92,106 48,95" fill="#16191D"/>
        <polygon points="130,136 174,148 174,98 130,86" fill="#16191D"/>
        <polygon points="130,192 162,200 162,162 130,154" fill="#F2A900"/>
        <polygon points="52,184 82,192 82,162 52,154" fill="#111315"/>
      </svg>`,

    courtyardHouse: `
      <svg viewBox="0 0 260 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="22,194 130,222 238,194 130,166" fill="#DDD8CE" stroke="#111315" stroke-width="1.5"/>
        <!-- L-Shaped Monolith -->
        <polygon points="42,186 130,210 130,118 42,94" fill="#FAF9F6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="130,210 218,186 218,118 130,142" fill="#E7E3DA" stroke="#111315" stroke-width="1.6"/>
        <!-- Floating Pergola Roof -->
        <polygon points="36,92 130,118 224,92 130,66" fill="#111315"/>
        <polygon points="46,94 130,116 214,94 130,72" fill="#F2A900" fill-opacity="0.9"/>
        <!-- Courtyard Glass -->
        <polygon points="56,176 116,192 116,128 56,112" fill="#181C20"/>
        <polygon points="144,192 204,176 204,132 144,148" fill="#181C20"/>
        <line x1="86" y1="120" x2="86" y2="184" stroke="#EDEAE4" stroke-opacity="0.35" stroke-width="1.2"/>
      </svg>`,

    rebarCore: `
      <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="36,184 100,202 164,184 100,166" fill="#DCD7CD" stroke="#111315" stroke-width="1.5"/>
        <polygon points="62,178 100,188 138,178 138,94 100,84 62,94" fill="#F4F2EE" stroke="#111315" stroke-width="1.5"/>
        <path d="M74 36V180M90 30V184M110 30V184M126 36V180" stroke="#111315" stroke-width="1.6"/>
        <path d="M70 52H130M70 68H130M70 84H130M62 124L100 134L138 124M62 152L100 162L138 152" stroke="#F2A900" stroke-width="2"/>
      </svg>`,

    facadeBay: `
      <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="36,184 100,202 164,184 100,166" fill="#DCD7CD" stroke="#111315" stroke-width="1.5"/>
        <polygon points="52,178 100,192 100,56 52,42" fill="#FAF9F6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="100,192 148,178 148,42 100,56" fill="#E3DFD6" stroke="#111315" stroke-width="1.6"/>
        <polygon points="62,164 92,173 92,72 62,63" fill="#14171A"/>
        <polygon points="108,173 138,164 138,63 108,72" fill="#14171A"/>
        <polygon points="52,48 100,62 148,48 100,34" fill="#F2A900"/>
      </svg>`
  };

  /* ------------------------------------------------------------------------
     2. DATA: HERO TIERS & THE 7 PROJECTS ON "THE SITE" RAIL
     ------------------------------------------------------------------------ */
  const HERO_TIERS = {
    grey: {
      rate: 'PKR 2,950 – 3,350 / SQ. FT.',
      title: 'Grey Structure & RCC Frame',
      desc: 'Cylinder-tested 4000 PSI concrete, Amreli Grade-60 steel, Awwal brickwork, and live slab logs on BuildTrack.',
      left: { model: 'rebarCore', tag: 'GRADE-60 REBAR' },
      center: { model: 'craneFrame', tag: 'RCC STRUCTURE · 4000 PSI' },
      right: { model: 'apartmentBlock', tag: 'SLAB FORMWORK' }
    },
    standard: {
      rate: 'PKR 5,400 – 6,200 / SQ. FT.',
      title: 'Standard Turnkey Finish',
      desc: 'Complete grey-to-keys build with Master/Stile porcelain, solid ash doors, concealed PPR plumbing, and Pakistan Cables.',
      left: { model: 'townhouseCluster', tag: '10 MARLA – 1 KANAL' },
      center: { model: 'modernVilla', tag: 'TURNKEY RESIDENCE' },
      right: { model: 'facadeBay', tag: 'DOUBLE-GLAZED BAY' }
    },
    premium: {
      rate: 'PKR 7,800 – 9,500 / SQ. FT.',
      title: 'Premium Architectural Finish',
      desc: 'Exposed architectural concrete, Travertine stone elevations, Grohe concealed fixtures, VRF HVAC, and 20kW hybrid solar.',
      left: { model: 'courtyardHouse', tag: 'COURTYARD PAVILION' },
      center: { model: 'commercialPlaza', tag: 'ARCHITECTURAL MONOLITH' },
      right: { model: 'medicalTower', tag: 'HIGH-SPEC MEP CORE' }
    }
  };

  const SITE_PROJECTS = [
    {
      id: 'gulberg-heights',
      name: 'Gulberg Heights Commercial',
      city: 'LAHORE · GULBERG III',
      area: '4 Kanal · 42,500 sq. ft.',
      pkr: 'PKR 485M – 520M',
      status: 'Grey Structure (RCC)',
      engr: 'Engr. Tariq Mahmood',
      pct: 74,
      wire: 44,
      model: 'craneFrame',
      desc: '6-storey concrete frame with double basement parking, post-tensioned slabs, and curtain-wall facade embeds.'
    },
    {
      id: 'dha-phase-8',
      name: 'DHA Phase 8 Residence',
      city: 'KARACHI · DHA PHASE 8',
      area: '2 Kanal · 9,000 sq. ft.',
      pkr: 'PKR 135M – 148M',
      status: 'Finishing & MEP',
      engr: 'Engr. Salman Qureshi',
      pct: 91,
      wire: 72,
      model: 'modernVilla',
      desc: 'Cantilevered exposed-concrete villa with basement theatre, coastal waterproofing, Travertine cladding, and 20kW solar.'
    },
    {
      id: 'margalla-enclave',
      name: 'Margalla Commercial Enclave',
      city: 'ISLAMABAD · SECTOR F-7',
      area: '68,000 sq. ft.',
      pkr: 'PKR 820M – 890M',
      status: 'Foundation & Shoring',
      engr: 'Engr. Usman Afridi',
      pct: 38,
      wire: 34,
      model: 'commercialPlaza',
      desc: 'Seismic Zone 2B compliant corporate and retail tower engineered for wide column spans and central VRF plant.'
    },
    {
      id: 'bahria-orchard',
      name: 'Bahria Orchard Villas — Blk C',
      city: 'LAHORE · RAIWIND RD',
      area: '5 × 10 Marla · 22,500 sq. ft.',
      pkr: 'PKR 165M – 178M',
      status: 'Handed Over',
      engr: 'Engr. Adeel Nawaz',
      pct: 100,
      wire: 64,
      model: 'townhouseCluster',
      desc: 'Five turnkey residences delivered 18 days ahead of contract schedule for overseas Pakistani homeowners in London and Dubai.'
    },
    {
      id: 'clifton-medical',
      name: 'Clifton Medical Plaza',
      city: 'KARACHI · CLIFTON BLK 4',
      area: '54,000 sq. ft.',
      pkr: 'PKR 640M – 695M',
      status: 'Slab Pouring',
      engr: 'Engr. Bilal Raza',
      pct: 62,
      wire: 48,
      model: 'medicalTower',
      desc: 'Diagnostic and outpatient plaza featuring hospital stretcher lifts, backup synchronization, and cleanroom MEP risers.'
    },
    {
      id: 'e7-courtyard',
      name: 'E-7 Courtyard Residence',
      city: 'ISLAMABAD · SECTOR E-7',
      area: '1 Kanal · 4,800 sq. ft.',
      pkr: 'PKR 76M – 84M',
      status: 'Architectural Finishing',
      engr: 'Engr. Kamran Javed',
      pct: 84,
      wire: 76,
      model: 'courtyardHouse',
      desc: 'Minimalist Margalla-facing courtyard home with double-height living lounge, radiant floor heating, and solid ash millwork.'
    },
    {
      id: 'model-town-apartments',
      name: 'Model Town Boutique Suites',
      city: 'LAHORE · MODEL TOWN',
      area: '16 Marla · 14,400 sq. ft.',
      pkr: 'PKR 152M – 168M',
      status: 'Masonry & Plaster',
      engr: 'Engr. Faisal Mehmood',
      pct: 52,
      wire: 54,
      model: 'apartmentBlock',
      desc: 'Low-rise serviced apartment block with private recessed balconies, sound-insulated partitions, and smart utility sub-metering.'
    }
  ];

  /* ------------------------------------------------------------------------
     3. BILINGUAL DICTIONARY (ENGLISH / URDU)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      'brand.name': 'MHB Construction',
      'nav.projects': 'The Site',
      'nav.buildtrack': 'BuildTrack',
      'nav.services': 'Services',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.login': 'Client Login',
      'nav.install': 'Install App',
      'nav.quoteList': 'Quote list',
      'hero.eyebrow': 'LAHORE · KARACHI · ISLAMABAD — EST. 2011',
      'hero.line1': 'We build.',
      'hero.line2': 'You watch it',
      'hero.line3': 'happen.',
      'hero.tier1': 'Grey Structure',
      'hero.tier2': 'Standard Finish',
      'hero.tier3': 'Premium Finish',
      'hero.ctaProjects': 'Explore The Site',
      'hero.ctaBuildtrack': 'Launch BuildTrack',
      'hero.chip1Label': 'ACTIVE SITES',
      'hero.chip2Label': 'PORTFOLIO VALUE',
      'hero.chip3Label': 'LIVE PORTAL',
      'hero.chip3Val': 'MHB BuildTrack',
      'projects.eyebrow': 'INTERACTIVE MODEL RAIL // LAHORE · KARACHI · ISLAMABAD',
      'projects.hint': 'DRAG RAIL OR SCROLL · CLICK ANY MODEL TO INSPECT',
      'projects.giant': 'The Site.',
      'projects.requestQuote': 'Request Quote',
      'quote.drawerTitle': 'Quote List',
      'quote.proceed': 'Send to MHB Engineers',
      'bt.eyebrow': 'PROPRIETARY CONSTRUCTION PLATFORM',
      'bt.title': 'MHB BuildTrack — live modules on an interactive rail.',
      'bt.sub': 'Drag the BuildTrack rail and click any module card to pull it center stage. Toggle Admin View / Client View to morph permissions and workspaces in real time.',
      'bt.roleAdmin': 'Admin View',
      'bt.roleClient': 'Client View',
      'bt.tabAdmin': 'Admin Dashboard',
      'bt.tabClient': 'Client Dashboard',
      'bt.tabProgress': 'Project & Progress',
      'bt.tabPayments': 'Payments (PKR)',
      'bt.tabMaterials': 'Material Stock',
      'bt.tabReports': 'PDF Reports',
      'bt.tabNotifications': 'Notifications',
      'about.eyebrow': 'ABOUT MHB CONSTRUCTION',
      'about.title': 'Built on structural discipline, documented down to every bag of cement.',
      'about.lead': 'Founded in Lahore in 2011, MHB Construction executes high-specification residential and commercial builds across DHA, Gulberg, Clifton, and Islamabad’s F-sectors.',
      'about.body': 'Most delays and cost overruns in Pakistani construction happen between the site and the owner’s phone — lost receipts, unverified steel tonnage, and vague WhatsApp updates. We built MHB BuildTrack so every resident and overseas Pakistani client sees exact slab dates, verified material stock, and milestone invoices in one ledger.',
      'about.stat1': 'PROJECTS DELIVERED',
      'about.stat2': 'SQ. FT. BUILT',
      'about.stat3': 'ON-SITE TRACK RECORD',
      'about.stat4': 'OVERSEAS & LOCAL CLIENTS',
      'services.eyebrow': 'CAPABILITIES & EXECUTION',
      'services.title': 'Five disciplined scopes. One accountable engineering team.',
      'services.s1Title': 'Grey Structure & RCC Execution',
      'services.s1Desc': 'Excavation, anti-termite treatment, raft foundations, Grade-60 steel fixing, and 7/28-day cylinder-tested concrete slabs.',
      'services.s2Title': 'Turnkey Architectural Finishing',
      'services.s2Desc': 'Imported porcelain tiling, concealed Grohe/Porta fixtures, solid ash woodwork, double-glazed aluminum fenestration, and facade cladding.',
      'services.s3Title': 'Commercial Plazas & Mixed-Use',
      'services.s3Desc': 'Basement shoring, post-tensioned slabs, fire-fighting risers, elevator shafts, and corporate shell-and-core handovers.',
      'services.s4Title': 'Structural & MEP Engineering',
      'services.s4Desc': 'In-house structural drafting, VRF/inverter HVAC ducting, Pakistan Cables electrical schematics, and pressure-tested PPR plumbing.',
      'services.s5Title': 'Overseas Owner Build Management',
      'services.s5Desc': 'Dedicated resident engineer, bi-weekly video walkthroughs, verified vendor weigh-bridge slips, and BuildTrack live ledger access.',
      'process.eyebrow': 'EXECUTION METHODOLOGY',
      'process.title': 'Four phases from soil test to key handover.',
      'process.s1Title': 'Plan & Lock BOQ',
      'process.s1Desc': 'Soil geotechnical testing, structural vetting, line-by-line PKR Bill of Quantities, and BuildTrack portal onboarding before excavation starts.',
      'process.s2Title': 'Build on Site',
      'process.s2Desc': 'Dedicated PEC-registered site engineer oversees steel fixing, cube-tested pours, MEP rough-in, and finishing crews against locked drawings.',
      'process.s3Title': 'Track Live',
      'process.s3Desc': 'Review timestamped site photographs, weigh-bridge material slips, stage completion bars, and milestone invoices from Lahore, London, or Dubai.',
      'process.s4Title': 'Handover & Archive',
      'process.s4Desc': 'Snag-list closure, MEP warranties, as-built drawings, and a complete digital PDF archive of every receipt and structural test.',
      'login.eyebrow': 'PORTAL ACCESS PREVIEW',
      'login.title': 'Experience the MHB BuildTrack sign-in flow.',
      'login.tabClient': 'Client Portal',
      'login.tabAdmin': 'Admin Console',
      'login.notice': 'Demo preview — pre-filled test credentials. Click sign in to open the live BuildTrack module above.',
      'login.emailLabel': 'EMAIL OR CLIENT ID',
      'login.passLabel': 'ACCESS PIN / PASSWORD',
      'login.submit': 'Sign In to Workspace',
      'feat.f1Title': 'PWA Ready',
      'feat.f1Desc': 'Installs straight onto Android & iOS home screens with offline shell access at remote sites.',
      'feat.f2Title': 'Urdu + English',
      'feat.f2Desc': 'Full Nastaliq RTL support so site supervisors and overseas homeowners read the exact same ledger.',
      'feat.f3Title': 'PDF Reports',
      'feat.f3Desc': 'Clean monthly progress certificates and BOQ payment breakdowns ready to archive or share.',
      'feat.f4Title': 'Live Alerts',
      'feat.f4Desc': 'Instant updates for slab pours, low cement or rebar stock, and upcoming installment milestones.',
      'feat.f5Title': 'Built for Site',
      'feat.f5Desc': 'High-contrast concrete-tone layout readable in direct Lahore and Karachi sunlight.',
      'contact.eyebrow': 'START A CONVERSATION',
      'contact.title': 'Planning a plot build or commercial plaza? Talk to our engineers.',
      'contact.name': 'FULL NAME',
      'contact.phone': 'PHONE / WHATSAPP',
      'contact.city': 'PROJECT CITY',
      'contact.size': 'PLOT SIZE & SCOPE',
      'contact.brief': 'PROJECT BRIEF',
      'contact.submit': 'Request BOQ Consultation',
      'footer.desc': 'Architectural residential & commercial construction across Pakistan, backed by the MHB BuildTrack live management platform.',
      'footer.top': 'BACK TO TOP ↑'
    },
    ur: {
      'brand.name': 'ایم ایچ بی کنسٹرکشن',
      'nav.projects': 'سائٹ ریل',
      'nav.buildtrack': 'بلڈ ٹریک',
      'nav.services': 'خدمات',
      'nav.about': 'تعارف',
      'nav.contact': 'رابطہ',
      'nav.login': 'کلائنٹ لاگ اِن',
      'nav.install': 'ایپ انسٹال کریں',
      'nav.quoteList': 'کوٹ لسٹ',
      'hero.eyebrow': 'لاہور · کراچی · اسلام آباد — 2011 سے',
      'hero.line1': 'ہم تعمیر کرتے ہیں۔',
      'hero.line2': 'آپ ہر مرحلہ',
      'hero.line3': 'براہِ راست دیکھیں۔',
      'hero.tier1': 'گرے اسٹرکچر',
      'hero.tier2': 'اسٹینڈرڈ فنش',
      'hero.tier3': 'پریمیم فنش',
      'hero.ctaProjects': 'سائٹ ماڈلز دیکھیں',
      'hero.ctaBuildtrack': 'بلڈ ٹریک کھولیں',
      'hero.chip1Label': 'جاری سائٹس',
      'hero.chip2Label': 'مکمل پورٹ فولیو',
      'hero.chip3Label': 'لائیو پورٹل',
      'hero.chip3Val': 'ایم ایچ بی بلڈ ٹریک',
      'projects.eyebrow': 'انٹرایکٹو ماڈل ریل // لاہور · کراچی · اسلام آباد',
      'projects.hint': 'ریل کو ڈریگ کریں یا اسکرول کریں · تفصیل کے لیے ماڈل پر کلک کریں',
      'projects.giant': 'دی سائٹ۔',
      'projects.requestQuote': 'کوٹیشن حاصل کریں',
      'quote.drawerTitle': 'کوٹیشن فہرست',
      'quote.proceed': 'انجینئرز کو بھیجیں',
      'bt.eyebrow': 'جدید تعمیراتی مینجمنٹ پلیٹ فارم',
      'bt.title': 'ایم ایچ بی بلڈ ٹریک — انٹرایکٹو ریل پر لائیو ماڈیولز۔',
      'bt.sub': 'بلڈ ٹریک ریل کو ڈریگ کریں اور کسی بھی ماڈیول کارڈ پر کلک کر کے اسے مرکز میں کھولیں۔ ایڈمن اور کلائنٹ ویو فوراً تبدیل کریں۔',
      'bt.roleAdmin': 'ایڈمن ویو',
      'bt.roleClient': 'کلائنٹ ویو',
      'bt.tabAdmin': 'ایڈمن ڈیش بورڈ',
      'bt.tabClient': 'کلائنٹ ڈیش بورڈ',
      'bt.tabProgress': 'منصوبہ اور پیش رفت',
      'bt.tabPayments': 'ادائیگیاں (روپے)',
      'bt.tabMaterials': 'میٹریل اسٹاک',
      'bt.tabReports': 'پی ڈی ایف رپورٹس',
      'bt.tabNotifications': 'اطلاعات',
      'about.eyebrow': 'ایم ایچ بی کنسٹرکشن کا تعارف',
      'about.title': 'مضبوط انجینئرنگ اصول، سیمنٹ کی ہر بوری کے مکمل حساب کے ساتھ۔',
      'about.lead': '2011 میں لاہور سے آغاز کرنے والی ایم ایچ بی کنسٹرکشن ڈی ایچ اے، گلبرگ، کلفٹن اور اسلام آباد کے ایف سیکٹرز میں معیاری رہائشی و کمرشل تعمیرات انجام دے رہی ہے۔',
      'about.body': 'پاکستان میں تعمیراتی تاخیر اور اضافی لاگت کی بڑی وجہ سائٹ اور مالک کے درمیان غیر واضح رابطہ ہوتا ہے۔ ہم نے ایم ایچ بی بلڈ ٹریک بنایا تاکہ مقامی اور اوورسیز پاکستانی کلائنٹس ہر سلیب کی تاریخ، سریے اور سیمنٹ کا اسٹاک اور اقساط کا مکمل ریکارڈ ایک ہی پورٹل پر دیکھ سکیں۔',
      'about.stat1': 'مکمل منصوبے',
      'about.stat2': 'مربع فٹ تعمیر',
      'about.stat3': 'عملی تجربہ',
      'about.stat4': 'مطمئن و اوورسیز کلائنٹس',
      'services.eyebrow': 'خدمات اور تعمیراتی دائرہ کار',
      'services.title': 'پانچ منظم شعبے۔ ایک ذمہ دار انجینئرنگ ٹیم۔',
      'services.s1Title': 'گرے اسٹرکچر اور آر سی سی تعمیر',
      'services.s1Desc': 'کھدائی، دیمک سے بچاؤ، رافٹ فاؤنڈیشن، گریڈ 60 سریا اور لیب ٹیسٹ شدہ مضبوط کنکریٹ سلیب۔',
      'services.s2Title': 'ٹرن کی آرکیٹیکچرل فنشنگ',
      'services.s2Desc': 'امپورٹڈ پورسلین ٹائلز، معیاری سینٹری، سالڈ ایش لکڑی کا کام، ڈبل گلیزڈ ایلومینیم اور ایلیویشن۔',
      'services.s3Title': 'کمرشل پلازے اور ملٹی اسٹوری عمارتیں',
      'services.s3Desc': 'بیسمنٹ شورنگ، پوسٹ ٹینشنڈ سلیب، فائر فائٹنگ، لفٹ شافٹ اور کمرشل شیل اینڈ کور۔',
      'services.s4Title': 'اسٹرکچرل اور ایم ای پی انجینئرنگ',
      'services.s4Desc': 'ان ہاؤس اسٹرکچرل ڈرافٹنگ، ایچ وی اے سی ڈکٹنگ، پاکستان کیبلز وائرنگ اور پریشر ٹیسٹ شدہ پلمبنگ۔',
      'services.s5Title': 'اوورسیز مالکان کے لیے سائٹ نگرانی',
      'services.s5Desc': 'مقامی ریزیڈنٹ انجینئر، ویڈیو واک تھرو، ویٹ برج سلپس اور چوبیس گھنٹے بلڈ ٹریک پورٹل رسائی۔',
      'process.eyebrow': 'طریقۂ کار',
      'process.title': 'مٹی کے ٹیسٹ سے چابی کی حوالگی تک چار واضح مراحل۔',
      'process.s1Title': 'منصوبہ بندی اور بی او کیو',
      'process.s1Desc': 'جیو ٹیکنیکل ٹیسٹ، اسٹرکچرل ڈرائنگز کی توثیق، مکمل روپے میں بی او کیو اور بلڈ ٹریک اکاؤنٹ کا اجرا۔',
      'process.s2Title': 'سائٹ پر معیاری تعمیر',
      'process.s2Desc': 'پی ای سی رجسٹرڈ انجینئر کی نگرانی میں سریے کی بندھائی، کنکریٹ کیوب ٹیسٹ اور ایم ای پی کی تنصیب۔',
      'process.s3Title': 'لائیو پیش رفت دیکھیں',
      'process.s3Desc': 'لاہور، لندن یا دبئی سے روزانہ سائٹ تصاویر، میٹریل رسیدیں اور مراحل کی تکمیل براہِ راست دیکھیں۔',
      'process.s4Title': 'حوالگی اور مکمل ریکارڈ',
      'process.s4Desc': 'آخری معائنہ، وارنٹی دستاویزات، ایز بلٹ ڈرائنگز اور تمام رسیدوں کا مکمل ڈیجیٹل پی ڈی ایف ریکارڈ۔',
      'login.eyebrow': 'پورٹل لاگ اِن ڈیمو',
      'login.title': 'ایم ایچ بی بلڈ ٹریک سائن اِن کا عملی تجربہ کریں۔',
      'login.tabClient': 'کلائنٹ پورٹل',
      'login.tabAdmin': 'ایڈمن کنسول',
      'login.notice': 'یہ صرف ڈیمو ہے — آزمائشی تفصیلات پہلے سے درج ہیں۔ اوپر بلڈ ٹریک کھولنے کے لیے سائن اِن دبائیں۔',
      'login.emailLabel': 'ای میل یا کلائنٹ آئی ڈی',
      'login.passLabel': 'پاس ورڈ یا پن',
      'login.submit': 'ورک اسپیس میں داخل ہوں',
      'feat.f1Title': 'پی ڈبلیو اے ایپ',
      'feat.f1Desc': 'اینڈرائیڈ اور آئی او ایس ہوم اسکرین پر براہِ راست انسٹال ہو کر آف لائن شیل فراہم کرتا ہے۔',
      'feat.f2Title': 'اردو اور انگریزی',
      'feat.f2Desc': 'مکمل نستعلیق اردو سپورٹ تاکہ سائٹ سپروائزر اور اوورسیز مالک ایک ہی ریکارڈ پڑھ سکیں۔',
      'feat.f3Title': 'پی ڈی ایف رپورٹس',
      'feat.f3Desc': 'ماہانہ کارکردگی سرٹیفکیٹ اور ادائیگیوں کا مکمل خلاصہ ایک کلک میں محفوظ یا شیئر کریں۔',
      'feat.f4Title': 'فوری اطلاعات',
      'feat.f4Desc': 'کنکریٹ پورنگ، کم اسٹاک وارننگ اور اگلی قسط کی بروقت اطلاع موبائل پر حاصل کریں۔',
      'feat.f5Title': 'سائٹ کے لیے موزوں',
      'feat.f5Desc': 'لاہور اور کراچی کی تیز دھوپ میں بھی واضح نظر آنے والا ہائی کنٹراسٹ ڈیزائن۔',
      'contact.eyebrow': 'رابطہ کریں',
      'contact.title': 'رہائشی پلاٹ یا کمرشل پلازہ تعمیر کروانا ہے؟ ہمارے انجینئرز سے بات کریں۔',
      'contact.name': 'مکمل نام',
      'contact.phone': 'فون / واٹس ایپ',
      'contact.city': 'شہر منتخب کریں',
      'contact.size': 'پلاٹ کا رقبہ اور نوعیت',
      'contact.brief': 'منصوبے کی تفصیل',
      'contact.submit': 'بی او کیو مشاورت حاصل کریں',
      'footer.desc': 'پاکستان بھر میں معیاری رہائشی اور کمرشل تعمیرات — ایم ایچ بی بلڈ ٹریک لائیو پلیٹ فارم کے ساتھ۔',
      'footer.top': 'اوپر جائیں ↑'
    }
  };

  let currentLang = 'en';
  let lenis = null;
  let toastTimer = null;
  let timelineScrollTrigger = null;
  const quoteList = [];

  /* ------------------------------------------------------------------------
     4. TOAST FEEDBACK & QUOTE DRAWER HELPERS
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    if (window.gsap && !prefersReducedMotion) {
      gsap.fromTo(toastEl, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: 'expo.out' });
    }
    toastTimer = setTimeout(() => {
      if (window.gsap && !prefersReducedMotion) {
        gsap.to(toastEl, { y: 10, opacity: 0, duration: 0.25, onComplete: () => { toastEl.hidden = true; } });
      } else {
        toastEl.hidden = true;
      }
    }, 3200);
  }

  function renderQuoteDrawer() {
    const countEl = document.getElementById('quote-count');
    const listEl = document.getElementById('quote-drawer-list');
    if (countEl) countEl.textContent = `(${quoteList.length})`;
    if (!listEl) return;

    if (!quoteList.length) {
      listEl.innerHTML = '<li class="quote-drawer__empty mono-label">No projects queued yet. Select any building on The Site rail and click Request Quote.</li>';
      return;
    }

    listEl.innerHTML = quoteList.map((item) => `
      <li class="quote-drawer__item">
        <div>
          <strong>${item.name}</strong>
          <small class="mono-label">${item.city} · ${item.area}</small>
          <small class="mono-num">${item.pkr}</small>
        </div>
        <button type="button" class="quote-drawer__remove" data-remove-quote="${item.id}">Remove</button>
      </li>
    `).join('');

    listEl.querySelectorAll('[data-remove-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = quoteList.findIndex((q) => q.id === btn.getAttribute('data-remove-quote'));
        if (idx >= 0) {
          quoteList.splice(idx, 1);
          renderQuoteDrawer();
        }
      });
    });
  }

  function initQuoteDrawer() {
    const drawer = document.getElementById('quote-drawer');
    const pill = document.getElementById('quote-pill');
    const closeBtn = document.getElementById('quote-drawer-close');
    const backdrop = document.getElementById('quote-drawer-backdrop');
    const proceedBtn = document.getElementById('quote-proceed-btn');

    const closeDrawer = () => { if (drawer) drawer.hidden = true; };
    const openDrawer = () => {
      renderQuoteDrawer();
      if (drawer) drawer.hidden = false;
    };

    if (pill) pill.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (proceedBtn) {
      proceedBtn.addEventListener('click', () => {
        closeDrawer();
        const brief = document.getElementById('c-brief');
        if (brief && quoteList.length) {
          brief.value = `Interested in BOQ quotes for: ${quoteList.map((q) => `${q.name} (${q.pkr})`).join(', ')}.`;
        }
        scrollToTarget('#contact');
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. LANGUAGE & RTL SWITCHER
     ------------------------------------------------------------------------ */
  function applyLanguage(lang, skipRefresh = false) {
    const dict = I18N[lang] || I18N.en;
    currentLang = lang;
    const isRtl = lang === 'ur';

    document.documentElement.lang = isRtl ? 'ur' : 'en';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    try { localStorage.setItem('mhb-lang', lang); } catch (_) { /* ignore */ }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!dict[key]) return;
      if (key === 'hero.line3' && !isRtl) {
        el.innerHTML = 'happen<span class="amber-dot">.</span>';
      } else if (key === 'projects.giant' && !isRtl) {
        el.innerHTML = 'The Site<span class="amber-dot">.</span>';
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === lang);
    });

    if (!skipRefresh && window.ScrollTrigger) {
      buildTimelineScroll();
      ScrollTrigger.refresh();
    }
  }

  function initLanguageToggle() {
    let saved = 'en';
    try {
      const stored = localStorage.getItem('mhb-lang');
      if (stored === 'en' || stored === 'ur') saved = stored;
    } catch (_) { saved = 'en'; }
    applyLanguage(saved, true);

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const next = currentLang === 'en' ? 'ur' : 'en';
        applyLanguage(next);
        showToast(next === 'ur' ? 'زبان اردو میں تبدیل ہو گئی' : 'Switched language to English');
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. LENIS SMOOTH SCROLL + STICKY NAVBAR
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    if (prefersReducedMotion || typeof window.Lenis === 'undefined') return;
    lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    if (window.gsap) {
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -74, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }

  function initNavbar() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    let lastY = window.scrollY;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const open = drawer && !drawer.hidden;
      if (!open && y > 130 && y > lastY + 4) {
        navbar.classList.add('is-hidden');
      } else if (y < lastY - 4 || y <= 130) {
        navbar.classList.remove('is-hidden');
      }
      lastY = y;
    }, { passive: true });

    if (menuToggle && drawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        drawer.hidden = isOpen;
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href.length < 2) return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        if (menuToggle && drawer && !drawer.hidden) {
          menuToggle.setAttribute('aria-expanded', 'false');
          drawer.hidden = true;
        }
        scrollToTarget(href);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. CUSTOM CURSOR (AMBER DOT + CONTEXT LABEL) & MAGNETIC BUTTONS
     ------------------------------------------------------------------------ */
  function initCursorAndMagnetics() {
    if (!isFinePointer || prefersReducedMotion || !window.gsap) return;
    const wrap = document.getElementById('cursor-wrap');
    const pill = document.getElementById('cursor-pill');
    if (!wrap || !pill) return;

    document.body.classList.add('has-custom-cursor');

    const xTo = gsap.quickTo(wrap, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(wrap, 'y', { duration: 0.16, ease: 'power3.out' });

    window.addEventListener('mousemove', (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
      const el = e.target.closest('[data-cursor]');
      if (el) {
        pill.textContent = el.getAttribute('data-cursor') || '';
        wrap.classList.add('has-label');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const el = e.target.closest('[data-cursor]');
      if (el && !e.relatedTarget?.closest('[data-cursor]')) {
        wrap.classList.remove('has-label');
      }
    });

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, {
          x: (e.clientX - (r.left + r.width / 2)) * 0.2,
          y: (e.clientY - (r.top + r.height / 2)) * 0.2,
          duration: 0.35,
          ease: 'power3.out'
        });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'expo.out' });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. IDLE AMBIENT MOTION (FLOATING SHADOWS & SWINGING CRANE HOOKS)
     ------------------------------------------------------------------------ */
  function startIdleCraneMotion(scope = document) {
    if (prefersReducedMotion || !window.gsap) return;
    scope.querySelectorAll('.crane-hook').forEach((hook) => {
      gsap.killTweensOf(hook);
      gsap.fromTo(
        hook,
        { rotation: -5 },
        { rotation: 5, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' }
      );
    });
  }

  function startHeroIdleFloat() {
    if (prefersReducedMotion || !window.gsap) return;
    document.querySelectorAll('.hero-model').forEach((model, i) => {
      const art = model.querySelector('.hero-model__art');
      const shadow = model.querySelector('.model-shadow');
      const dur = 2.8 + i * 0.45;
      if (art) {
        gsap.to(art, { y: -8, duration: dur, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.35 });
      }
      if (shadow) {
        gsap.to(shadow, { scaleX: 0.88, opacity: 0.65, duration: dur, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.35 });
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. RECIPE 1 — HERO SCENE SWAP WITH MOTION BLUR + 6s AUTO-CYCLE
     ------------------------------------------------------------------------ */
  function initHeroSceneSwap() {
    const tierOrder = ['grey', 'standard', 'premium'];
    let currentIndex = 0;
    let isSwapping = false;
    let pendingTierIdx = null;
    let userInteracted = false;
    let autoBarTween = null;

    const artLeft = document.getElementById('hero-art-left');
    const artCenter = document.getElementById('hero-art-center');
    const artRight = document.getElementById('hero-art-right');
    const tagLeft = document.getElementById('hero-tag-left');
    const tagCenter = document.getElementById('hero-tag-center');
    const tagRight = document.getElementById('hero-tag-right');
    const rateEl = document.getElementById('hero-tier-rate');
    const titleEl = document.getElementById('hero-tier-title');
    const descEl = document.getElementById('hero-tier-desc');
    const optionBtns = Array.from(document.querySelectorAll('[data-tier]'));
    const modelEls = Array.from(document.querySelectorAll('.hero-model'));

    function populateTierDOM(key) {
      const data = HERO_TIERS[key];
      if (!data) return;
      if (artLeft) artLeft.innerHTML = MODELS[data.left.model];
      if (artCenter) artCenter.innerHTML = MODELS[data.center.model];
      if (artRight) artRight.innerHTML = MODELS[data.right.model];
      if (tagLeft) tagLeft.textContent = data.left.tag;
      if (tagCenter) tagCenter.textContent = data.center.tag;
      if (tagRight) tagRight.textContent = data.right.tag;
      if (rateEl) rateEl.textContent = data.rate;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      startIdleCraneMotion(document.getElementById('hero-models'));
    }

    function scheduleAutoCycle() {
      if (autoBarTween) autoBarTween.kill();
      optionBtns.forEach((btn) => {
        const fill = btn.querySelector('.tier-opt__fill');
        if (fill && window.gsap) gsap.set(fill, { scaleX: 0 });
      });
      if (userInteracted || prefersReducedMotion || !window.gsap) return;

      const activeBtn = optionBtns[currentIndex];
      const fill = activeBtn?.querySelector('.tier-opt__fill');
      if (fill) {
        autoBarTween = gsap.to(fill, {
          scaleX: 1,
          duration: 6,
          ease: 'none',
          onComplete: () => {
            if (!userInteracted) {
              const nextIdx = (currentIndex + 1) % tierOrder.length;
              swapToTier(nextIdx, false);
            }
          }
        });
      }
    }

    function swapToTier(nextIdx, fromUser) {
      if (fromUser) {
        userInteracted = true;
        if (autoBarTween) autoBarTween.kill();
      }
      if (isSwapping) {
        pendingTierIdx = nextIdx;
        return;
      }
      if (nextIdx === currentIndex) return;

      const dir = nextIdx > currentIndex ? 1 : -1;
      const nextKey = tierOrder[nextIdx];
      currentIndex = nextIdx;

      optionBtns.forEach((btn, i) => {
        const active = i === nextIdx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
        const fill = btn.querySelector('.tier-opt__fill');
        if (fill && window.gsap) gsap.set(fill, { scaleX: active && fromUser ? 1 : 0 });
      });

      if (prefersReducedMotion || !window.gsap) {
        populateTierDOM(nextKey);
        return;
      }

      isSwapping = true;
      const copyLines = [rateEl, titleEl, descEl].filter(Boolean);

      const tl = gsap.timeline({
        onComplete: () => {
          isSwapping = false;
          if (pendingTierIdx !== null && pendingTierIdx !== currentIndex) {
            const queued = pendingTierIdx;
            pendingTierIdx = null;
            swapToTier(queued, true);
            return;
          }
          pendingTierIdx = null;
          if (!userInteracted) scheduleAutoCycle();
        }
      });

      /* 1. Current 3 models exit with x offset + blur(12px) + opacity 0 + slight scale */
      tl.to(modelEls, {
        x: -110 * dir,
        filter: 'blur(12px)',
        opacity: 0,
        scale: 0.88,
        duration: 0.42,
        stagger: 0.08,
        ease: 'expo.in'
      }, 0)
        /* 2. Right-side copy masks out */
        .to(copyLines, {
          yPercent: -108,
          duration: 0.34,
          stagger: 0.04,
          ease: 'power3.in'
        }, 0.04)
        /* 3. Swap DOM mid-flight */
        .add(() => {
          populateTierDOM(nextKey);
          gsap.set(modelEls, { x: 110 * dir, filter: 'blur(12px)', opacity: 0, scale: 0.9 });
          gsap.set(copyLines, { yPercent: 108 });
        })
        /* 4. New 3 models enter from opposite side blur(12px) -> blur(0px) */
        .to(modelEls, {
          x: 0,
          filter: 'blur(0px)',
          opacity: (i) => (i === 1 ? 1 : 0.88),
          scale: 1,
          duration: 0.56,
          stagger: 0.08,
          ease: 'expo.out',
          clearProps: 'filter'
        })
        /* 5. Masked line reveal on right */
        .to(copyLines, {
          yPercent: 0,
          duration: 0.62,
          stagger: 0.06,
          ease: 'expo.out'
        }, '<0.08');
    }

    populateTierDOM('grey');
    startHeroIdleFloat();

    optionBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => swapToTier(idx, true));
    });

    /* Start 6s auto-cycle after preloader completes */
    return { startCycle: scheduleAutoCycle };
  }

  /* ------------------------------------------------------------------------
     10. RECIPES 2, 3, 4 — THE SITE RAIL + FLIP SELECT + QUOTE MOTIONPATH ARC
     ------------------------------------------------------------------------ */
  function initSiteRail() {
    const viewport = document.getElementById('site-rail-viewport');
    const track = document.getElementById('site-rail-track');
    const focusLayer = document.getElementById('site-focus');
    const focusBackdrop = document.getElementById('site-focus-backdrop');
    const focusSlot = document.getElementById('site-focus-slot');
    const detailPanel = document.getElementById('site-detail');
    const backBtn = document.getElementById('site-detail-back');
    const quoteBtn = document.getElementById('request-quote-btn');
    const openBtBtn = document.getElementById('sd-open-bt');
    const headlineEl = document.getElementById('site-headline');
    const prevBtn = document.getElementById('site-prev');
    const nextBtn = document.getElementById('site-next');

    if (!viewport || !track) return;

    /* Populate 7 Hanging Architectural Models */
    track.innerHTML = SITE_PROJECTS.map((proj, idx) => `
      <article class="site-hanger" data-project-idx="${idx}" tabindex="0" style="--wire-h: ${proj.wire}px;" data-cursor="VIEW">
        <div class="site-hanger__wire" aria-hidden="true"></div>
        <div class="site-hanger__model" data-flip-id="site-model-${proj.id}">
          ${MODELS[proj.model]}
          <div class="model-shadow"></div>
        </div>
        <div class="site-hanger__meta">
          <span class="mono-label">${proj.city}</span>
          <strong>${proj.name}</strong>
          <span class="mono-num">${proj.area} · ${proj.pct}%</span>
        </div>
      </article>
    `).join('');

    startIdleCraneMotion(track);

    const hangers = Array.from(track.querySelectorAll('.site-hanger'));
    const swayTweens = [];
    let railDraggable = null;
    let selectedProject = null;
    let activeHanger = null;
    let activeModelEl = null;
    let isTransitioning = false;

    /* Idle Pendulum Sway (random phase & duration, transform-origin top) */
    function startPendulumSway() {
      if (prefersReducedMotion || !window.gsap) return;
      hangers.forEach((hanger, i) => {
        const amp = 1.4 + (i % 3) * 0.45;
        const dur = 2.9 + (i % 4) * 0.4;
        const tw = gsap.fromTo(
          hanger,
          { rotation: -amp },
          {
            rotation: amp,
            duration: dur,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: -(i * 0.55)
          }
        );
        swayTweens.push(tw);
      });
    }

    function getRailBounds() {
      const maxDrag = Math.max(0, track.scrollWidth - viewport.clientWidth + 64);
      return { minX: -maxDrag, maxX: 0 };
    }

    function clampX(val) {
      const b = getRailBounds();
      return Math.max(b.minX, Math.min(b.maxX, val));
    }

    /* Velocity-reactive pendulum tilt */
    let tiltResetTimer = null;
    function applyVelocitySway(vx) {
      if (prefersReducedMotion || !window.gsap || selectedProject) return;
      const clampedTilt = Math.max(-9, Math.min(9, -vx * 0.32));
      swayTweens.forEach((t) => t.pause());
      gsap.to(hangers, { rotation: clampedTilt, duration: 0.22, ease: 'power2.out', overwrite: 'auto' });

      clearTimeout(tiltResetTimer);
      tiltResetTimer = setTimeout(() => {
        gsap.to(hangers, {
          rotation: 0,
          duration: 0.9,
          ease: 'elastic.out(1, 0.45)',
          onComplete: () => {
            if (!selectedProject) swayTweens.forEach((t) => t.resume());
          }
        });
      }, 140);
    }

    /* Setup GSAP Draggable with Custom Momentum Glide */
    let lastDragX = 0;
    let lastVelocity = 0;

    function setupRailDraggable() {
      if (railDraggable) railDraggable.kill();
      if (!window.Draggable) return;

      const instances = Draggable.create(track, {
        type: 'x',
        bounds: getRailBounds(),
        edgeResistance: 0.72,
        dragClickables: true,
        minimumMovement: 6,
        onPress() {
          gsap.killTweensOf(track, 'x');
          lastDragX = this.x;
          lastVelocity = 0;
        },
        onDrag() {
          lastVelocity = this.x - lastDragX;
          lastDragX = this.x;
          applyVelocitySway(lastVelocity);
        },
        onRelease() {
          if (Math.abs(lastVelocity) > 2 && !prefersReducedMotion) {
            const projected = clampX(this.x + lastVelocity * 11);
            gsap.to(track, {
              x: projected,
              duration: 0.85,
              ease: 'expo.out',
              onUpdate: () => this.update()
            });
          }
        }
      });
      railDraggable = instances[0];
    }

    /* Horizontal Mouse Wheel Support on Rail */
    viewport.addEventListener('wheel', (e) => {
      if (selectedProject) return;
      const dominantHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!dominantHorizontal && !e.shiftKey) return;
      e.preventDefault();
      const delta = dominantHorizontal ? e.deltaX : e.deltaY;
      const currentX = gsap.getProperty(track, 'x') || 0;
      const targetX = clampX(currentX - delta * 1.35);
      applyVelocitySway(-delta * 0.25);
      gsap.to(track, {
        x: targetX,
        duration: 0.55,
        ease: 'expo.out',
        onUpdate: () => { if (railDraggable) railDraggable.update(); }
      });
    }, { passive: false });

    function stepRail(direction) {
      if (selectedProject || !window.gsap) return;
      const currentX = gsap.getProperty(track, 'x') || 0;
      const targetX = clampX(currentX + direction * 340);
      applyVelocitySway(direction * 14);
      gsap.to(track, {
        x: targetX,
        duration: 0.75,
        ease: 'expo.out',
        onUpdate: () => { if (railDraggable) railDraggable.update(); }
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => stepRail(1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepRail(-1));

    /* Populate Detail Panel */
    function fillDetailPanel(proj) {
      const set = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
      };
      set('sd-city', proj.city);
      set('sd-name', proj.name);
      set('sd-desc', proj.desc);
      set('sd-area', proj.area);
      set('sd-pkr', proj.pkr);
      set('sd-status', proj.status);
      set('sd-engr', proj.engr);
      set('sd-pct', `${proj.pct}%`);
      const bar = document.getElementById('sd-bar');
      if (bar) {
        bar.style.width = '0%';
        requestAnimationFrame(() => { bar.style.width = `${proj.pct}%`; });
      }
    }

    /* RECIPE 3: SHARED-ELEMENT TRANSITION (GSAP FLIP) — OPEN PROJECT */
    function openProject(hanger) {
      if (isTransitioning || selectedProject) return;
      const idx = parseInt(hanger.getAttribute('data-project-idx') || '0', 10);
      const proj = SITE_PROJECTS[idx];
      const modelEl = hanger.querySelector('.site-hanger__model');
      if (!proj || !modelEl || !focusLayer || !focusSlot) return;

      isTransitioning = true;
      selectedProject = proj;
      activeHanger = hanger;
      activeModelEl = modelEl;
      if (railDraggable) railDraggable.disable();
      swayTweens.forEach((t) => t.pause());

      fillDetailPanel(proj);

      const others = hangers.filter((h) => h !== hanger);
      const wireAndMeta = [hanger.querySelector('.site-hanger__wire'), hanger.querySelector('.site-hanger__meta')];
      const maskedTexts = detailPanel.querySelectorAll('.line-mask > *');

      if (prefersReducedMotion || !window.Flip) {
        focusSlot.appendChild(modelEl);
        focusLayer.classList.add('is-open');
        focusLayer.style.opacity = '1';
        focusLayer.setAttribute('aria-hidden', 'false');
        others.forEach((o) => { o.style.opacity = '0.15'; });
        isTransitioning = false;
        return;
      }

      /* 1. Capture Flip state before reparenting */
      const state = Flip.getState(modelEl);

      /* 2. Reparent architectural model into centered focus slot */
      focusSlot.appendChild(modelEl);
      focusLayer.classList.add('is-open');
      focusLayer.setAttribute('aria-hidden', 'false');

      const tl = gsap.timeline({ onComplete: () => { isTransitioning = false; } });

      /* 3. Ghost remaining rail items */
      tl.to(others, { opacity: 0.15, scale: 0.9, filter: 'blur(1px)', duration: 0.6, ease: 'expo.out' }, 0)
        .to(wireAndMeta, { opacity: 0.12, duration: 0.4, ease: 'expo.out' }, 0)
        /* 4. Fade focus wash + shrink/reposition giant "The Site." headline */
        .to(focusLayer, { opacity: 1, duration: 0.45, ease: 'power3.out' }, 0)
        .to(headlineEl, { scale: 0.34, y: -24, opacity: 0.35, duration: 0.8, ease: 'expo.inOut' }, 0)
        /* 5. Shared-element flight via GSAP Flip */
        .add(Flip.from(state, {
          duration: 0.85,
          ease: 'expo.inOut',
          absolute: true,
          scale: true
        }), 0)
        /* 6. Detail panel slides in + masked line reveal */
        .fromTo(detailPanel, { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, ease: 'expo.out' }, 0.25)
        .fromTo(maskedTexts, { yPercent: 108 }, { yPercent: 0, duration: 0.6, stagger: 0.06, ease: 'expo.out' }, 0.32);
    }

    /* REVERSE SHARED-ELEMENT TRANSITION — CLOSE BACK TO RAIL */
    function closeProject(onClosed) {
      if (isTransitioning || !selectedProject || !activeHanger || !activeModelEl) return;
      isTransitioning = true;

      const hanger = activeHanger;
      const modelEl = activeModelEl;
      const others = hangers.filter((h) => h !== hanger);
      const wireAndMeta = [hanger.querySelector('.site-hanger__wire'), hanger.querySelector('.site-hanger__meta')];
      const metaNode = hanger.querySelector('.site-hanger__meta');

      if (prefersReducedMotion || !window.Flip) {
        hanger.insertBefore(modelEl, metaNode);
        focusLayer.classList.remove('is-open');
        focusLayer.style.opacity = '0';
        focusLayer.setAttribute('aria-hidden', 'true');
        others.forEach((o) => { o.style.opacity = '1'; });
        selectedProject = null;
        activeHanger = null;
        activeModelEl = null;
        if (railDraggable) railDraggable.enable();
        isTransitioning = false;
        if (onClosed) onClosed();
        return;
      }

      const state = Flip.getState(modelEl);
      hanger.insertBefore(modelEl, metaNode);

      const tl = gsap.timeline({
        onComplete: () => {
          focusLayer.classList.remove('is-open');
          focusLayer.setAttribute('aria-hidden', 'true');
          selectedProject = null;
          activeHanger = null;
          activeModelEl = null;
          if (railDraggable) railDraggable.enable();
          swayTweens.forEach((t) => t.resume());
          isTransitioning = false;
          if (onClosed) onClosed();
        }
      });

      tl.to(detailPanel, { x: 36, opacity: 0, duration: 0.35, ease: 'power3.in' }, 0)
        .add(Flip.from(state, {
          duration: 0.78,
          ease: 'expo.inOut',
          absolute: true,
          scale: true
        }), 0.06)
        .to(focusLayer, { opacity: 0, duration: 0.45, ease: 'power2.out' }, 0.2)
        .to(others, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.65, ease: 'expo.out', clearProps: 'filter' }, 0.22)
        .to(wireAndMeta, { opacity: 1, duration: 0.5, ease: 'expo.out' }, 0.22)
        .to(headlineEl, { scale: 1, y: 0, opacity: 1, duration: 0.75, ease: 'expo.inOut' }, 0.08);
    }

    /* RECIPE 4: REQUEST QUOTE = "ADD TO BAG" MOTIONPATH ARC + SQUASH & STRETCH */
    function triggerRequestQuote() {
      if (!selectedProject || !activeModelEl || isTransitioning) return;
      const proj = selectedProject;

      if (!quoteList.some((q) => q.id === proj.id)) {
        quoteList.push(proj);
      }
      renderQuoteDrawer();

      const folderEl = document.getElementById('quote-folder');
      const quotePill = document.getElementById('quote-pill');
      const navbarEl = document.getElementById('navbar');
      if (navbarEl) navbarEl.classList.remove('is-hidden');

      if (prefersReducedMotion || !window.gsap || !window.MotionPathPlugin || !folderEl) {
        showToast(`${proj.name} added to Quote List (${quoteList.length})`);
        closeProject();
        return;
      }

      isTransitioning = true;

      /* Clone the live SVG model at its exact viewport rect */
      const startRect = activeModelEl.getBoundingClientRect();
      const clone = activeModelEl.cloneNode(true);
      clone.className = 'flying-model-clone';
      clone.style.left = `${startRect.left}px`;
      clone.style.top = `${startRect.top}px`;
      clone.style.width = `${startRect.width}px`;
      clone.style.height = `${startRect.height}px`;
      document.body.appendChild(clone);

      /* Calculate target folder pocket coordinates (folder rests at bottom-right when x:0) */
      const targetX = (document.documentElement.dir === 'rtl' ? 100 : window.innerWidth - 102) - (startRect.left + startRect.width / 2);
      const targetY = (window.innerHeight - 92) - (startRect.top + startRect.height / 2);

      const tl = gsap.timeline({
        onComplete: () => {
          clone.remove();
          isTransitioning = false;
          closeProject();
        }
      });

      /* 1. Blueprint Folder slides in at bottom corner */
      tl.fromTo(folderEl, { x: 180, opacity: 0, rotation: 0, scaleX: 1, scaleY: 1 }, {
        x: 0,
        opacity: 1,
        duration: 0.36,
        ease: 'expo.out'
      }, 0)
        /* 2. Selected model shrinks & flies along curved MotionPath arc into the folder */
        .to(activeModelEl, { opacity: 0.15, duration: 0.2 }, 0.05)
        .to(clone, {
          motionPath: {
            path: [
              { x: 0, y: 0 },
              { x: targetX * 0.45, y: Math.min(-140, targetY * 0.35 - 120) },
              { x: targetX, y: targetY }
            ],
            curviness: 1.35
          },
          scale: 0.22,
          rotation: 14,
          duration: 0.72,
          ease: 'power3.inOut'
        }, 0.12)
        .to(clone, { opacity: 0, scale: 0.08, duration: 0.14 }, 0.76)
        /* 3. Folder squash & stretch on impact + tilt + slide out */
        .to(folderEl, { scaleX: 1.24, scaleY: 0.76, duration: 0.11, ease: 'power2.out' }, 0.8)
        .to(folderEl, { scaleX: 0.9, scaleY: 1.15, rotation: -8, duration: 0.15, ease: 'power2.out' })
        .to(folderEl, { scaleX: 1, scaleY: 1, rotation: -5, duration: 0.14, ease: 'power2.inOut' })
        .to(folderEl, { x: 190, opacity: 0, duration: 0.36, ease: 'expo.in' }, '+=0.1')
        /* 4. Navbar "Quote list (N)" pill bumps & ticks */
        .fromTo(quotePill, { scale: 1 }, {
          scale: 1.24,
          backgroundColor: '#F2A900',
          duration: 0.18,
          yoyo: true,
          repeat: 1,
          ease: 'power3.out',
          clearProps: 'backgroundColor'
        }, 0.85)
        .to(activeModelEl, { opacity: 1, duration: 0.25 }, 1.15);

      showToast(`${proj.name} added to Quote List (${quoteList.length})`);
    }

    /* Event Wiring */
    hangers.forEach((hanger) => {
      hanger.addEventListener('click', (e) => {
        if (railDraggable && railDraggable.isDragging) return;
        e.stopPropagation();
        openProject(hanger);
      });
      hanger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProject(hanger);
        }
      });
    });

    if (backBtn) backBtn.addEventListener('click', () => closeProject());
    if (focusBackdrop) focusBackdrop.addEventListener('click', () => closeProject());
    if (quoteBtn) quoteBtn.addEventListener('click', triggerRequestQuote);
    if (openBtBtn) {
      openBtBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeProject(() => scrollToTarget('#buildtrack'));
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && selectedProject) closeProject();
    });

    startPendulumSway();
    setupRailDraggable();

    return {
      refresh: () => {
        if (railDraggable) {
          railDraggable.applyBounds(getRailBounds());
        }
      }
    };
  }

  /* ------------------------------------------------------------------------
     11. RECIPE 5 — BUILDTRACK INTERACTIVE RAIL + FLIP FOCUS + BLUR MORPH
     ------------------------------------------------------------------------ */
  const btAPI = {
    openRoleAndCard: null
  };

  function animateCardInternals(card) {
    if (!card) return;

    /* Stagger internal rows & blocks */
    const staggerNodes = card.querySelectorAll('.stagger-item');
    if (window.gsap && !prefersReducedMotion && staggerNodes.length) {
      gsap.fromTo(
        staggerNodes,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: 'expo.out' }
      );
    }

    /* SVG Progress Rings */
    card.querySelectorAll('.ring-fg').forEach((circle) => {
      const pct = parseFloat(circle.getAttribute('data-ring') || '0');
      const r = parseFloat(circle.getAttribute('r') || '18');
      const circ = 2 * Math.PI * r;
      circle.style.strokeDasharray = `${circ}`;
      const offset = circ * (1 - pct / 100);
      if (prefersReducedMotion) {
        circle.style.strokeDashoffset = `${offset}`;
      } else {
        circle.style.strokeDashoffset = `${circ}`;
        requestAnimationFrame(() => { circle.style.strokeDashoffset = `${offset}`; });
      }
    });

    /* Vertical Bar Charts */
    card.querySelectorAll('[data-bar-h]').forEach((bar) => {
      const h = bar.getAttribute('data-bar-h') || '0';
      if (prefersReducedMotion) {
        bar.style.height = `${h}%`;
      } else {
        bar.style.height = '0%';
        requestAnimationFrame(() => { bar.style.height = `${h}%`; });
      }
    });

    /* Horizontal Progress & Stock Meters */
    card.querySelectorAll('[data-bt-bar]').forEach((bar) => {
      const w = bar.getAttribute('data-bt-bar') || '0';
      if (prefersReducedMotion) {
        bar.style.width = `${w}%`;
      } else {
        bar.style.width = '0%';
        requestAnimationFrame(() => { bar.style.width = `${w}%`; });
      }
    });

    /* Counter Animations */
    if (window.gsap && !prefersReducedMotion) {
      card.querySelectorAll('.bt-count').forEach((el) => {
        const target = parseFloat(el.getAttribute('data-bt-count') || '0');
        const dec = parseInt(el.getAttribute('data-bt-decimals') || '0', 10);
        const pre = el.getAttribute('data-bt-prefix') || '';
        const suf = el.getAttribute('data-bt-suffix') || '';
        const state = { v: 0 };
        gsap.to(state, {
          v: target,
          duration: 0.9,
          ease: 'expo.out',
          onUpdate: () => { el.textContent = `${pre}${state.v.toFixed(dec)}${suf}`; }
        });
      });
    }
  }

  function initBuildTrackRail() {
    const stage = document.getElementById('bt-rail-stage');
    const viewport = document.getElementById('bt-rail-viewport');
    const track = document.getElementById('bt-rail-track');
    const focusLayer = document.getElementById('bt-focus');
    const focusBackdrop = document.getElementById('bt-focus-backdrop');
    const focusSlot = document.getElementById('bt-focus-slot');
    const roleBtns = Array.from(document.querySelectorAll('[data-role-view]'));
    const roleSummary = document.getElementById('bt-role-summary');
    const prevBtn = document.getElementById('bt-prev');
    const nextBtn = document.getElementById('bt-next');

    if (!stage || !viewport || !track) return;

    const cards = Array.from(track.querySelectorAll('.bt-card'));
    let btDraggable = null;
    let activeCard = null;
    let cardPlaceholder = null;
    let isFlipping = false;
    let activeRole = 'admin';

    function getBtBounds() {
      const maxDrag = Math.max(0, track.scrollWidth - viewport.clientWidth + 64);
      return { minX: -maxDrag, maxX: 0 };
    }

    function clampBtX(val) {
      const b = getBtBounds();
      return Math.max(b.minX, Math.min(b.maxX, val));
    }

    /* Draggable BuildTrack Rail with Momentum */
    let lastX = 0;
    let vel = 0;
    function setupBtDraggable() {
      if (btDraggable) btDraggable.kill();
      if (!window.Draggable) return;
      btDraggable = Draggable.create(track, {
        type: 'x',
        bounds: getBtBounds(),
        edgeResistance: 0.72,
        dragClickables: true,
        minimumMovement: 6,
        onPress() {
          gsap.killTweensOf(track, 'x');
          lastX = this.x;
          vel = 0;
        },
        onDrag() {
          vel = this.x - lastX;
          lastX = this.x;
        },
        onRelease() {
          if (Math.abs(vel) > 2 && !prefersReducedMotion) {
            gsap.to(track, {
              x: clampBtX(this.x + vel * 10),
              duration: 0.8,
              ease: 'expo.out',
              onUpdate: () => this.update()
            });
          }
        }
      })[0];
    }

    viewport.addEventListener('wheel', (e) => {
      if (activeCard) return;
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horiz && !e.shiftKey) return;
      e.preventDefault();
      const delta = horiz ? e.deltaX : e.deltaY;
      const curX = gsap.getProperty(track, 'x') || 0;
      gsap.to(track, {
        x: clampBtX(curX - delta * 1.35),
        duration: 0.55,
        ease: 'expo.out',
        onUpdate: () => { if (btDraggable) btDraggable.update(); }
      });
    }, { passive: false });

    function stepBtRail(dir) {
      if (activeCard || !window.gsap) return;
      const curX = gsap.getProperty(track, 'x') || 0;
      gsap.to(track, {
        x: clampBtX(curX + dir * 420),
        duration: 0.72,
        ease: 'expo.out',
        onUpdate: () => { if (btDraggable) btDraggable.update(); }
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => stepBtRail(1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepBtRail(-1));

    /* Shared-Element Flip Focus on BuildTrack Card */
    function focusCard(card) {
      if (isFlipping || activeCard || card.classList.contains('is-role-hidden')) return;
      isFlipping = true;
      activeCard = card;
      if (btDraggable) btDraggable.disable();

      const siblings = cards.filter((c) => c !== card && !c.classList.contains('is-role-hidden'));

      /* Insert invisible placeholder to keep rail geometry steady */
      cardPlaceholder = document.createElement('div');
      cardPlaceholder.style.width = `${card.offsetWidth}px`;
      cardPlaceholder.style.flexShrink = '0';

      if (prefersReducedMotion || !window.Flip) {
        card.parentNode.insertBefore(cardPlaceholder, card);
        focusSlot.appendChild(card);
        focusLayer.classList.add('is-open');
        focusLayer.style.opacity = '1';
        focusLayer.setAttribute('aria-hidden', 'false');
        siblings.forEach((s) => { s.style.opacity = '0.15'; });
        animateCardInternals(card);
        isFlipping = false;
        return;
      }

      const state = Flip.getState(card);
      card.parentNode.insertBefore(cardPlaceholder, card);
      focusSlot.appendChild(card);
      focusLayer.classList.add('is-open');
      focusLayer.setAttribute('aria-hidden', 'false');

      const tl = gsap.timeline({
        onComplete: () => {
          animateCardInternals(card);
          isFlipping = false;
        }
      });

      tl.to(siblings, { opacity: 0.15, scale: 0.9, duration: 0.55, ease: 'expo.out' }, 0)
        .to(focusLayer, { opacity: 1, duration: 0.4, ease: 'power3.out' }, 0)
        .add(Flip.from(state, {
          duration: 0.78,
          ease: 'expo.inOut',
          absolute: true,
          nested: true
        }), 0);
    }

    function unfocusCard(onDone) {
      if (isFlipping || !activeCard || !cardPlaceholder) return;
      isFlipping = true;

      const card = activeCard;
      const placeholder = cardPlaceholder;
      const siblings = cards.filter((c) => c !== card && !c.classList.contains('is-role-hidden'));

      if (prefersReducedMotion || !window.Flip) {
        placeholder.parentNode.insertBefore(card, placeholder);
        placeholder.remove();
        focusLayer.classList.remove('is-open');
        focusLayer.style.opacity = '0';
        focusLayer.setAttribute('aria-hidden', 'true');
        siblings.forEach((s) => { s.style.opacity = '1'; });
        activeCard = null;
        cardPlaceholder = null;
        if (btDraggable) btDraggable.enable();
        isFlipping = false;
        if (onDone) onDone();
        return;
      }

      const state = Flip.getState(card);
      placeholder.parentNode.insertBefore(card, placeholder);
      placeholder.remove();

      const tl = gsap.timeline({
        onComplete: () => {
          focusLayer.classList.remove('is-open');
          focusLayer.setAttribute('aria-hidden', 'true');
          activeCard = null;
          cardPlaceholder = null;
          if (btDraggable) btDraggable.enable();
          isFlipping = false;
          if (onDone) onDone();
        }
      });

      tl.add(Flip.from(state, {
        duration: 0.72,
        ease: 'expo.inOut',
        absolute: true,
        nested: true
      }), 0)
        .to(focusLayer, { opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.15)
        .to(siblings, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' }, 0.2);
    }

    /* Admin / Client Toggle with Recipe 1 Motion-Blur Morph */
    function switchRole(nextRole, autoOpenCardId = null) {
      const performMorph = () => {
        activeRole = nextRole;
        const isClient = nextRole === 'client';

        roleBtns.forEach((btn) => {
          const active = btn.getAttribute('data-role-view') === nextRole;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', String(active));
        });

        const applyRoleDOM = () => {
          stage.setAttribute('data-active-role', nextRole);
          cards.forEach((c) => {
            const allowed = (c.getAttribute('data-roles') || 'admin,client').split(',');
            c.classList.toggle('is-role-hidden', !allowed.includes(nextRole));
          });
          if (roleSummary) {
            roleSummary.textContent = isClient
              ? 'CLIENT PORTAL · USMAN SIDDIQUI (PLOT 44-B PRIVATE LEDGER)'
              : 'ADMIN CONSOLE · ENGR. HAMZA MALIK (14 ACTIVE SITES)';
          }
          gsap.set(track, { x: 0 });
          if (btDraggable) btDraggable.applyBounds(getBtBounds());
        };

        if (prefersReducedMotion || !window.gsap) {
          applyRoleDOM();
          if (autoOpenCardId) {
            const target = cards.find((c) => c.getAttribute('data-bt-card') === autoOpenCardId);
            if (target) focusCard(target);
          }
          return;
        }

        const dir = isClient ? 1 : -1;
        const tl = gsap.timeline({
          onComplete: () => {
            if (autoOpenCardId) {
              const target = cards.find((c) => c.getAttribute('data-bt-card') === autoOpenCardId);
              if (target) focusCard(target);
            }
          }
        });

        tl.to(track, { x: -70 * dir, filter: 'blur(12px)', opacity: 0, duration: 0.38, ease: 'expo.in' })
          .add(() => {
            applyRoleDOM();
            gsap.set(track, { x: 70 * dir, filter: 'blur(12px)', opacity: 0 });
          })
          .to(track, {
            x: 0,
            filter: 'blur(0px)',
            opacity: 1,
            duration: 0.52,
            ease: 'expo.out',
            clearProps: 'filter',
            onComplete: () => {
              cards.filter((c) => !c.classList.contains('is-role-hidden')).forEach(animateCardInternals);
            }
          });
      };

      if (activeCard) {
        unfocusCard(performMorph);
      } else {
        performMorph();
      }
    }

    btAPI.openRoleAndCard = (role) => {
      switchRole(role, role === 'admin' ? 'admin-dashboard' : 'client-dashboard');
    };

    /* Wire Card Clicks, Close Buttons, Role Buttons, Filters & Toasts */
    cards.forEach((card) => {
      card.addEventListener('click', (e) => {
        if (activeCard === card) return;
        if (btDraggable && btDraggable.isDragging) return;
        if (e.target.closest('button')) return;
        focusCard(card);
      });
      card.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !activeCard) {
          e.preventDefault();
          focusCard(card);
        }
      });
      const closeBtn = card.querySelector('.bt-card__close');
      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          unfocusCard();
        });
      }
    });

    if (focusBackdrop) focusBackdrop.addEventListener('click', () => unfocusCard());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeCard) unfocusCard();
    });

    roleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextRole = btn.getAttribute('data-role-view');
        if (nextRole && nextRole !== activeRole) switchRole(nextRole);
      });
    });

    stage.querySelectorAll('[data-toast-msg]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        showToast(btn.getAttribute('data-toast-msg'));
      });
    });

    /* Payment Filters */
    const payFilters = document.querySelectorAll('[data-pay-filter]');
    const payRows = document.querySelectorAll('#payments-table tbody tr');
    payFilters.forEach((pill) => {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        const filter = pill.getAttribute('data-pay-filter');
        payFilters.forEach((p) => p.classList.toggle('is-active', p === pill));
        payRows.forEach((row) => {
          row.classList.toggle('is-filtered-out', filter !== 'all' && row.getAttribute('data-pay-status') !== filter);
        });
      });
    });

    /* Mark All Read */
    const markAllBtn = document.getElementById('mark-all-read-btn');
    const unreadBadge = document.getElementById('bt-unread-badge');
    if (markAllBtn) {
      markAllBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('#notif-list .notif-item').forEach((item) => item.classList.remove('is-unread'));
        if (unreadBadge) unreadBadge.textContent = '0 NEW';
        showToast('All site notifications marked as read');
      });
    }

    setupBtDraggable();

    /* Hydrate initial preview rings/bars when section scrolls into view */
    if (window.ScrollTrigger && !prefersReducedMotion) {
      ScrollTrigger.create({
        trigger: stage,
        start: 'top 80%',
        once: true,
        onEnter: () => cards.forEach(animateCardInternals)
      });
    } else {
      cards.forEach(animateCardInternals);
    }

    return {
      refresh: () => {
        if (btDraggable) btDraggable.applyBounds(getBtBounds());
      }
    };
  }

  /* ------------------------------------------------------------------------
     12. PAGE-LEVEL ANIMATIONS (PRELOADER, COUNTERS, PARALLAX, SERVICES, TIMELINE)
     ------------------------------------------------------------------------ */
  function initServicesPreview() {
    const rows = document.querySelectorAll('.service-row');
    const previewImg = document.getElementById('service-preview-img');
    const previewTag = document.getElementById('service-preview-tag');
    if (!rows.length || !previewImg) return;

    function activate(row) {
      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');
      const src = row.getAttribute('data-service-img');
      const alt = row.getAttribute('data-service-alt') || '';
      const tag = row.getAttribute('data-service-tag') || '';
      if (previewTag) previewTag.textContent = tag;
      if (src && previewImg.getAttribute('src') !== src) {
        previewImg.classList.add('is-swapping');
        setTimeout(() => {
          previewImg.setAttribute('src', src);
          previewImg.setAttribute('alt', alt);
          previewImg.classList.remove('is-swapping');
        }, 120);
      }
    }

    rows.forEach((row) => {
      row.addEventListener('mouseenter', () => activate(row));
      row.addEventListener('focus', () => activate(row));
      row.addEventListener('click', () => activate(row));
    });
  }

  function buildTimelineScroll() {
    if (timelineScrollTrigger) {
      timelineScrollTrigger.kill();
      timelineScrollTrigger = null;
    }

    const container = document.getElementById('construction-timeline');
    const railFill = document.getElementById('timeline-rail-fill');
    const steps = document.querySelectorAll('.timeline-step');
    if (!container || !railFill || !steps.length) return;

    const isHorizontal = window.innerWidth >= 960;
    if (prefersReducedMotion || !window.ScrollTrigger) {
      gsap.set(railFill, { scaleX: 1, scaleY: 1 });
      steps.forEach((s) => s.classList.add('is-reached'));
      return;
    }

    gsap.set(railFill, isHorizontal ? { scaleX: 0, scaleY: 1 } : { scaleX: 1, scaleY: 0 });
    timelineScrollTrigger = ScrollTrigger.create({
      trigger: container,
      start: 'top 74%',
      end: 'bottom 58%',
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set(railFill, isHorizontal ? { scaleX: p } : { scaleY: p });
        steps.forEach((step, idx) => {
          step.classList.toggle('is-reached', p >= idx / Math.max(1, steps.length - 1) - 0.04);
        });
      }
    });
  }

  function initScrollEffects(siteRailAPI, btRailAPI) {
    if (!window.gsap || !window.ScrollTrigger) {
      document.querySelectorAll('[data-count]').forEach((el) => {
        el.textContent = `${el.getAttribute('data-count')}${el.getAttribute('data-suffix') || ''}`;
      });
      return;
    }

    /* Count-up numbers */
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = parseFloat(el.getAttribute('data-count') || '0');
      const dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suf = el.getAttribute('data-suffix') || '';

      if (prefersReducedMotion) {
        el.textContent = `${target.toFixed(dec)}${suf}`;
        return;
      }

      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: 'top 86%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: 'expo.out',
            onUpdate: () => { el.textContent = `${obj.val.toFixed(dec)}${suf}`; }
          });
        }
      });
    });

    if (!prefersReducedMotion) {
      document.querySelectorAll('.reveal-image').forEach((fig) => {
        const img = fig.querySelector('img');
        gsap.fromTo(fig, { clipPath: 'inset(12% 0% 0% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'expo.out',
          scrollTrigger: { trigger: fig, start: 'top 82%', once: true }
        });
        if (img) {
          gsap.fromTo(img, { scale: 1.12 }, {
            scale: 1,
            duration: 1.3,
            ease: 'power3.out',
            scrollTrigger: { trigger: fig, start: 'top 82%', once: true }
          });
        }
      });

      document.querySelectorAll('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '-0.08');
        gsap.to(el, {
          yPercent: speed * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });
      });
    }

    buildTimelineScroll();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        buildTimelineScroll();
        if (siteRailAPI) siteRailAPI.refresh();
        if (btRailAPI) btRailAPI.refresh();
        ScrollTrigger.refresh();
      }, 220);
    });
  }

  function initPreloader(heroAPI) {
    const preloader = document.getElementById('preloader');
    const countEl = document.getElementById('preloader-count');
    const barEl = document.getElementById('preloader-bar');

    const finishHeroIntro = () => {
      document.body.classList.remove('is-loading');
      if (prefersReducedMotion || !window.gsap) {
        if (heroAPI) heroAPI.startCycle();
        return;
      }
      const tl = gsap.timeline({
        defaults: { ease: 'expo.out' },
        onComplete: () => { if (heroAPI) heroAPI.startCycle(); }
      });
      tl.fromTo('.hero__title .line-inner', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.09 })
        .fromTo('.hero-model', { y: 36, opacity: 0, filter: 'blur(10px)' }, {
          y: (i) => (i === 1 ? 0 : -18),
          opacity: (i) => (i === 1 ? 1 : 0.88),
          filter: 'blur(0px)',
          duration: 0.95,
          stagger: 0.08,
          clearProps: 'filter'
        }, '-=0.7')
        .fromTo('.tier-opt', { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.65, stagger: 0.07 }, '-=0.65');
    };

    if (!preloader || prefersReducedMotion || !window.gsap) {
      if (preloader) preloader.remove();
      finishHeroIntro();
      return;
    }

    const strokes = preloader.querySelectorAll('.draw-stroke');
    strokes.forEach((el) => {
      if (typeof el.getTotalLength === 'function') {
        const len = Math.ceil(el.getTotalLength());
        el.style.strokeDasharray = `${len}`;
        el.style.strokeDashoffset = `${len}`;
      }
    });
    gsap.set('.preloader__logo .draw-accent', { scale: 0, transformOrigin: 'center' });
    gsap.set('.hero__title .line-inner', { yPercent: 110 });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        preloader.remove();
        finishHeroIntro();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
    });

    tl.to(strokes, { strokeDashoffset: 0, duration: 0.85, stagger: 0.1, ease: 'power2.inOut' }, 0)
      .to('.preloader__logo .draw-accent', { scale: 1, duration: 0.35, ease: 'back.out(2)' }, 0.5)
      .to(counter, {
        val: 100,
        duration: 1.0,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (countEl) countEl.textContent = `${String(Math.round(counter.val)).padStart(3, '0')}%`;
        }
      }, 0)
      .to(barEl, { scaleX: 1, duration: 1.0, ease: 'power2.inOut' }, 0)
      .to('.preloader__inner', { y: -20, opacity: 0, duration: 0.3, ease: 'power2.in' }, '+=0.06')
      .to(preloader, { yPercent: -100, duration: 0.78, ease: 'expo.inOut' }, '-=0.08');
  }

  /* ------------------------------------------------------------------------
     13. LOGIN DEMO, CONTACT FORM & PWA REGISTRATION
     ------------------------------------------------------------------------ */
  function initForms() {
    const loginTabs = document.querySelectorAll('[data-login-role]');
    const loginForm = document.getElementById('demo-login-form');
    const emailInput = document.getElementById('login-email');
    const statusBox = document.getElementById('login-status');
    const statusFill = document.getElementById('login-status-fill');
    const statusText = document.getElementById('login-status-text');
    const submitBtn = document.getElementById('login-submit-btn');

    let selectedLoginRole = 'client';

    loginTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        selectedLoginRole = tab.getAttribute('data-login-role') || 'client';
        loginTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        if (emailInput) {
          emailInput.value = selectedLoginRole === 'admin'
            ? 'hamza.malik@mhbconstruction.pk'
            : 'usman.siddiqui@client-demo.pk';
        }
      });
    });

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!statusBox || !statusFill || !statusText || !submitBtn) return;
        submitBtn.disabled = true;
        statusBox.hidden = false;
        statusText.textContent = 'AUTHENTICATING DEMO SESSION...';
        statusFill.style.width = '0%';

        const finish = () => {
          statusText.textContent = selectedLoginRole === 'admin'
            ? 'ACCESS GRANTED — OPENING ADMIN CONSOLE'
            : 'ACCESS GRANTED — OPENING CLIENT PORTAL';
          setTimeout(() => {
            scrollToTarget('#buildtrack');
            setTimeout(() => {
              if (typeof btAPI.openRoleAndCard === 'function') {
                btAPI.openRoleAndCard(selectedLoginRole);
              }
            }, 520);
            showToast(selectedLoginRole === 'admin'
              ? 'Signed in as Engr. Hamza Malik (Admin Demo)'
              : 'Signed in as Usman Siddiqui (Client Demo)');
            submitBtn.disabled = false;
            statusBox.hidden = true;
          }, 300);
        };

        if (window.gsap && !prefersReducedMotion) {
          gsap.fromTo(statusFill, { width: '0%' }, { width: '100%', duration: 0.9, ease: 'power3.inOut', onComplete: finish });
        } else {
          statusFill.style.width = '100%';
          setTimeout(finish, 300);
        }
      });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('c-name') || {}).value || '';
        const phone = (document.getElementById('c-phone') || {}).value || '';
        if (!name.trim() || !phone.trim()) {
          showToast('Please enter your name and phone/WhatsApp number.');
          return;
        }
        showToast(`Thank you, ${name.trim()}. Demo BOQ consultation logged for MHB Lahore Desk.`);
        contactForm.reset();
      });
    }
  }

  function initPWA() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
    let deferredPrompt = null;
    const installBtn = document.getElementById('install-app-btn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          showToast('MHB BuildTrack installed to your device.');
          installBtn.hidden = true;
        }
        deferredPrompt = null;
      });
    }
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    if (window.gsap) {
      const plugins = [window.ScrollTrigger, window.Flip, window.Draggable, window.MotionPathPlugin].filter(Boolean);
      if (plugins.length) gsap.registerPlugin(...plugins);
    }

    initLanguageToggle();
    initSmoothScroll();
    initNavbar();
    initQuoteDrawer();
    initCursorAndMagnetics();
    const heroAPI = initHeroSceneSwap();
    const siteRailAPI = initSiteRail();
    const btRailAPI = initBuildTrackRail();
    initServicesPreview();
    initScrollEffects(siteRailAPI, btRailAPI);
    initForms();
    initPWA();
    initPreloader(heroAPI);
  });
})();
