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
    image:
      "https://dam.buhlergroup.com/rendition/6001b1f58d6e411f8562ef47d88d7392/-FJPG-TwebHeader_1x1-S1024x1024",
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
    image:
      "https://dam.buhlergroup.com/rendition/752abf50d3fc4511bc2ce0999dbe27c6/-FJPG-TwebHeader_1x1-S1024x1024",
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
    image:
      "https://www.yizumi.com/uploads/2025-04-29/34f04912-77ca-4176-9108-9878fa14e9921745906913571.png",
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
    image:
      "https://www.yizumi.com/uploads/2023-06-05/d58e81d3-4969-46b7-801e-b4f2736113071685956662265.png",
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
    image:
      "https://www.shibaura-machine.co.jp/images/smjp/jp/product/diecast/lineup/c-063-01.jpg",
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
    image:
      "https://www.shibaura-machine.co.jp/images/smjp/jp/news/press/2021/031A2014-800.png",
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
    image:
      "https://www.shibaura-machine.co.jp/images/smjp/jp/product/diecast/lineup/c-062-03.jpg",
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
    image:
      "https://www.frech.com/files/Bilder/Maschinen/Kaltkammer/25086_FRE_Auswahlkachel_Kaltkammer.webp",
    sourceUrl:
      "https://www.frech.com/en/cold-chamber.html",
    sourceLabel: "FRECH cold chamber page",
  },
];
