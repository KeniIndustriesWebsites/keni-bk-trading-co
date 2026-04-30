export type ProductItem = {
  id: string;
  name: string;
  type: string;
  summary: string;
  capacity: string;
  idealFor: string;
  image: string;
};

export const products: ProductItem[] = [
  // ─────────────────────────────────────────────────────────────────
  // 1. Cold Chamber Die Casting Machine
  // ─────────────────────────────────────────────────────────────────
  {
    id: "CC-01",
    name: "MT Series — High Precision & Heavy-Duty",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "Full tonnage MT series with 40–80% servo energy saving, German Parker proportional valves, and Siemens PLC. Engineered for 3C, automotive structural parts, and new-energy castings.",
    capacity: "160T–3500T full tonnage coverage",
    idealFor: "3C, automotive structural parts, new energy aluminium castings",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT2500-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "CC-02",
    name: "MT160–258T Small Die Casting Machine",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "Compact MT cold chamber machines for 3C components, thin-wall hardware, and small electrical parts with high precision and stable cycle times.",
    capacity: "160T / 200T / 230T / 258T — Max injection weight 0.7–3.2 kg",
    idealFor: "3C components, thin-wall hardware, small electrical parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT258-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "CC-03",
    name: "MT300–550T Medium Die Casting Machine",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "Mid-tonnage MT machines balancing performance with mass-production readiness — ideal for auto parts, home appliance casings, and medium mechanical components.",
    capacity: "300T / 350T / 400T / 450T / 550T — Max injection weight 3.0–9.6 kg",
    idealFor: "Auto parts, home appliance casings, medium mechanical components",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT350-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "CC-04",
    name: "MT700–3500T Large Die Casting Machine",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "Ultra-high rigidity MT large-tonnage line for automotive structural parts, new-energy housings, and large mechanical components with long-term stable production.",
    capacity: "700T–3500T — Max injection weight 9.1–60 kg",
    idealFor: "Automotive structural parts, new energy housings, large mechanical components",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT2500-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "CC-05",
    name: "DC Series — High Efficiency & Cost-Effective",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "DC cold chamber range with high-response hydraulic system and optional servo energy saving. 15–60 day delivery for general industrial and auto standard castings.",
    capacity: "180T–3000T full tonnage coverage",
    idealFor: "General industrial & auto standard castings",
    image: "https://yomatos.com/wp-content/uploads/2025/07/DC350.png",
  },
  {
    id: "CC-06",
    name: "DC180–550T Medium General Casting",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "Cost-effective DC mid-tonnage machines for stable production of 3C housings, auto small parts, and home appliance components.",
    capacity: "180T / 250T / 300T / 350T / 450T / 550T — Max injection weight 0.9–7 kg",
    idealFor: "3C housings, auto small parts, home appliance components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DC550-e1753770279933.jpg",
  },
  {
    id: "CC-07",
    name: "DC700–1650T Large Industrial Casting",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "DC large-tonnage machines with high ejection force and long stroke for complex demolding — auto chassis parts, agricultural machinery, and industrial equipment casings.",
    capacity: "700T / 900T / 1000T / 1300T / 1650T — Max injection weight 4.3–32 kg",
    idealFor: "Auto chassis parts, agricultural machinery, industrial equipment casings",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DC1000-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "CC-08",
    name: "DC2000–3000T Extra Large Heavy Casting",
    type: "Cold Chamber Die Casting Machine",
    summary:
      "Extra-large DC machines with compact design that saves workshop space and installation cost. Built for new-energy vehicle components and heavy industry structures.",
    capacity: "2000T / 2500T / 3000T — Max injection weight 32–60 kg",
    idealFor: "New energy vehicle components, heavy industry large structures",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DC2000-cold-chamber-die-casting-machine-340x340-1.png",
  },

  // ─────────────────────────────────────────────────────────────────
  // 2. Hot Chamber Die Casting Machine
  // ─────────────────────────────────────────────────────────────────
  {
    id: "HC-01",
    name: "DM25 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "Compact 25-ton hot chamber machine for small zinc alloy parts with fast injection speed and easy operation.",
    capacity: "250 kN clamping force",
    idealFor: "Toy components, small hardware, micro precision zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM25t-hot-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "HC-02",
    name: "DM28 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "28-ton hot chamber machine for small to medium-sized zinc parts. High precision with low scrap rate.",
    capacity: "280 kN clamping force",
    idealFor: "Zippers, small electronic components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM25-68.jpg",
  },
  {
    id: "HC-03",
    name: "DM30 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "Compact 30-ton machine ideal for mass production of small zinc alloy parts. Space-saving footprint.",
    capacity: "300 kN clamping force",
    idealFor: "Mass production of small zinc alloy parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM30t-hot-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "HC-04",
    name: "DM38 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "38-ton hot chamber machine for medium-small parts. Stable performance and high efficiency.",
    capacity: "400 kN clamping force",
    idealFor: "3C connectors, hardware accessories",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM38t-hot-chamber-die-casting-machine-340X340-1.png",
  },
  {
    id: "HC-05",
    name: "DM50 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "50-ton machine with strong adaptability and customizable mold size — ideal for 3C electronics and small auto parts.",
    capacity: "500 kN clamping force",
    idealFor: "3C electronics, small auto parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM50t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "HC-06",
    name: "DM68 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "68-ton hot chamber machine for medium-sized zinc parts such as kitchen hardware and decorative components.",
    capacity: "680 kN clamping force",
    idealFor: "Kitchen hardware, decorative parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM68t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "HC-07",
    name: "DM90 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "Fast Pot Type entry-level machine of the Fast Pot series for medium-sized zinc castings.",
    capacity: "900 kN clamping force",
    idealFor: "Automotive sensors, large hardware",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM90t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "HC-08",
    name: "DM138 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "138-ton hot chamber machine with strong clamping force and large shot volume for medium-to-large zinc parts.",
    capacity: "1300 kN clamping force",
    idealFor: "Medium to large zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM138t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "HC-09",
    name: "DM168 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "168-ton hot chamber machine ideal for high-precision medium-large zinc castings.",
    capacity: "1680 kN clamping force",
    idealFor: "Automotive components, industrial parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM168-e1753780100265.jpg",
  },
  {
    id: "HC-10",
    name: "DM200 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "200-ton heavy-duty hot chamber machine with stable operation and long service life for medium-large parts.",
    capacity: "2000 kN clamping force",
    idealFor: "Heavy duty medium-large zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM200-e1753780147824.jpg",
  },
  {
    id: "HC-11",
    name: "DM280 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "280-ton machine designed for large zinc alloy castings and industrial structural parts with strong load-bearing capacity.",
    capacity: "2800 kN clamping force",
    idealFor: "Industrial structural zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM280t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "HC-12",
    name: "DM400 Ton",
    type: "Hot Chamber Die Casting Machine",
    summary:
      "400-ton large-scale heavy-duty hot chamber machine for high-productivity zinc and lead castings.",
    capacity: "4000 kN clamping force",
    idealFor: "Large-scale heavy-duty zinc / lead castings",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM400t-hot-chamber-die-casting-machine-340X340.png",
  },

  // ─────────────────────────────────────────────────────────────────
  // 3. Aluminum Die Casting Machine
  // ─────────────────────────────────────────────────────────────────
  {
    id: "AL-01",
    name: "Aluminum 0–2 kg | 160T–400T",
    type: "Aluminum Die Casting Machine",
    summary:
      "Compact high-precision die casting machines for small lightweight aluminium parts — small electronics, connectors, and thin-wall mini components.",
    capacity: "160T–400T (1,600–4,000 kN)",
    idealFor: "Small electronics, connectors, precision mini components, thin-wall small castings",
    image: "https://yomatos.com/wp-content/uploads/2025/08/MT300-11.jpg",
  },
  {
    id: "AL-02",
    name: "Aluminum 2–5 kg | 400T–800T",
    type: "Aluminum Die Casting Machine",
    summary:
      "Balanced-performance aluminium die casting machines for medium-small production of motor housings, pump bodies, and LED housings.",
    capacity: "400T–800T (4,000–8,000 kN)",
    idealFor: "Motor housings, pump bodies, LED housings, small automotive components",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT550-die-casting-machine-340X340.jpg",
  },
  {
    id: "AL-03",
    name: "Aluminum 5–15 kg | 800T–1600T",
    type: "Aluminum Die Casting Machine",
    summary:
      "Stable, high-rigidity machines for medium-size aluminium die casting parts — home appliance parts, gearboxes, and structural brackets.",
    capacity: "800T–1600T (8,000–16,000 kN)",
    idealFor: "Home appliance parts, gearboxes, brackets, medium structural components",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT1300-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "AL-04",
    name: "Aluminum 15 kg+ | 1600T–3500T",
    type: "Aluminum Die Casting Machine",
    summary:
      "Heavy-duty large-tonnage machines for big, high-strength structural die castings and integrated aluminium parts.",
    capacity: "1600T–3500T (16,000–35,000 kN)",
    idealFor: "Automotive structural parts, large housings, integrated die casting parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/MT3000-e1753696817719.jpg",
  },
  {
    id: "AL-05",
    name: "Aluminum — Automotive Parts | 800T–3500T",
    type: "Aluminum Die Casting Machine",
    summary:
      "High-rigidity machines designed for automotive aluminium components — chassis parts, gearbox housings, battery casings.",
    capacity: "800T–3500T",
    idealFor: "Chassis parts, gearbox housings, battery casings, structural die castings",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT2500-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "AL-06",
    name: "Aluminum — New Energy Vehicle | 1250T–3500T",
    type: "Aluminum Die Casting Machine",
    summary:
      "Large-tonnage machines for NEV battery and structural components with stable performance over long cycles.",
    capacity: "1250T–3500T",
    idealFor: "Battery boxes, motor housings, underbody parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT1600-cold-chamber-die-csating-machine-340x340-1.jpg",
  },
  {
    id: "AL-07",
    name: "Aluminum — LED Housing | 160T–500T",
    type: "Aluminum Die Casting Machine",
    summary:
      "Precision machines for smooth, high-quality LED lighting housing production — streetlight housings, lamp parts, heat sinks.",
    capacity: "160T–500T",
    idealFor: "Streetlight housings, lamp parts, heat sinks, lighting fixtures",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT400-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "AL-08",
    name: "Aluminum — Electronics | 160T–400T",
    type: "Aluminum Die Casting Machine",
    summary:
      "High-speed precision machines for small and thin-wall electronic die casting parts.",
    capacity: "160T–400T",
    idealFor: "3C housings, connectors, mobile parts, electronic heat sinks",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DC180-cold-chamber-die-casting-machine-340x340-1.png",
  },
  {
    id: "AL-09",
    name: "Aluminum — Thin Wall (High-Speed Injection)",
    type: "Aluminum Die Casting Machine",
    summary:
      "Equipped with high-speed injection for stable filling of thin-wall aluminium castings.",
    capacity: "Process-tuned across MT and DC tonnages",
    idealFor: "Thin-wall electronics housings, lightweight parts, high-precision thin components",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DC1000-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "AL-10",
    name: "Aluminum — Structural Parts (High Clamping Force)",
    type: "Aluminum Die Casting Machine",
    summary:
      "Strong clamping force ensures precision and stability for large structural die castings.",
    capacity: "High-clamping configurations across tonnage range",
    idealFor: "Automotive structural parts, load-bearing components, integrated castings",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT950-cold-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "AL-11",
    name: "Aluminum — Automatic Production (Full Automation)",
    type: "Aluminum Die Casting Machine",
    summary:
      "Compatible with robots, spraying and extracting automation systems for unmanned production lines.",
    capacity: "Configurable across full MT/DC range",
    idealFor: "Unmanned production lines, smart factories",
    image: "https://yomatos.com/wp-content/uploads/2025/07/die-casting-machine-MT3501.jpg",
  },
  {
    id: "AL-12",
    name: "Aluminum — Large Casting (Large Tonnage)",
    type: "Aluminum Die Casting Machine",
    summary:
      "Heavy-duty design for oversized aluminium die casting parts — integrated auto parts and large housings.",
    capacity: "Upper tonnage MT and DC variants",
    idealFor: "Integrated auto parts, large housings",
    image: "https://yomatos.com/wp-content/uploads/2026/04/MT2500-cold-chamber-die-casting-machine-340x340-1.jpg",
  },

  // ─────────────────────────────────────────────────────────────────
  // 4. Zinc Die Casting Machine
  // ─────────────────────────────────────────────────────────────────
  {
    id: "ZN-01",
    name: "DM25T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "Compact 25-ton zinc machine for micro and ultra-small precision components. Low energy consumption and stable operation.",
    capacity: "25 ton (250 kN clamping)",
    idealFor: "Micro and ultra small precision zinc alloy components",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM25t-hot-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "ZN-02",
    name: "DM30T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "30-ton zinc die casting machine — high efficiency, easy operation, small footprint.",
    capacity: "30 ton (300 kN clamping)",
    idealFor: "Small precision hardware, electronic parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM30t-hot-chamber-die-casting-machine-340x340-1.jpg",
  },
  {
    id: "ZN-03",
    name: "DM38T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "38-ton zinc machine for small to medium precision parts. Stable performance, fast cycle times, high repeatability.",
    capacity: "38 ton (400 kN clamping)",
    idealFor: "Small to medium precision zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM38t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "ZN-04",
    name: "DM50T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "50-ton zinc machine for medium-sized components and mass production. Reliable hydraulic system with low failure rate.",
    capacity: "50 ton (500 kN clamping)",
    idealFor: "Medium-sized zinc alloy components, mass production",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM50TC-1-e1753779978542.jpg",
  },
  {
    id: "ZN-05",
    name: "DM68T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "68-ton zinc machine balancing performance, productivity, and cost-effectiveness for medium precision castings.",
    capacity: "68 ton (680 kN clamping)",
    idealFor: "Medium precision zinc castings with moderate complexity",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM68t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "ZN-06",
    name: "DM90T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "90-ton zinc machine ideal for small precision zinc alloy parts. High efficiency and stable performance.",
    capacity: "90 ton (900 kN clamping)",
    idealFor: "Small precision zinc alloy parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM90-1-e1753780028382.jpg",
  },
  {
    id: "ZN-07",
    name: "DM130T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "130-ton zinc machine with strong clamping system, high rigidity, and smooth injection for medium and large castings.",
    capacity: "130 ton (1300 kN clamping)",
    idealFor: "Medium and large zinc alloy castings",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM138t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "ZN-08",
    name: "DM168T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "168-ton zinc machine with heavy-duty structure, high output, and stable quality — for larger zinc components and mass production.",
    capacity: "168 ton (1680 kN clamping)",
    idealFor: "Larger zinc alloy components, mass production",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM168-e1753780100265.jpg",
  },
  {
    id: "ZN-09",
    name: "DM230T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "230-ton zinc machine designed for large and complex parts. High power, strong stability, and automation-line compatible.",
    capacity: "230 ton (2380 kN clamping)",
    idealFor: "Large and complex zinc die casting parts; automated lines",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM200t-hot-chamber-die-casting-machine-340X340.png",
  },
  {
    id: "ZN-10",
    name: "DM300T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "300-ton zinc machine for large-scale structural zinc components. High rigidity, long service life.",
    capacity: "300 ton (3000 kN clamping)",
    idealFor: "Large-scale zinc alloy structural components, industrial mass production",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM280-e1753780183901.jpg",
  },
  {
    id: "ZN-11",
    name: "DM400T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "Extra-large 400-ton zinc machine — super-strong clamping force, high stability, fully automated compatible.",
    capacity: "400 ton (4000 kN clamping)",
    idealFor: "Heavy-duty industrial zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM400t-hot-chamber-die-casting-machine-340X340-1.png",
  },
  {
    id: "ZN-12",
    name: "DM600T Zinc Die Casting Machine",
    type: "Zinc Die Casting Machine",
    summary:
      "Super-large 600-ton zinc machine for heavy-duty industrial structural parts and large-scale automated production lines.",
    capacity: "600 ton clamping",
    idealFor: "Heavy-duty industrial structural zinc parts; large-scale automated lines",
    image: "https://yomatos.com/wp-content/uploads/2026/04/DM600t-hot-chamber-die-casting-machine-340X340.png",
  },


  // ─────────────────────────────────────────────────────────────────
  // 6. Brass Die Casting Machine
  // ─────────────────────────────────────────────────────────────────
  {
    id: "BR-01",
    name: "MT258 Brass Die Casting Machine",
    type: "Brass Die Casting Machine",
    summary:
      "Standard cold chamber brass die casting machine with reinforced shot sleeve, plunger, and cooling system for high-temperature copper alloys.",
    capacity: "258 ton class",
    idealFor: "Valve bodies, plumbing fittings, sanitary brass components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/MT258-1.jpg",
  },
  {
    id: "BR-02",
    name: "MT700 Brass Die Casting Machine",
    type: "Brass Die Casting Machine",
    summary:
      "Mid-tonnage cold chamber brass machine engineered for stable performance under high-temperature conditions and consistent casting quality.",
    capacity: "700 ton class",
    idealFor: "Industrial brass and copper alloy components, gears, mechanical parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/MT700-1.jpg",
  },
  {
    id: "BR-03",
    name: "MT2000 Brass Die Casting Machine",
    type: "Brass Die Casting Machine",
    summary:
      "Large-tonnage brass die casting machine with optimized cooling system to extend mold life under aggressive copper alloy conditions.",
    capacity: "2000 ton class",
    idealFor: "Larger brass and copper alloy structural components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/MT2000-1.jpg",
  },
  {
    id: "BR-04",
    name: "MT3000 Brass Die Casting Machine",
    type: "Brass Die Casting Machine",
    summary:
      "Extra-large brass / copper alloy cold chamber machine for complex high-temperature castings with reinforced injection system.",
    capacity: "3000 ton class",
    idealFor: "Large complex copper alloy components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/MT3000-e1753696817719.jpg",
  },

  // ─────────────────────────────────────────────────────────────────
  // 7. Lead Die Casting Machine
  // ─────────────────────────────────────────────────────────────────
  {
    id: "PB-01",
    name: "DM30 Lead Die Casting Machine",
    type: "Lead Die Casting Machine",
    summary:
      "30-ton lead alloy hot chamber machine with precise injection control to reduce shrinkage and short shots.",
    capacity: "30 ton (300 kN clamping)",
    idealFor: "Battery terminals, electrical wiring terminals, small lead parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM30T.jpg",
  },
  {
    id: "PB-02",
    name: "DM38 Lead Die Casting Machine",
    type: "Lead Die Casting Machine",
    summary:
      "38-ton lead alloy machine with refined temperature control for the low-melting-point sensitivity of lead.",
    capacity: "38 ton (400 kN clamping)",
    idealFor: "Pipe connector structural components, lead electrical parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM38T.jpg",
  },
  {
    id: "PB-03",
    name: "DM50 Lead Die Casting Machine",
    type: "Lead Die Casting Machine",
    summary:
      "50-ton lead alloy machine, easily integrates with robotic handling, spraying, and online inspection systems.",
    capacity: "50 ton (500 kN clamping)",
    idealFor: "Battery accessories, lead lock components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM50TC.jpg",
  },
  {
    id: "PB-04",
    name: "DM68 Lead Die Casting Machine",
    type: "Lead Die Casting Machine",
    summary:
      "68-ton lead alloy hot chamber machine with stable thermal control for medium lead castings.",
    capacity: "68 ton (680 kN clamping)",
    idealFor: "Lighting counterweights, medium lead alloy parts",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM68T-e1753780003230.jpg",
  },
  {
    id: "PB-05",
    name: "DM90 Lead Die Casting Machine",
    type: "Lead Die Casting Machine",
    summary:
      "90-ton lead alloy machine for complex precision lead components and turnkey production lines.",
    capacity: "90 ton (900 kN clamping)",
    idealFor: "Automotive terminals, lead alloy connectors",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM90.jpg",
  },
  {
    id: "PB-06",
    name: "DM138 Lead Die Casting Machine",
    type: "Lead Die Casting Machine",
    summary:
      "138-ton lead alloy machine for medium-large precision lead castings with strong clamping system.",
    capacity: "138 ton (1300 kN clamping)",
    idealFor: "Larger lead alloy structural components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM138-e1753780070393.jpg",
  },
  {
    id: "PB-07",
    name: "DM400 Lead Die Casting Machine",
    type: "Lead Die Casting Machine",
    summary:
      "400-ton lead alloy heavy-duty machine for large lead castings, reliable for high-density and corrosion-resistant components.",
    capacity: "400 ton (4000 kN clamping)",
    idealFor: "Large lead alloy load-bearing components",
    image: "https://yomatos.com/wp-content/uploads/2025/03/DM400.jpg",
  },

  // ─────────────────────────────────────────────────────────────────
  // 8. Vertical Die Casting Machine
  // ─────────────────────────────────────────────────────────────────
  {
    id: "VR-01",
    name: "DM25T Zinc Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "Vertical hot chamber zinc die casting machine — vertical structure secures inserts via gravity for high-quality insert castings.",
    capacity: "Clamping 250 kN | Injection 30 kN | Stroke 135 mm",
    idealFor: "Insert castings, density-critical zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DM30T-vertical-die-casting-machine.jpg",
  },
  {
    id: "VR-02",
    name: "DM28T Zinc Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "Compact zinc vertical die casting machine ideal for small inserts and dynamic-balance-critical zinc alloy parts.",
    capacity: "Clamping 280 kN | Injection 30 kN | Stroke 165 mm",
    idealFor: "Small insert castings, balanced zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DM30T-vertical-die-casting-machine.jpg",
  },
  {
    id: "VR-03",
    name: "DM30T Zinc Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "30-ton zinc vertical machine — fast hot chamber configuration for insert die-casting and high-density products.",
    capacity: "Clamping 300 kN | Injection 50 kN | Stroke 190 mm",
    idealFor: "Insert die-casting, density-critical zinc components",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DM30T-vertical-die-casting-machine.jpg",
  },
  {
    id: "VR-04",
    name: "DM38T Zinc Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "38-ton zinc vertical hot chamber machine with smooth injection and easy gate removal.",
    capacity: "Clamping 380 kN | Injection 50 kN | Stroke 190 mm",
    idealFor: "Insert castings, complex small zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DM30T-vertical-die-casting-machine.jpg",
  },
  {
    id: "VR-05",
    name: "DM50T Zinc Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "50-ton zinc vertical machine balancing performance and footprint for mid-range insert castings.",
    capacity: "Clamping 500 kN | Injection 55 kN | Stroke 215 mm",
    idealFor: "Mid-range insert and balanced zinc components",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DM30T-vertical-die-casting-machine.jpg",
  },
  {
    id: "VR-06",
    name: "DM50TC Zinc Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "50-ton C-variant zinc vertical machine with the same footprint and tuned platen geometry for specialised insert work.",
    capacity: "Clamping 500 kN | Injection 55 kN | Stroke 215 mm",
    idealFor: "Specialised insert castings, zinc alloy parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DM30T-vertical-die-casting-machine.jpg",
  },
  {
    id: "VR-07",
    name: "DM68T Zinc Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "68-ton zinc vertical hot chamber machine with strong clamping for larger insert and decorative zinc components.",
    capacity: "Clamping 680 kN | Injection 60 kN | Stroke 215 mm",
    idealFor: "Larger insert castings, decorative zinc parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DM30T-vertical-die-casting-machine.jpg",
  },
  {
    id: "VR-08",
    name: "DL100T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "Vertical cold chamber aluminium machine, suitable for components requiring high airtightness or high electrical / thermal conductivity such as die-cast rotors and gears.",
    capacity: "Clamping 1000 kN | Injection 150 kN | Ejection 70 kN",
    idealFor: "Aluminium die-cast rotors, inserts, high-tooth-accuracy gears",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DL100T-Aluminum-vertical-die-casting-machine-side-view.jpg",
  },
  {
    id: "VR-09",
    name: "DL238T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "Mid-tonnage aluminium vertical cold chamber machine for sealed castings and conductivity-critical aluminium parts.",
    capacity: "Clamping 2380 kN | Injection 300 kN | Ejection 170 kN",
    idealFor: "Aluminium rotors, sealed structural inserts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/vertical-die-casting-machine11.jpg",
  },
  {
    id: "VR-10",
    name: "DL300T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "300-ton aluminium vertical machine for high-airtightness castings and high tooth-accuracy sprockets.",
    capacity: "Clamping 3000 kN | Injection 370 kN | Ejection 150 kN",
    idealFor: "Aluminium gears and sprockets, sealed castings",
    image: "https://yomatos.com/wp-content/uploads/2026/01/DL300T-vertical-die-casting-machine.png",
  },
  {
    id: "VR-11",
    name: "DL400T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "400-ton aluminium vertical cold chamber machine for medium-large insert castings and conductivity-critical parts.",
    capacity: "Clamping 4000 kN | Injection 480 kN | Ejection 285 kN",
    idealFor: "Medium-large aluminium inserts, conductive parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/vertical-die-casting-machine11.jpg",
  },
  {
    id: "VR-12",
    name: "DL550T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "550-ton aluminium vertical machine for larger sealed structural castings with high tooth accuracy.",
    capacity: "Clamping 5500 kN | Injection 510 kN | Ejection 315 kN",
    idealFor: "Larger sealed aluminium structural castings",
    image: "https://yomatos.com/wp-content/uploads/2026/01/vertical-die-casting-machine11.jpg",
  },
  {
    id: "VR-13",
    name: "DL700T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "700-ton aluminium vertical cold chamber machine for heavy-density castings with stable insert positioning.",
    capacity: "Clamping 7000 kN | Injection 610 kN | Ejection 315 kN",
    idealFor: "Heavy-density aluminium insert castings",
    image: "https://yomatos.com/wp-content/uploads/2026/01/vertical-die-casting-machine11.jpg",
  },
  {
    id: "VR-14",
    name: "DL900T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "900-ton aluminium vertical machine for large insert castings, motor rotors, and sealed structural parts.",
    capacity: "Clamping 9000 kN | Injection 665 kN | Ejection 320 kN",
    idealFor: "Large insert castings, motor rotors, sealed structural aluminium parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/vertical-die-casting-machine11.jpg",
  },
  {
    id: "VR-15",
    name: "DL1000T Aluminum Vertical Die Casting Machine",
    type: "Vertical Die Casting Machine",
    summary:
      "1000-ton aluminium vertical cold chamber machine — top of the DL series for the largest insert and high-conductivity aluminium castings.",
    capacity: "Clamping 10000 kN | Injection 805 kN | Ejection 500 kN",
    idealFor: "Largest insert aluminium castings, high-conductivity parts",
    image: "https://yomatos.com/wp-content/uploads/2026/01/vertical-die-casting-machine11.jpg",
  },
];
