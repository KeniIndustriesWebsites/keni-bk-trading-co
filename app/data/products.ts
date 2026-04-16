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
  {
    id: "M-101",
    name: "Buhler Carat Two-Platen Machine",
    type: "Ultra-large HPDC Machines",
    summary:
      "Two-platen die casting system built for large structural castings and megacasting workflows.",
    capacity: "10,500 to 92,000 kN locking force",
    idealFor: "EV structural castings, battery enclosures, and large chassis components",
    image: "https://dam.buhlergroup.com/rendition/6001b1f58d6e411f8562ef47d88d7392/-FPNG-TwebProduct_1x1-S800x800",
  },
  {
    id: "M-102",
    name: "Buhler Evolution Cold Chamber Machine",
    type: "High-Performance HPDC Machines",
    summary:
      "Cold chamber platform focused on repeatable shot control and high productivity in aluminum and magnesium casting.",
    capacity: "2,600 to 9,000 kN locking force",
    idealFor: "Automotive powertrain and e-mobility cast parts",
    image: "https://dam.buhlergroup.com/rendition/752abf50d3fc4511bc2ce0999dbe27c6/-FPNG-TwebProduct_1x1-S800x800",
  },
  {
    id: "M-104",
    name: "YIZUMI LEAP Ultra-large 6000-9000T",
    type: "Mega-Casting Platforms",
    summary:
      "Ultra-large die casting platform for integrated large-part manufacturing and EV megacasting projects.",
    capacity: "6,000 to 9,000 ton locking force",
    idealFor: "Single-piece giga or mega castings and EV body structure programs",
    image: "https://www.yizumi.com/uploads/2023-06-05/d58e81d3-4969-46b7-801e-b4f2736113071685956662265.png",
  },
  {
    id: "M-105",
    name: "Shibaura DC-CS Series",
    type: "Ultra-large HPDC Machines",
    summary:
      "Large-sized cold chamber lineup engineered for high-rigidity die locking and automotive-scale castings.",
    capacity: "9,800 to 34,300 kN (1000 to 3500 ton)",
    idealFor: "Large automotive components and high-rigidity production programs",
    image: "https://www.shibaura-machine.co.jp/images/smjp/jp/product/diecast/lineup/c-063-01.jpg",
  },
  {
    id: "M-106",
    name: "Shibaura DC1300R-E (DC-R Large Series)",
    type: "Large Electric Clamping Machines",
    summary:
      "Large die casting machine with electric mold clamping for faster cycle response and stable clamping control.",
    capacity: "13,000 kN class",
    idealFor: "High-cycle lines requiring precise mold clamping and consistent shot execution",
    image: "https://www.shibaura-machine.co.jp/images/smjp/jp/news/press/2021/031A2023_700_R1.png",
  },
  {
    id: "M-107",
    name: "Shibaura DC800J-MS (DC-J Series)",
    type: "High-Speed HPDC Machines",
    summary:
      "High-speed cold chamber machine series balancing repeatability, speed, and production convenience.",
    capacity: "8,000 kN (816 ton) class",
    idealFor: "High-cycle production with controlled injection speed profiles",
    image: "https://www.shibaura-machine.co.jp/images/smjp/jp/product/diecast/lineup/c-062-01.jpg",
  },
  {
    id: "M-108",
    name: "FRECH K-Series Cold Chamber Machines",
    type: "High-Performance HPDC Machines",
    summary:
      "Cold chamber portfolio designed for robust operation, modular maintenance access, and long-term production reliability.",
    capacity: "3,800 to 48,000 kN clamping force range",
    idealFor: "Aluminum and magnesium die casting lines needing scalable machine platforms",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTw-PDUzufcxW_d3iHGMLwAmTbLXrjiiPic1A&s",
  },
  {
    id: "M-115",
    name: "FRECH GDK High-Performance Series",
    type: "Hot Chamber Die Casting Machines",
    summary:
      "Hot chamber range for high-speed zinc and magnesium casting with robust shot repeatability.",
    capacity: "Broad hot chamber machine classes",
    idealFor: "Zinc precision components and fast-cycle casting operations",
    image: "https://cdn.prod.website-files.com/5eb85926f92b5849791ab31e/65dcce2ac65e2d213cbbae3c_FRECH%20Hot%20Chamber%20Machine.webp",
  },
];
