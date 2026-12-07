/* ==========================================================================
   Project data
   --------------------------------------------------------------------------
   Every fact here comes from Jamyang Pema's resume. To add your own photos:
     1. Put the image files in assets/images/projects/<project-id>/
     2. List them in that project's `photos` array, for example:
          photos: [
            { src: "assets/images/projects/jsw-law/zone-a-slab.jpg",
              caption: "Zone A first-floor slab pour" }
          ]
     3. Set `cover` to the photo you want on the project card.
   Until then the site shows the labelled technical drawing and photo
   placeholders, so nothing is presented as a photograph of your work.
   ========================================================================== */

window.PROJECTS = [
  {
    id: "jsw-law",
    number: "01",
    title: "JSW Law School Staff Residence",
    short: "Institutional staff housing across three construction zones.",
    category: "building",
    categoryLabel: "Institutional building",
    location: "Pangbisa, Bhutan",
    type: "Institutional staff housing",
    value: "AUD 3.3 million",
    scale: "3 zones (A–C) · multiple 2BHK and 3BHK units",
    role: "Site Engineer",
    employer: "Phuensum Builders Pvt Ltd",
    period: "Jul 2022 – Nov 2023",
    drawing: "assets/images/drawings/jsw-law.svg",
    cover: "assets/images/projects/jsw-law/rabsey-facades-finished.jpg",
    featured: true,
    summary:
      "An institutional staff housing development for the Jigme Singye Wangchuck School of Law, delivered across three construction zones. I supervised daily RCC and finishing works across Zones A to C and checked them for compliance with the drawings and specifications.",
    scope: [
      "Three construction zones (A, B and C)",
      "Multiple two-bedroom and three-bedroom residential units",
      "RCC frame, brick masonry and Rabsey timber facade",
      "Finishes: plastering, tiling and painting",
      "MEP fit-out"
    ],
    responsibilities: [
      "Supervised RCC and finishing construction",
      "Managed reinforcement, formwork and concreting activities",
      "Supervised brick masonry, timber facade, plastering, tiling and painting",
      "Coordinated MEP fit-out activities",
      "Conducted QA/QC inspections",
      "Identified structural and finishing defects and implemented corrective actions",
      "Coordinated subcontractors, labour and material deliveries to hold progress and schedule",
      "Prepared Running Account Bills, progress reports and construction documentation",
      "Liaised with the client and consultants to resolve technical issues"
    ],
    challenges: [
      {
        challenge: "Structural and finishing defects found during inspection, including beam depth variation and facade alignment gaps.",
        response: "Recorded the defects through QA/QC inspections and implemented corrective actions."
      },
      {
        challenge: "Keeping progress on schedule across three zones with multiple trades.",
        response: "Coordinated subcontractors, labour and material deliveries to hold progress and schedule."
      }
    ],
    skills: ["RCC supervision", "QA/QC", "Defect management", "Subcontractor coordination", "RAB preparation", "Progress reporting", "Client liaison"],
    photos: [
      { src: "assets/images/projects/jsw-law/rabsey-facades-finished.jpg", caption: "Completed Rabsey timber facades and roof on the staff residence blocks" },
      { src: "assets/images/projects/jsw-law/staff-residence-exterior.jpg", caption: "Staff residence block with Rabsey timber facade, Pangbisa" },
      { src: "assets/images/projects/jsw-law/rabsey-facade-install.jpg", caption: "Rabsey timber facades being installed on a two-storey block" },
      { src: "assets/images/projects/jsw-law/facade-and-roofing.jpg", caption: "Facade and roofing works on scaffolding" },
      { src: "assets/images/projects/jsw-law/single-storey-unit.jpg", caption: "Single-storey unit nearing completion" },
      { src: "assets/images/projects/jsw-law/project-team.jpg", caption: "Project team at the JSW Law School Staff Residence" }
    ]
  },
  {
    id: "dumra-homes",
    number: "02",
    title: "Dumra Homes Phase II",
    short: "Six residential villas, inspected and reported villa by villa.",
    category: "building",
    categoryLabel: "Residential building",
    location: "Ngabiphu, Bhutan",
    type: "Residential villas",
    value: "≈ AUD 1,058,400 (AUD 176,400 per villa)",
    scale: "6 villas · ≈ 2,326.6 sq ft each · ≈ 13,960 sq ft total",
    role: "Site Engineer",
    employer: "Phuensum Builders Pvt Ltd",
    period: "Jul 2022 – Nov 2023",
    drawing: "assets/images/drawings/dumra-homes.svg",
    cover: "assets/images/projects/dumra-homes/villa-block-masonry.jpg",
    featured: true,
    summary:
      "A six-villa residential development. I supervised the structural and envelope works against the design, inspected every villa, and wrote a 29-page Construction Status Report with status tables for each villa and corrective-action recommendations.",
    scope: [
      "Six residential villas of approximately 2,326.6 sq ft each",
      "RCC frame and M20 concrete slabs",
      "Brick masonry",
      "UPVC windows, Rabsey timber facade and PPGI roof trusses"
    ],
    responsibilities: [
      "Supervised RCC frame construction",
      "Monitored M20 concrete slab works",
      "Supervised brick masonry",
      "Monitored UPVC window, timber facade and PPGI roof truss installations",
      "Conducted QA/QC inspections across all six villas",
      "Documented defects with photographic and dimensioned evidence",
      "Prepared a 29-page Construction Status Report",
      "Reviewed architectural drawings against as-built conditions",
      "Monitored material procurement and construction costs"
    ],
    challenges: [
      {
        challenge: "Defects across several villas, including beam depth variation, facade alignment and brickwork issues.",
        response: "Documented each defect with photographic and dimensioned evidence and set out corrective-action recommendations in a 29-page Construction Status Report, with structured status tables per villa.",
        evidence: [
          { src: "assets/images/projects/dumra-homes/defect-beam-depth.jpg", caption: "Beam depth variation: measured depths of 280–330 mm along single beam spans" },
          { src: "assets/images/projects/dumra-homes/defect-rabsey-facade.jpg", caption: "Rabsey facade alignment: gaps of 150–200 mm between the timber cornice and the RCC beam (window height 2.45 m)" }
        ]
      },
      {
        challenge: "Confirming that what was built matched the design.",
        response: "Reviewed the architectural drawings against as-built conditions."
      }
    ],
    skills: ["QA/QC inspection", "Defect documentation", "Technical reporting", "As-built review", "Cost monitoring", "RCC supervision"],
    photos: [
      { src: "assets/images/projects/dumra-homes/villa-block-masonry.jpg", caption: "Villa superstructure in block masonry beside completed villas with Rabsey facades" },
      { src: "assets/images/projects/dumra-homes/villa-frame-cornice.jpg", caption: "RCC frame and cornice band, with column starter bars for the next lift" },
      { src: "assets/images/projects/dumra-homes/slab-and-completed-villas.jpg", caption: "Cast slab with starter bars; finished villas behind" },
      { src: "assets/images/projects/dumra-homes/masonry-scaffolding.jpg", caption: "Brick masonry under way on bamboo scaffolding" },
      { src: "assets/images/projects/dumra-homes/first-floor-masonry.jpg", caption: "First-floor masonry walls going up" },
      { src: "assets/images/projects/dumra-homes/villa-masonry-cornice.jpg", caption: "Villa elevation in brick masonry with cornice band, on bamboo scaffolding" }
    ]
  },
  {
    id: "punakha-road",
    number: "03",
    title: "Punakha District Road Contract",
    short: "20 km district road: earthworks, pavement, drainage and retaining walls.",
    category: "infrastructure",
    categoryLabel: "Road infrastructure",
    location: "Punakha, Bhutan",
    type: "District road contract",
    value: "AUD 514,500",
    scale: "20 km · two concurrent sites",
    role: "Civil Site Engineer",
    employer: "Sonam Wangmo Builders",
    period: "May 2022 – Jun 2022",
    drawing: "assets/images/drawings/punakha-road.svg",
    cover: "assets/images/projects/punakha-road/illustration-hill-road-gabion.jpg",
    coverNote: "Illustration, not a project photograph",
    featured: false,
    notice:
      "No site photographs or drawings from this contract are available. The images on this page are illustrations and typical details drawn for this portfolio to show the kind of work involved. They are not project records.",
    noticeLabel: "About the images",
    summary:
      "A 20 km district road contract in Punakha. I supervised earthworks, pavement, drainage and retaining wall works across two concurrent sites, and prepared the rate analysis, estimates, BOQs and tender documentation that contributed to the contract award.",
    scope: [
      "Earthworks",
      "Pavement construction",
      "Drainage works",
      "Retaining wall construction"
    ],
    responsibilities: [
      "Supervised earthworks across two concurrent sites",
      "Supervised pavement construction",
      "Supervised drainage works",
      "Supervised retaining wall construction",
      "Monitored stability, batters and drainage compliance",
      "Prepared rate analysis and BOQs",
      "Prepared cost estimates and tender documentation",
      "Coordinated procurement, budgets and site records"
    ],
    challenges: [
      {
        challenge: "Hillside road works need stable batters, effective drainage and sound retaining walls.",
        response: "Monitored stability, batters and drainage compliance, and checked works against drawings, specifications and safety requirements."
      },
      {
        challenge: "Winning the contract on a competitive price.",
        response: "Prepared the rate analysis, cost estimates, BOQs and tender documentation, which contributed directly to the contract award."
      }
    ],
    skills: ["Earthworks", "Pavement", "Drainage", "Retaining walls", "Rate analysis", "BOQ", "Tender documentation"],
    photosHeading: "Illustrations and typical details",
    photos: [
      { src: "assets/images/projects/punakha-road/illustration-hill-road-gabion.jpg", caption: "Illustration: hill road cut with a gabion retaining wall on the uphill side" },
      { src: "assets/images/projects/punakha-road/illustration-stone-masonry-wall.jpg", caption: "Illustration: stone masonry retaining wall with weep holes" },
      { src: "assets/images/projects/punakha-road/typical-hill-road-section.png", caption: "Typical detail: cut-and-fill hill road cross-section (not a project drawing)", sheet: true },
      { src: "assets/images/projects/punakha-road/typical-masonry-wall-section.png", caption: "Typical detail: stone masonry retaining wall section (not a project drawing)", sheet: true }
    ]
  },
  {
    id: "double-brick-shed",
    number: "04",
    title: "Double-Brick Shed Design",
    short: "A 48 m² double-brick outbuilding designed to Australian Standards and the NCC.",
    category: "design",
    categoryLabel: "Design · Australia",
    location: "Tuart Hill, Western Australia",
    type: "Personal engineering design project",
    value: null,
    scale: "6.0 m × 8.0 m · 48 m²",
    role: "Designer (personal project)",
    employer: "Personal project",
    period: "2026",
    drawing: "assets/images/drawings/double-brick-shed.svg",
    cover: "assets/images/projects/double-brick-shed/cover-west-elevation.png",
    featured: false,
    notice:
      "These drawings are a draft for structural engineer review. They are not an approved or certified structural design.",
    summary:
      "A personal design project for a 6.0 × 8.0 m double-brick cavity shed in Tuart Hill. I documented it in an eight-sheet drawing set with reinforcement, lintel, wall-plate and roof tie-down, and inspection hold-point detail sheets, applying Australian Standards and the NCC to the design basis.",
    scope: [
      "Double-brick cavity walls, 110 + 50 + 110 mm",
      "Strip footing design basis",
      "100 mm reinforced concrete slab with SL72 mesh",
      "Colorbond skillion roof",
      "Eight-sheet construction drawing set",
      "Reinforcement, lintel, wall plate and roof tie-down details",
      "Inspection hold-point documentation"
    ],
    responsibilities: [
      "Prepared the design and the eight-sheet drawing set",
      "Applied AS 2870 to footings and slab",
      "Applied AS 3700 and AS/NZS 2699.1 to masonry",
      "Considered termite management under AS 3660.1",
      "Flagged termite management and fire separation for building surveyor review",
      "Checked the design against City of Stirling outbuilding requirements",
      "Scoped on-site stormwater soakwell sizing"
    ],
    challenges: [
      {
        challenge: "Meeting local council outbuilding rules.",
        response: "Checked the design against City of Stirling requirements for area, setbacks, the 2.4 m wall height limit and the building permit trigger."
      },
      {
        challenge: "Items outside a designer's sign-off.",
        response: "Flagged termite management and fire separation for building surveyor review, and marked the drawing set as a draft for structural engineer review."
      }
    ],
    standards: ["AS 2870", "AS 3700", "AS/NZS 2699.1", "AS 3660.1", "NCC 2025 Housing Provisions"],
    skills: ["Australian Standards", "NCC", "Masonry design basis", "Footing and slab detailing", "Drawing sets", "Hold-point documentation"],
    photos: [
      { src: "assets/images/projects/double-brick-shed/floor-plan.png", caption: "Sheet 04 · Floor plan 1:75 with opening schedule", sheet: true },
      { src: "assets/images/projects/double-brick-shed/west-east-elevations.png", caption: "Sheet 07 · West and east elevations 1:50", sheet: true },
      { src: "assets/images/projects/double-brick-shed/north-south-elevations-section.png", caption: "Sheet 08 · North and south elevations, section A–A", sheet: true },
      { src: "assets/images/projects/double-brick-shed/wall-footing-details.png", caption: "Sheet 06 · Wall and footing details", sheet: true },
      { src: "assets/images/projects/double-brick-shed/foundation-reinforcement-plan.png", caption: "Structural S01 · Foundation reinforcement plan (SL72 mesh)", sheet: true },
      { src: "assets/images/projects/double-brick-shed/footing-slab-reinforcement.png", caption: "Structural S02 · Footing and slab reinforcement details", sheet: true },
      { src: "assets/images/projects/double-brick-shed/lintels-masonry-details.png", caption: "Structural · Lintels, jambs and masonry details", sheet: true },
      { src: "assets/images/projects/double-brick-shed/interfaces-inspection-holds.png", caption: "Structural · Building interfaces and inspection hold points", sheet: true }
    ]
  },
  {
    id: "db-enclosure",
    number: "05",
    title: "Distribution Board Enclosure Design",
    short: "A complete 3D enclosure model built from scratch in Fusion 360.",
    category: "design",
    categoryLabel: "Design · Australia",
    location: "Perth, Western Australia",
    type: "Product engineering design",
    value: null,
    scale: "Full 3D model",
    role: "Civil Engineer",
    employer: "BiigEnergy Pty Ltd",
    period: "2026",
    software: "Autodesk Fusion 360",
    drawing: "assets/images/drawings/db-enclosure.svg",
    cover: "assets/images/projects/db-enclosure/powerboard-render.jpg",
    featured: false,
    summary:
      "I designed BiigEnergy's distribution board (DB) enclosure from scratch in Autodesk Fusion 360, producing the full 3D model including the housing, socket cut-outs, carry handles, bezel and company branding.",
    scope: [
      "Enclosure housing",
      "Socket cut-outs",
      "Carry handles",
      "Bezel",
      "Company branding"
    ],
    responsibilities: [
      "Developed the complete 3D enclosure model",
      "Designed the housing and socket cut-outs",
      "Incorporated the carry handles and bezel",
      "Integrated company branding",
      "Produced a coordinated engineering design"
    ],
    challenges: [],
    skills: ["Autodesk Fusion 360", "3D CAD modelling", "Product design"],
    photos: [
      { src: "assets/images/projects/db-enclosure/powerboard-design-sheet.jpg", caption: "4x4 Powerboard enclosure design sheet: front, right, left, rear and top views with feature details", drawing: true },
      { src: "assets/images/projects/db-enclosure/enclosure-render-cabinet.jpg", caption: "Fusion 360 render: enclosure with top cover, base and socket" },
      { src: "assets/images/projects/db-enclosure/enclosure-render-body.jpg", caption: "Fusion 360 render: enclosure body and flange" }
    ]
  },
  {
    id: "g3-structural",
    number: "06",
    title: "G+3 Residential Building Structural Design",
    short: "STAAD.Pro analysis and design of a four-storey RCC frame, compared with hand calculations to IS 456.",
    category: "academic",
    categoryLabel: "Academic · Structural",
    location: "Lovely Professional University, India",
    type: "Final-year project and journal paper",
    value: null,
    scale: "27.364 m × 18.975 m plan · 4 storeys at 3.048 m",
    role: "Co-author and designer (team of four students)",
    employer: "Lovely Professional University",
    period: "2017 – 2021",
    software: "STAAD.Pro v8i, AutoCAD 2020, MS Excel",
    drawing: "assets/images/drawings/g3-structural.svg",
    cover: "assets/images/projects/g3-structural/cover-jetir-paper.jpg",
    featured: false,
    summary:
      "A G+3 RCC-framed residential building modelled, analysed and designed in STAAD.Pro v8i, with the slab and beam design also worked by hand to IS 456:2000 and compared with the software output. Our student team, supervised by Ms Mandeep Kaur, published the work in JETIR (Vol. 8, Issue 5, May 2021).",
    scope: [
      "G+3 RCC frame, 27.364 m × 18.975 m, floor height 3.048 m",
      "M25 concrete and Fe415 steel; beams 350 × 350 mm, columns 460 × 460, 460 × 400 and 400 × 400 mm, 120 mm slabs",
      "Dead and live loads to IS 875 Parts 1 and 2 (live load 2 kN/m²)",
      "Seismic load to IS 1893 Part 1, Zone IV, special moment-resisting frame, in ±X and ±Z",
      "Wind load 1.4752 kN/m² (Punjab) on the top storey, in ±X and ±Z",
      "15 load combinations; beam, column and slab design in STAAD.Pro"
    ],
    responsibilities: [
      "Planned the building in AutoCAD 2020 and imported the plan into STAAD.Pro v8i",
      "Modelled the frame and applied dead, live, seismic and wind loads with 15 load combinations",
      "Designed beams, columns (C1–C3) and slabs in STAAD.Pro",
      "Hand-designed a two-way slab panel and a beam to IS 456:2000 and compared them with the software design",
      "Co-wrote the journal paper"
    ],
    challenges: [
      {
        challenge: "Trusting software output.",
        response: "Worked the slab and beam design by hand to IS 456:2000 and compared it with STAAD.Pro. The hand design gave more reinforcement than the software, for example 243.9 mm² against 229.4 mm² for the beam."
      }
    ],
    findings: [
      "Beam reinforcement: 229.4 mm² from STAAD.Pro against 243.9 mm² by hand",
      "Beam shear links: 2-legged 8 mm bars at 150 mm centres",
      "Maximum deflection: 17.082 mm in beams and 14.658 mm in columns",
      "Storey shear decreases with height"
    ],
    standards: ["IS 456:2000", "IS 875:1987 (Parts 1–3)", "IS 1893 (Part 1)"],
    publication: "M. Kaur, J. Pema, S. Tshering, R. Jha and F. Sohtun, \u201cDesign and Analysis of G+3 Residential Building Using STAAD-Pro\u201d, Journal of Emerging Technologies and Innovative Research (JETIR), Vol. 8, Issue 5, May 2021, pp. a753\u2013a764, ISSN 2349-5162, paper ID JETIR2105097. Also presented at EXPERT-2019.",
    publicationUrl: "assets/documents/Pema-et-al-2021-G3-Residential-Building-STAAD-Pro-JETIR.pdf",
    skills: ["STAAD.Pro", "RCC design", "Structural analysis", "Seismic and wind loading", "AutoCAD", "Technical writing"],
    photosHeading: "Figures from the paper",
    photos: [
      { src: "assets/images/projects/g3-structural/staad-3d-model.jpg", caption: "3D STAAD.Pro model of the G+3 frame" },
      { src: "assets/images/projects/g3-structural/building-plan.jpg", caption: "Building plan and column grid, 27.364 m long" },
      { src: "assets/images/projects/g3-structural/bending-moment.jpg", caption: "Bending moment diagram: sagging at mid-span, hogging at supports" },
      { src: "assets/images/projects/g3-structural/max-stress.jpg", caption: "Absolute maximum stress in the floor slabs" },
      { src: "assets/images/projects/g3-structural/storey-shear.jpg", caption: "Shear force acting on the structure" }
    ]
  },
  {
    id: "glass-soil",
    number: "07",
    title: "Expansive Soil Stabilisation Using Waste Glass Powder",
    short: "Laboratory study of a glass-waste stabiliser (SKPGW). Soaked CBR rose from ≈0.8% to 12.467% and swell fell to 0.241%.",
    category: "academic",
    categoryLabel: "Academic · Geotechnical",
    location: "Lovely Professional University, India",
    type: "Ground improvement project (CIV488)",
    value: null,
    scale: "SKPGW at 0%, 6%, 16% and 26% by dry weight",
    role: "Team lead (student project)",
    employer: "Lovely Professional University",
    period: "Dec 2020 – Jan 2021",
    drawing: "assets/images/drawings/glass-soil.svg",
    cover: "assets/images/projects/glass-soil/cover-soil-stabilisation.jpg",
    featured: false,
    chart: true,
    summary:
      "A laboratory study of kilned and powdered glass waste (SKPGW) as a stabiliser for expansive clay. I led a student team that tested the soil at 0%, 6%, 16% and 26% stabiliser through sieve analysis, Atterberg limits, compaction, UCS and soaked CBR. At 26% SKPGW the soaked CBR reached 12.467% with 0.241% swell, maximum dry density rose from 1.365 to 1.643 g/cm³, and UCS reached 927 kPa after 14 days of curing.",
    scope: [
      "Sieve analysis: 500 g sample through a 4.75 mm to 75 µm stack",
      "Atterberg limits with a Casagrande cup, to IS 2720 (Part 5):1985",
      "Compaction: 1 L mould, 3 layers, 2.5 kg rammer, 25 blows per layer",
      "UCS on 38 × 76 mm specimens, uncured and cured 7 and 14 days at 27 ± 2 °C, 1 mm/min",
      "Soaked CBR: 56 blows of a 4.5 kg rammer, 96 h soak, 50 mm plunger at 1.25 mm/min"
    ],
    responsibilities: [
      "Selected SKPGW and set the 0%, 6%, 16% and 26% mix design",
      "Prepared samples and ran sieve, Atterberg, compaction, UCS and CBR tests",
      "Controlled curing in a humidity-controlled chamber",
      "Analysed results and identified the optimum stabiliser content",
      "Led the team, trained members on test procedures and reported to the supervisor"
    ],
    challenges: [
      {
        challenge: "CBR values came out almost the same for every mix.",
        response: "Traced the cause with my supervisor to too little compaction effort, then re-compacted every sample at 56 blows of a 4.5 kg rammer dropped 457 mm. The repeated tests showed clear, reliable differences between mixes."
      }
    ],
    findings: [
      "Soaked CBR rose from about 0.8% to 12.467% at 26% SKPGW",
      "CBR swell fell from about 7.3% to 0.241%",
      "Maximum dry density rose from 1.365 to 1.643 g/cm³, at about 40% optimum moisture",
      "UCS at 26% SKPGW: 717.6 kPa uncured, 828.7 kPa at 7 days, 927.4 kPa at 14 days",
      "Liquid limit fell to 74.152% and plastic limit to 21.373% at 26% SKPGW"
    ],
    standards: ["IS 2720 (Part 5):1985"],
    skills: ["Geotechnical testing", "Ground improvement", "CBR and UCS", "Atterberg limits", "Data analysis", "Team leadership"],
    photosHeading: "Test programme and results",
    photos: [
      { src: "assets/images/projects/glass-soil/test-programme.png", caption: "Illustration of the five test methods and their parameters (not a photograph)", drawing: true },
      { src: "assets/images/projects/glass-soil/results-cbr-swell.png", caption: "Soaked CBR and CBR swell against stabiliser content", drawing: true },
      { src: "assets/images/projects/glass-soil/results-ucs.png", caption: "UCS against stabiliser content and curing time", drawing: true },
      { src: "assets/images/projects/glass-soil/results-compaction.png", caption: "Compaction curves and maximum dry density", drawing: true },
      { src: "assets/images/projects/glass-soil/results-atterberg.png", caption: "Atterberg limits against stabiliser content", drawing: true },
      { src: "assets/images/projects/glass-soil/results-grain-size.png", caption: "Particle size distribution of the natural soil", drawing: true }
    ]
  }
,
  {
    id: "trulku-residence",
    number: "08",
    title: "Trulku's Residence",
    short: "Two-storey RCC-framed residence with traditional Bhutanese cornice work and a steel-truss roof.",
    category: "building",
    categoryLabel: "Residential building",
    location: "Bhutan",
    type: "Residential building",
    value: null,
    scale: "Ground + first floor · roof level +6.9 m",
    role: null,
    employer: null,
    period: null,
    drawing: "assets/images/drawings/jsw-law.svg",
    cover: "assets/images/projects/trulku-residence/rcc-frame-cornice.jpg",
    featured: false,
    summary:
      "A two-storey residence built with an RCC frame, concrete block masonry and traditional Bhutanese cornice detailing, finished with a steel-truss roof. The photographs follow the building from the frame and first-floor columns through to roof truss erection.",
    scope: [
      "RCC frame: columns, beams and first-floor slab",
      "Concrete block masonry walls",
      "Traditional Bhutanese cornice and dentil band detailing",
      "Steel roof trusses and metal roof sheeting",
      "Front elevation C: ground floor level +0.60 m, first floor +3.75 m, roof +6.9 m"
    ],
    responsibilities: [],
    challenges: [],
    skills: ["RCC construction", "Masonry", "Traditional Bhutanese detailing", "Roof truss erection"],
    photos: [
      { src: "assets/images/projects/trulku-residence/rcc-frame-cornice.jpg", caption: "RCC frame and cornice band with ground-floor block masonry" },
      { src: "assets/images/projects/trulku-residence/first-floor-columns.jpg", caption: "First-floor columns and starter bars above the cornice" },
      { src: "assets/images/projects/trulku-residence/roof-trusses.jpg", caption: "Steel roof trusses and roof sheeting under way" },
      { src: "assets/images/projects/trulku-residence/front-elevation.png", caption: "Front elevation C, grids A–D", drawing: true }
    ]
  },
  {
    id: "traditional-duplex",
    number: "09",
    title: "Traditional B+G+1 Duplex Design",
    short: "Architectural drawing set for a traditional Bhutanese duplex with a basement car park, in Paro.",
    category: "design",
    categoryLabel: "Design · Bhutan",
    location: "Wangchang Gewog, Paro, Bhutan",
    type: "Residential architectural design",
    value: null,
    scale: "Basement + ground + first floor with attic · ridge +11.235 m",
    role: "Designer",
    employer: null,
    period: null,
    software: "AutoCAD",
    drawing: "assets/images/drawings/jsw-law.svg",
    cover: "assets/images/projects/traditional-duplex/cover-south-elevation.png",
    featured: false,
    summary:
      "A twelve-sheet architectural drawing set for a proposed basement + ground + first floor duplex in the traditional Bhutanese style. It covers a basement car park, the floor plans, roof plans, two building sections and all four elevations, with traditional rabsey windows, cornice bands and a two-tier pitched roof.",
    scope: [
      "Basement car park, finished floor level −2.39 m",
      "Ground and first floor plans: outdoor seating, dining, family room, kitchen, drawing room and guest room",
      "Five-bay, three-grid layout with an internal stair",
      "Attic floor slab at +6.75 m and two-tier roof, ridges at +10.09 m and +11.235 m",
      "Sections A–A′ and B–B′ with floor build-ups",
      "North, south, east and west elevations with traditional Bhutanese detailing"
    ],
    responsibilities: [
      "Designed the building and prepared the twelve-sheet drawing set in AutoCAD"
    ],
    challenges: [],
    skills: ["AutoCAD", "Architectural drafting", "Traditional Bhutanese architecture", "Plans, sections and elevations"],
    photos: [
      { src: "assets/images/projects/traditional-duplex/basement-floor-plan.png", caption: "Basement floor plan · car park", sheet: true },
      { src: "assets/images/projects/traditional-duplex/ground-floor-plan.png", caption: "Ground floor plan", sheet: true },
      { src: "assets/images/projects/traditional-duplex/first-floor-plan.png", caption: "First floor plan", sheet: true },
      { src: "assets/images/projects/traditional-duplex/roof-floor-plan.png", caption: "Roof floor plan", sheet: true },
      { src: "assets/images/projects/traditional-duplex/roof-plan-1.png", caption: "Roof floor plan 1", sheet: true },
      { src: "assets/images/projects/traditional-duplex/roof-plan-2.png", caption: "Roof floor plan 2", sheet: true },
      { src: "assets/images/projects/traditional-duplex/section-aa.png", caption: "Section A–A′", sheet: true },
      { src: "assets/images/projects/traditional-duplex/section-bb.png", caption: "Section B–B′ through the basement car park", sheet: true },
      { src: "assets/images/projects/traditional-duplex/south-elevation.png", caption: "South elevation", sheet: true },
      { src: "assets/images/projects/traditional-duplex/north-elevation.png", caption: "North elevation", sheet: true },
      { src: "assets/images/projects/traditional-duplex/east-elevation.png", caption: "East elevation", sheet: true },
      { src: "assets/images/projects/traditional-duplex/west-elevation.png", caption: "West elevation", sheet: true }
    ]
  }
];

window.PROJECT_FILTERS = [
  { id: "all", label: "All projects" },
  { id: "building", label: "Building" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "design", label: "Design" },
  { id: "academic", label: "Academic" }
];
