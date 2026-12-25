const products = [
  // ================= CARS (10) =================
  {
    id: 1,
    name: "BMW M4 Competition",
    description:
      "High-performance luxury sports coupe with aggressive styling and powerful twin-turbo engine.",
    price: 8500000,
    category: "Car",
    image:
      "https://imgs.search.brave.com/PPN5OikNBgmPd0pqW8dXq3E6ZNzL_dNvo3YKUlgTaDU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dG9wZ2Vhci5jb20v/c2l0ZXMvZGVmYXVs/dC9maWxlcy8yMDI0/LzEwLzEtQk1XLU00/LXJldmlldy0yMDI0/LVVLLmpwZw",
  },
  {
    id: 2,
    name: "Mercedes AMG GT",
    description:
      "Premium performance sports car offering exceptional speed, handling and luxury.",
    price: 12500000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Mercedes+AMG",
  },
  {
    id: 3,
    name: "Audi RS7",
    description:
      "Luxury performance sedan combining advanced technology with impressive acceleration.",
    price: 11000000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Audi+RS7",
  },
  {
    id: 4,
    name: "Porsche 911 GT3",
    description:
      "Track-inspired sports car engineered for precision handling and thrilling performance.",
    price: 18500000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Porsche+911",
  },
  {
    id: 5,
    name: "Lamborghini Huracan",
    description:
      "Italian supercar featuring an iconic design and an exhilarating driving experience.",
    price: 25000000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Lamborghini",
  },
  {
    id: 6,
    name: "Ferrari F8 Tributo",
    description:
      "Italian mid-engine supercar designed around speed, aerodynamics and refined engineering.",
    price: 28000000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Ferrari+F8",
  },
  {
    id: 7,
    name: "Range Rover Sport",
    description:
      "Premium luxury SUV with sophisticated interiors and all-terrain capabilities.",
    price: 9500000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Range+Rover",
  },
  {
    id: 8,
    name: "Nissan GT-R",
    description:
      "Japanese performance car known for its advanced drivetrain and iconic design.",
    price: 14500000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Nissan+GTR",
  },
  {
    id: 9,
    name: "McLaren 720S",
    description:
      "Lightweight British supercar with aerodynamic bodywork and exceptional performance.",
    price: 32000000,
    category: "Car",
    image: "https://placehold.co/600x400?text=McLaren+720S",
  },
  {
    id: 10,
    name: "Toyota Supra",
    description:
      "Iconic Japanese sports coupe offering balanced handling and an engaging driving experience.",
    price: 7500000,
    category: "Car",
    image: "https://placehold.co/600x400?text=Toyota+Supra",
  },

  // ================= FIGHTER JETS (10) =================
  {
    id: 11,
    name: "F-22 Raptor",
    description:
      "American fifth-generation stealth air-superiority fighter aircraft.",
    price: 1500000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=F-22+Raptor",
  },
  {
    id: 12,
    name: "F-35 Lightning II",
    description:
      "Multirole stealth fighter featuring advanced sensors and integrated avionics.",
    price: 850000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=F-35",
  },
  {
    id: 13,
    name: "Sukhoi Su-57",
    description: "Russian fifth-generation multirole stealth fighter aircraft.",
    price: 650000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=Su-57",
  },
  {
    id: 14,
    name: "Dassault Rafale",
    description:
      "French twin-engine multirole fighter designed for a wide range of air missions.",
    price: 850000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=Rafale",
  },
  {
    id: 15,
    name: "Eurofighter Typhoon",
    description:
      "European multirole fighter aircraft known for its agility and advanced avionics.",
    price: 900000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=Eurofighter",
  },
  {
    id: 16,
    name: "F-16 Fighting Falcon",
    description:
      "American multirole fighter widely used by air forces around the world.",
    price: 450000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=F-16",
  },
  {
    id: 17,
    name: "Su-35 Flanker-E",
    description:
      "Russian advanced multirole fighter with high-maneuverability airframe design.",
    price: 550000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=Su-35",
  },
  {
    id: 18,
    name: "HAL Tejas",
    description:
      "Indian lightweight multirole fighter developed by Hindustan Aeronautics Limited.",
    price: 300000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=HAL+Tejas",
  },
  {
    id: 19,
    name: "JAS 39 Gripen",
    description:
      "Swedish lightweight multirole fighter designed for efficient operations.",
    price: 450000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=Gripen",
  },
  {
    id: 20,
    name: "Mitsubishi F-2",
    description:
      "Japanese multirole fighter developed for air defense and strike missions.",
    price: 600000000,
    category: "Fighter Jet",
    image: "https://placehold.co/600x400?text=Mitsubishi+F2",
  },

  // ================= GUNS & ARMOR (10) =================
  {
    id: 21,
    name: "Tactical Combat Helmet",
    description:
      "Protective headgear designed for military training and tactical simulation.",
    price: 18000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Combat+Helmet",
  },
  {
    id: 22,
    name: "Military Body Armor",
    description:
      "Protective vest designed for training displays and military equipment collections.",
    price: 45000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Body+Armor",
  },
  {
    id: 23,
    name: "Desert Eagle",
    description:
      "Iconic large-frame handgun featured in popular movies and video games.",
    price: 150000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Desert+Eagle",
  },
  {
    id: 24,
    name: "M4A1 Carbine",
    description:
      "Recognizable military rifle platform often represented in tactical simulations.",
    price: 250000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=M4A1",
  },
  {
    id: 25,
    name: "AK-47",
    description: "Historically significant rifle design recognized worldwide.",
    price: 180000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=AK47",
  },
  {
    id: 26,
    name: "Military Tactical Gloves",
    description:
      "Durable protective gloves designed for outdoor and tactical training activities.",
    price: 3500,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Tactical+Gloves",
  },
  {
    id: 27,
    name: "Ballistic Shield",
    description:
      "Protective equipment commonly represented in military and law enforcement collections.",
    price: 65000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Ballistic+Shield",
  },
  {
    id: 28,
    name: "Sniper Rifle Model",
    description:
      "Precision rifle replica designed for display and simulation environments.",
    price: 95000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Sniper+Rifle",
  },
  {
    id: 29,
    name: "Military Combat Boots",
    description:
      "Heavy-duty boots designed for demanding outdoor environments and rugged terrain.",
    price: 6500,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Combat+Boots",
  },
  {
    id: 30,
    name: "Tactical Night Vision Goggles",
    description:
      "Night vision equipment used in military-themed simulation and display collections.",
    price: 85000,
    category: "Guns & Armor",
    image: "https://placehold.co/600x400?text=Night+Vision",
  },
];

export default products;
