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
    image: "",
  },
  {
    id: "P-102",
    name: "Hot Chamber Die Casting Machine",
    type: "Die Casting Machinery",
    summary:
      "Efficient chamber design suited for zinc-based alloys and high cycle-rate applications.",
    capacity: "80 to 220 ton locking force",
    idealFor: "Consumer hardware, fittings, precision small parts",
    image: "",
  },
  {
    id: "P-103",
    name: "Gravity Die Casting Unit",
    type: "Die Casting Machinery",
    summary:
      "Controlled gravity-fed casting setup designed for repeatable quality and low turbulence fill.",
    capacity: "Single and twin station variants",
    idealFor: "Non-ferrous industrial components and medium batch production",
    image: "",
  },
  {
    id: "P-201",
    name: "Hydraulic Forging Press",
    type: "Forging Machinery",
    summary:
      "Heavy-duty hydraulic press for close-die forging tasks with adjustable pressure profiles.",
    capacity: "400 to 2000 ton pressing force",
    idealFor: "Flanges, shafts, forged blanks, and industrial fittings",
    image: "",
  },
  {
    id: "P-202",
    name: "Mechanical Power Press",
    type: "Forging Machinery",
    summary:
      "Robust frame and crank mechanism for high-speed repetitive forming applications.",
    capacity: "30 to 300 ton range",
    idealFor: "Trim, blanking, and repeat stroke forging operations",
    image: "",
  },
  {
    id: "P-301",
    name: "Induction Billet Heater",
    type: "Heating and Melting",
    summary:
      "Energy-efficient induction system for billet and slug pre-heating before forging or casting.",
    capacity: "20 to 450 kg/hr, alloy dependent",
    idealFor: "Forge shops and die casting pre-process lines",
    image: "",
  },
  {
    id: "P-302",
    name: "Holding and Melting Furnace",
    type: "Heating and Melting",
    summary:
      "Compact thermal unit for stable alloy holding temperatures during continuous casting cycles.",
    capacity: "500 to 1500 kg bath capacity",
    idealFor: "Aluminum and zinc die casting support",
    image: "",
  },
  {
    id: "P-401",
    name: "Robotic Ladling and Spray Cell",
    type: "Automation and Auxiliary",
    summary:
      "Automation package for consistent ladling, die lubrication, and safer casting cycles.",
    capacity: "Custom cell integration",
    idealFor: "Semi-auto and fully automated die casting lines",
    image: "",
  },
  {
    id: "P-402",
    name: "Hydraulic Trim Press",
    type: "Automation and Auxiliary",
    summary:
      "Post-casting trimming system to remove gates and flash with repeatable force control.",
    capacity: "20 to 200 ton trimming force",
    idealFor: "Clean finishing of cast components",
    image: "",
  },
];