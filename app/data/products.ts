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
    id: "P-101",
    name: "Cold Chamber Die Casting Machine",
    type: "Die Casting Machinery",
    summary:
      "High-pressure system for aluminum and magnesium components with stable shot control.",
    capacity: "250 to 900 ton locking force",
    idealFor: "Automotive housings, pump bodies, structural castings",
    image: "https://www.tbc-diecast.com/UserFiles/skind/S01.jpg",
  },
  {
    id: "P-102",
    name: "Hot Chamber Die Casting Machine",
    type: "Die Casting Machinery",
    summary:
      "Efficient chamber design suited for zinc-based alloys and high cycle-rate applications.",
    capacity: "80 to 220 ton locking force",
    idealFor: "Consumer hardware, fittings, precision small parts",
    image: "https://www.sksdiecasting.com/uploads/images/__Gallery/Hot-Chamber-Die-Casting/Hot%20Chamber%20Die%20Casting%20Machine.JPG",
  },
  {
    id: "P-103",
    name: "Gravity Die Casting Unit",
    type: "Die Casting Machinery",
    summary:
      "Controlled gravity-fed casting setup designed for repeatable quality and low turbulence fill.",
    capacity: "Single and twin station variants",
    idealFor: "Non-ferrous industrial components and medium batch production",
    image: "https://hydroteckengineering.com/assets/img/products/gdc/gdc2.webp",
  },
  {
    id: "P-201",
    name: "Hydraulic Forging Press",
    type: "Forging Machinery",
    summary:
      "Heavy-duty hydraulic press for close-die forging tasks with adjustable pressure profiles.",
    capacity: "400 to 2000 ton pressing force",
    idealFor: "Flanges, shafts, forged blanks, and industrial fittings",
    image: "https://images.squarespace-cdn.com/content/v1/56ca7747f850827f40a6a5fd/1485535354565-FCWVHZDEUO5CI7DYB241/image-asset.jpeg",
  },
  {
    id: "P-202",
    name: "Mechanical Power Press",
    type: "Forging Machinery",
    summary:
      "Robust frame and crank mechanism for high-speed repetitive forming applications.",
    capacity: "30 to 300 ton range",
    idealFor: "Trim, blanking, and repeat stroke forging operations",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7wvW4IyltkBZ3Ot4To6qDQ19SkVbOWpDiLQ&s",
  },
  {
    id: "P-301",
    name: "Induction Billet Heater",
    type: "Heating and Melting",
    summary:
      "Energy-efficient induction system for billet and slug pre-heating before forging or casting.",
    capacity: "20 to 450 kg/hr, alloy dependent",
    idealFor: "Forge shops and die casting pre-process lines",
    image: "https://www.electrotherment.com/public/Products/14_34.jpg",
  },
  {
    id: "P-302",
    name: "Holding and Melting Furnace",
    type: "Heating and Melting",
    summary:
      "Compact thermal unit for stable alloy holding temperatures during continuous casting cycles.",
    capacity: "500 to 1500 kg bath capacity",
    idealFor: "Aluminum and zinc die casting support",
    image: "https://www.secowarwick.com/wp-content/uploads/2015/08/SECOWARWICK-Allied-Commissions-Two-60-Metric-Ton-Melting-and-Holding-Furnaces.jpg",
  },
  {
    id: "P-401",
    name: "Robotic Ladling and Spray Cell",
    type: "Automation and Auxiliary",
    summary:
      "Automation package for consistent ladling, die lubrication, and safer casting cycles.",
    capacity: "Custom cell integration",
    idealFor: "Semi-auto and fully automated die casting lines",
    image: "https://www.asddayton.com/wp-content/uploads/2023/09/135KG-LADLE-PressSML.png",
  },
  {
    id: "P-402",
    name: "Hydraulic Trim Press",
    type: "Automation and Auxiliary",
    summary:
      "Post-casting trimming system to remove gates and flash with repeatable force control.",
    capacity: "20 to 200 ton trimming force",
    idealFor: "Clean finishing of cast components",
    image: "https://5.imimg.com/data5/RM/MA/MY-379605/trimming-press.jpg",
  },
  {
    id: "DC-101",
    name: "Electrical Junction Box Housing",
    type: "Common Die Cast Products",
    summary:
      "Precision aluminum housing with good dimensional stability for secure wire routing and terminal protection.",
    capacity: "0.2 to 1.0 kg per piece",
    idealFor: "Electrical panels, industrial control boxes, utility equipment",
    image: "",
  },
  {
    id: "DC-102",
    name: "LED Street Light Housing",
    type: "Common Die Cast Products",
    summary:
      "Thermally efficient body design with fin structure to support heat dissipation and outdoor durability.",
    capacity: "0.8 to 3.5 kg per piece",
    idealFor: "Municipal lighting, highway poles, commercial lighting OEMs",
    image: "",
  },
  {
    id: "DC-103",
    name: "Door Handle and Lock Body",
    type: "Common Die Cast Products",
    summary:
      "Zinc-based die cast part with clean surface finish, good corrosion resistance, and consistent fitment.",
    capacity: "0.1 to 0.6 kg per piece",
    idealFor: "Building hardware, furniture fittings, security systems",
    image: "",
  },
  {
    id: "DC-104",
    name: "Motor End Cover",
    type: "Common Die Cast Products",
    summary:
      "Lightweight cast end cover for electric motors with strong concentricity and repeatable bore alignment.",
    capacity: "0.4 to 1.8 kg per piece",
    idealFor: "Small motors, pumps, HVAC drive assemblies",
    image: "",
  },
  {
    id: "DC-105",
    name: "Pump Body / Impeller Casing",
    type: "Common Die Cast Products",
    summary:
      "Pressure-tight casting with stable wall thickness for improved fluid flow and long service life.",
    capacity: "0.7 to 4.0 kg per piece",
    idealFor: "Water pumps, oil transfer systems, agricultural pumping sets",
    image: "",
  },
  {
    id: "DC-106",
    name: "Appliance Bracket and Mount",
    type: "Common Die Cast Products",
    summary:
      "Compact structural brackets manufactured for high-volume production with dependable thread quality.",
    capacity: "0.05 to 0.4 kg per piece",
    idealFor: "Home appliances, consumer electronics, general hardware",
    image: "",
  },
  {
    id: "DC-201",
    name: "Automotive Transmission Case",
    type: "Large Die Cast Products",
    summary:
      "Large aluminum casting with complex internal channels and machined interfaces for drivetrain assemblies.",
    capacity: "8 to 25 kg per piece",
    idealFor: "Passenger vehicle and light commercial transmission systems",
    image: "",
  },
  {
    id: "DC-202",
    name: "Engine Oil Sump / Crankcase",
    type: "Large Die Cast Products",
    summary:
      "High-integrity casting for oil management sections requiring leak resistance and dimensional control.",
    capacity: "5 to 18 kg per piece",
    idealFor: "Automotive powertrain units and industrial engines",
    image: "",
  },
  {
    id: "DC-203",
    name: "EV Motor Housing",
    type: "Large Die Cast Products",
    summary:
      "Rigid and lightweight enclosure designed for thermal performance and tight concentric tolerance.",
    capacity: "6 to 20 kg per piece",
    idealFor: "Electric vehicles, e-axle systems, high-speed traction motors",
    image: "",
  },
  {
    id: "DC-204",
    name: "Industrial Gearbox Casing",
    type: "Large Die Cast Products",
    summary:
      "Heavy wall-section casting built for load-bearing and alignment-critical gearbox applications.",
    capacity: "10 to 35 kg per piece",
    idealFor: "Material handling equipment, mining drives, process machinery",
    image: "",
  },
  {
    id: "DC-205",
    name: "Compressor Body Casting",
    type: "Large Die Cast Products",
    summary:
      "Large-format body with precision-machined faces for pressure stability and low vibration operation.",
    capacity: "7 to 22 kg per piece",
    idealFor: "Air compressors, refrigeration units, industrial pneumatic systems",
    image: "",
  },
  {
    id: "DC-206",
    name: "High-Power Inverter Enclosure",
    type: "Large Die Cast Products",
    summary:
      "Thermal and EMI-conscious enclosure with integrated fins and mounting bosses for electronics safety.",
    capacity: "4 to 16 kg per piece",
    idealFor: "Renewable energy systems, EV controllers, industrial automation drives",
    image: "",
  },
];
