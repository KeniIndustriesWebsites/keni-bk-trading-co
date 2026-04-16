export type ProductItem = {
  id: string;
  name: string;
  type: string;
  summary: string;
  capacity: string;
  idealFor: string;
  image: string;
  sourceUrl: string;
  sourceLabel: string;
};

export const products: ProductItem[] = [
  {
    id: "M-101",
    name: "Buhler Carat Two-Platen Machine",
    type: "Ultra-large HPDC Machines",
    summary:
      "Two-platen die casting system built for large structural castings and megacasting workflows.",
    capacity: "10,500 to 92,000 kN locking force",
    idealFor: "EV structural castings, battery enclosures, and large chassis components",
    image: "",
    sourceUrl:
      "https://www.buhlergroup.com/content/buhlergroup/global/en/products/carat_die-castingmachine.html",
    sourceLabel: "Buhler Carat product page",
  },
  {
    id: "M-102",
    name: "Buhler Evolution Cold Chamber Machine",
    type: "High-Performance HPDC Machines",
    summary:
      "Cold chamber platform focused on repeatable shot control and high productivity in aluminum and magnesium casting.",
    capacity: "2,600 to 9,000 kN locking force",
    idealFor: "Automotive powertrain and e-mobility cast parts",
    image: "",
    sourceUrl:
      "https://www.buhlergroup.com/content/buhlergroup/global/en/products/evolution_die-castingmachineevolution.html",
    sourceLabel: "Buhler Evolution product page",
  },
  {
    id: "M-103",
    name: "YIZUMI HII-S 1000-9000T",
    type: "Ultra-large HPDC Machines",
    summary:
      "High-end cold chamber machine series designed for large tonnage aluminum die casting with stable cycle behavior.",
    capacity: "1,000 to 9,000 ton locking force",
    idealFor: "Large structural castings and high-output automotive lines",
    image: "",
    sourceUrl:
      "https://www.yizumi.com/en/dcs/hii-s-series-high-end-cold-chamber-die-casting-machine-1000-9000t",
    sourceLabel: "YIZUMI HII-S product page",
  },
  {
    id: "M-104",
    name: "YIZUMI LEAP Ultra-large 6000-9000T",
    type: "Mega-Casting Platforms",
    summary:
      "Ultra-large die casting platform for integrated large-part manufacturing and EV megacasting projects.",
    capacity: "6,000 to 9,000 ton locking force",
    idealFor: "Single-piece giga or mega castings and EV body structure programs",
    image: "",
    sourceUrl:
      "https://www.yizumi.com/en/dcs/leap-series-ultra-large-die-casting-machine",
    sourceLabel: "YIZUMI LEAP ultra-large page",
  },
  {
    id: "M-105",
    name: "Shibaura DC-CS Series",
    type: "Ultra-large HPDC Machines",
    summary:
      "Large-sized cold chamber lineup engineered for high-rigidity die locking and automotive-scale castings.",
    capacity: "9,800 to 34,300 kN (1000 to 3500 ton)",
    idealFor: "Large automotive components and high-rigidity production programs",
    image: "",
    sourceUrl:
      "https://www.shibaura-machine.co.jp/en/product/diecast/lineup/dccs.html",
    sourceLabel: "Shibaura DC-CS series page",
  },
  {
    id: "M-106",
    name: "Shibaura DC1300R-E (DC-R Large Series)",
    type: "Large Electric Clamping Machines",
    summary:
      "Large die casting machine with electric mold clamping for faster cycle response and stable clamping control.",
    capacity: "13,000 kN class",
    idealFor: "High-cycle lines requiring precise mold clamping and consistent shot execution",
    image: "",
    sourceUrl:
      "https://www.shibaura-machine.co.jp/en/product/diecast/lineup/dcre_large.html",
    sourceLabel: "Shibaura DC-R large series page",
  },
  {
    id: "M-107",
    name: "Shibaura DC800J-MS (DC-J Series)",
    type: "High-Speed HPDC Machines",
    summary:
      "High-speed cold chamber machine series balancing repeatability, speed, and production convenience.",
    capacity: "8,000 kN (816 ton) class",
    idealFor: "High-cycle production with controlled injection speed profiles",
    image: "",
    sourceUrl:
      "https://www.shibaura-machine.co.jp/en/product/diecast/lineup/dcj.html",
    sourceLabel: "Shibaura DC-J series page",
  },
  {
    id: "M-108",
    name: "FRECH K-Series Cold Chamber Machines",
    type: "High-Performance HPDC Machines",
    summary:
      "Cold chamber portfolio designed for robust operation, modular maintenance access, and long-term production reliability.",
    capacity: "3,800 to 48,000 kN clamping force range",
    idealFor: "Aluminum and magnesium die casting lines needing scalable machine platforms",
    image: "",
    sourceUrl:
      "https://www.frech.com/en/cold-chamber.html",
    sourceLabel: "FRECH cold chamber page",
  },
  {
    id: "M-109",
    name: "Buhler Fusion Die-Casting Cell",
    type: "Integrated Mega-Casting Cells",
    summary:
      "Integrated die-casting concept combining machine, process control, and peripheral architecture for high-output structural casting.",
    capacity: "Carat platform up to ultra-large tonnage",
    idealFor: "EV body architecture, integrated casting cells, and megacasting transitions",
    image: "",
    sourceUrl:
      "https://www.buhlergroup.com/content/buhlergroup/global/en/products/fusion.html",
    sourceLabel: "Buhler Fusion page",
  },
  {
    id: "M-110",
    name: "YIZUMI NEXT2 Dual-Platen Series",
    type: "Large Dual-Platen HPDC Machines",
    summary:
      "Dual-platen die casting series engineered for stable tie-bar spacing and mold area optimization at high tonnage.",
    capacity: "280 to 9200 ton class coverage",
    idealFor: "Structural aluminum castings, large mold installations, and automotive lines",
    image: "",
    sourceUrl:
      "https://www.yizumi.com/en/dcs/next2-series-high-end-cold-chamber-die-casting-machine",
    sourceLabel: "YIZUMI NEXT2 series page",
  },
  {
    id: "M-111",
    name: "LK IMPRESS-III DC Series",
    type: "Cold Chamber HPDC Machines",
    summary:
      "Cold chamber die-casting lineup focused on process repeatability with broad clamping-force options.",
    capacity: "160 to 6000+ ton configurations",
    idealFor: "Automotive, telecom, and industrial die-casting production",
    image: "",
    sourceUrl: "https://www.lk.world/en/products/die-casting-machine",
    sourceLabel: "LK die-casting machines page",
  },
  {
    id: "M-112",
    name: "IDRA OL Series",
    type: "High-Tonnage Die Casting Machines",
    summary:
      "High-tonnage OL platform widely used in structural die-casting programs with large mold envelopes.",
    capacity: "Large-tonnage classes including megacasting range",
    idealFor: "Automotive structural castings and integrated large-part production",
    image: "",
    sourceUrl: "https://www.idragroup.com/en/die-casting-machines/",
    sourceLabel: "IDRA die-casting machines page",
  },
  {
    id: "M-113",
    name: "UBE Horizontal Cold Chamber Machines",
    type: "Cold Chamber HPDC Machines",
    summary:
      "Horizontal cold chamber systems emphasizing clamping rigidity and long-run thermal stability.",
    capacity: "Mid to high tonnage options",
    idealFor: "Aluminum die-casting lines with strict repeatability targets",
    image: "",
    sourceUrl: "https://www.ube.com/machinery/die-casting-machine",
    sourceLabel: "UBE die-casting machine page",
  },
  {
    id: "M-114",
    name: "Toshiba Machine DC-JSX Series",
    type: "High-Speed Production Machines",
    summary:
      "Production-oriented die-casting platform designed for cycle-time performance and process stability.",
    capacity: "Medium to large clamping force classes",
    idealFor: "High-volume component lines and mixed-part production programs",
    image: "",
    sourceUrl:
      "https://www.shibaura-machine.co.jp/en/product/diecast/",
    sourceLabel: "Shibaura machine die-cast lineup",
  },
  {
    id: "M-115",
    name: "FRECH GDK High-Performance Series",
    type: "Hot Chamber Die Casting Machines",
    summary:
      "Hot chamber range for high-speed zinc and magnesium casting with robust shot repeatability.",
    capacity: "Broad hot chamber machine classes",
    idealFor: "Zinc precision components and fast-cycle casting operations",
    image: "",
    sourceUrl:
      "https://www.frech.com/en/hot-chamber.html",
    sourceLabel: "FRECH hot chamber page",
  },
  {
    id: "M-116",
    name: "YIZUMI A5 Standard Cold Chamber Series",
    type: "General-Purpose HPDC Machines",
    summary:
      "Standard cold chamber platform balancing cost control with process performance for industrial casting programs.",
    capacity: "200 to 1650 ton class",
    idealFor: "General engineering castings, automotive ancillaries, and contract die-casting",
    image: "",
    sourceUrl:
      "https://www.yizumi.com/en/dcs/a5-series-standard-cold-chamber-die-casting-machine",
    sourceLabel: "YIZUMI A5 series page",
  },
];
