
const products = [

  {
    id: 1,
    name: "Ryzen 5 7600",
    brand: "AMD",
    category: "processors",
    price: 189.99,
    image: "/images/ryzen-5-7600.jpg",
    description: "Efficient 6-core processor for gaming and everyday performance.",
    specifications: {
      cores: 6,
      threads: 12,
      socket: "AM5",
      frequency: "3.8 GHz",
      maxFrequency: "5.1 GHz",
      cache: "38 MB"
    },
    featured: true
  },
  {
    id: 2,
    name: "Ryzen 7 7800X3D",
    brand: "AMD",
    category: "processors",
    price: 369.99,
    image: "/images/ryzen-7-7800x3d.jpg",
    description: "High-performance gaming processor with 3D V-Cache technology.",
    specifications: {
      cores: 8,
      threads: 16,
      socket: "AM5",
      frequency: "4.2 GHz",
      maxFrequency: "5.0 GHz",
      cache: "104 MB"
    },
    featured: true
  },
  {
    id: 3,
    name: "Ryzen 9 9950X",
    brand: "AMD",
    category: "processors",
    price: 579.99,
    image: "/images/ryzen-9-9950x.jpg",
    description: "Powerful 16-core processor for demanding workloads and content creation.",
    specifications: {
      cores: 16,
      threads: 32,
      socket: "AM5",
      frequency: "4.3 GHz",
      maxFrequency: "5.7 GHz",
      cache: "80 MB"
    },
    featured: false
  },
  {
    id: 4,
    name: "Core Ultra 7 265K",
    brand: "Intel",
    category: "processors",
    price: 329.99,
    image: "/images/core-ultra-7-265k.jpg",
    description: "Modern desktop processor designed for gaming and productivity.",
    specifications: {
      cores: 20,
      threads: 20,
      socket: "LGA1851",
      frequency: "3.9 GHz",
      maxFrequency: "5.5 GHz",
      cache: "30 MB"
    },
    featured: false
  },


  {
    id: 5,
    name: "GeForce RTX 5060 Ventus 2X 8GB",
    brand: "MSI",
    category: "graphics-cards",
    price: 319.99,
    image: "/images/rtx-5060.jpg",
    description: "Compact graphics card for modern 1080p gaming.",
    specifications: {
      vram: "8 GB",
      memoryType: "GDDR7",
      interface: "PCIe 5.0",
      architecture: "Blackwell"
    },
    featured: true
  },
  {
    id: 6,
    name: "GeForce RTX 5070 Prime 12GB",
    brand: "ASUS",
    category: "graphics-cards",
    price: 629.99,
    image: "/images/rtx-5070.jpg",
    description: "High-performance graphics card for demanding gaming.",
    specifications: {
      vram: "12 GB",
      memoryType: "GDDR7",
      interface: "PCIe 5.0",
      architecture: "Blackwell"
    },
    featured: true
  },
  {
    id: 7,
    name: "GeForce RTX 5080 Gaming OC 16GB",
    brand: "Gigabyte",
    category: "graphics-cards",
    price: 1199.99,
    image: "/images/rtx-5080.jpg",
    description: "Premium graphics card for high-end gaming and creative workloads.",
    specifications: {
      vram: "16 GB",
      memoryType: "GDDR7",
      interface: "PCIe 5.0",
      architecture: "Blackwell"
    },
    featured: false
  },
  {
    id: 8,
    name: "Radeon RX 9070 XT Pulse 16GB",
    brand: "Sapphire",
    category: "graphics-cards",
    price: 699.99,
    image: "/images/rx-9070-xt.jpg",
    description: "Powerful Radeon graphics card with 16 GB of video memory.",
    specifications: {
      vram: "16 GB",
      memoryType: "GDDR6",
      interface: "PCIe 5.0",
      architecture: "RDNA 4"
    },
    featured: true
  },


  {
    id: 9,
    name: "PRO B650-S WIFI",
    brand: "MSI",
    category: "motherboards",
    price: 149.99,
    image: "/images/msi-b650-s.jpg",
    description: "Reliable AM5 motherboard for modern Ryzen processors.",
    specifications: {
      socket: "AM5",
      chipset: "B650",
      memoryType: "DDR5",
      formFactor: "ATX",
      wifi: true
    },
    featured: true
  },
  {
    id: 10,
    name: "TUF GAMING B850-PLUS WIFI",
    brand: "ASUS",
    category: "motherboards",
    price: 219.99,
    image: "/images/asus-b850.jpg",
    description: "Feature-rich motherboard for AMD Ryzen AM5 systems.",
    specifications: {
      socket: "AM5",
      chipset: "B850",
      memoryType: "DDR5",
      formFactor: "ATX",
      wifi: true
    },
    featured: false
  },
  {
    id: 11,
    name: "MAG Z890 TOMAHAWK WIFI",
    brand: "MSI",
    category: "motherboards",
    price: 289.99,
    image: "/images/msi-z890.jpg",
    description: "Premium motherboard for Intel Core Ultra desktop processors.",
    specifications: {
      socket: "LGA1851",
      chipset: "Z890",
      memoryType: "DDR5",
      formFactor: "ATX",
      wifi: true
    },
    featured: false
  },

 
  {
    id: 12,
    name: "Vengeance DDR5 32GB 5600MHz",
    brand: "Corsair",
    category: "memory",
    price: 99.99,
    image: "/images/corsair-vengeance.jpg",
    description: "Reliable DDR5 memory kit for modern desktop systems.",
    specifications: {
      capacity: "32 GB",
      memoryType: "DDR5",
      speed: "5600 MHz",
      configuration: "2 x 16 GB"
    },
    featured: true
  },
  {
    id: 13,
    name: "FURY Beast DDR5 32GB 6000MHz",
    brand: "Kingston",
    category: "memory",
    price: 119.99,
    image: "/images/kingston-fury.jpg",
    description: "Fast DDR5 memory kit designed for gaming systems.",
    specifications: {
      capacity: "32 GB",
      memoryType: "DDR5",
      speed: "6000 MHz",
      configuration: "2 x 16 GB"
    },
    featured: true
  },
  {
    id: 14,
    name: "Trident Z5 Neo RGB DDR5 64GB",
    brand: "G.Skill",
    category: "memory",
    price: 229.99,
    image: "/images/gskill-trident.jpg",
    description: "High-capacity DDR5 memory kit with RGB lighting.",
    specifications: {
      capacity: "64 GB",
      memoryType: "DDR5",
      speed: "6000 MHz",
      configuration: "2 x 32 GB"
    },
    featured: false
  },

  
  {
    id: 15,
    name: "990 EVO Plus 1TB",
    brand: "Samsung",
    category: "storage",
    price: 109.99,
    image: "/images/samsung-990-evo.jpg",
    description: "Fast NVMe SSD for everyday computing and gaming.",
    specifications: {
      capacity: "1 TB",
      type: "NVMe SSD",
      interface: "PCIe 4.0 / 5.0",
      formFactor: "M.2 2280"
    },
    featured: true
  },
  {
    id: 16,
    name: "Black SN850X 2TB",
    brand: "Western Digital",
    category: "storage",
    price: 169.99,
    image: "/images/wd-sn850x.jpg",
    description: "High-performance NVMe SSD for gaming and professional workloads.",
    specifications: {
      capacity: "2 TB",
      type: "NVMe SSD",
      interface: "PCIe 4.0",
      formFactor: "M.2 2280"
    },
    featured: true
  },
  {
    id: 17,
    name: "KC3000 1TB",
    brand: "Kingston",
    category: "storage",
    price: 99.99,
    image: "/images/kingston-kc3000.jpg",
    description: "High-speed PCIe 4.0 storage for demanding desktop systems.",
    specifications: {
      capacity: "1 TB",
      type: "NVMe SSD",
      interface: "PCIe 4.0",
      formFactor: "M.2 2280"
    },
    featured: false
  },
  {
    id: 18,
    name: "P3 Plus 2TB",
    brand: "Crucial",
    category: "storage",
    price: 119.99,
    image: "/images/crucial-p3-plus.jpg",
    description: "Affordable high-capacity NVMe storage solution.",
    specifications: {
      capacity: "2 TB",
      type: "NVMe SSD",
      interface: "PCIe 4.0",
      formFactor: "M.2 2280"
    },
    featured: false
  },

  
  {
    id: 19,
    name: "RM650e 650W",
    brand: "Corsair",
    category: "power-supplies",
    price: 99.99,
    image: "/images/corsair-rm650e.jpg",
    description: "Efficient modular power supply for modern PC builds.",
    specifications: {
      wattage: "650W",
      certification: "80+ Gold",
      modular: "Fully Modular",
      standard: "ATX"
    },
    featured: true
  },
  {
    id: 20,
    name: "Pure Power 12 M 850W",
    brand: "be quiet!",
    category: "power-supplies",
    price: 139.99,
    image: "/images/bequiet-850w.jpg",
    description: "Quiet and efficient power supply with modern connectivity.",
    specifications: {
      wattage: "850W",
      certification: "80+ Gold",
      modular: "Fully Modular",
      standard: "ATX 3.0"
    },
    featured: false
  },
  {
    id: 21,
    name: "MPG A1000G PCIE5 1000W",
    brand: "MSI",
    category: "power-supplies",
    price: 179.99,
    image: "/images/msi-a1000g.jpg",
    description: "High-power modular PSU for demanding gaming systems.",
    specifications: {
      wattage: "1000W",
      certification: "80+ Gold",
      modular: "Fully Modular",
      standard: "ATX 3.0"
    },
    featured: false
  },

  
  {
    id: 22,
    name: "AK400",
    brand: "DeepCool",
    category: "cooling",
    price: 34.99,
    image: "/images/deepcool-ak400.jpg",
    description: "Compact tower air cooler with a 120mm fan.",
    specifications: {
      type: "Air Cooler",
      fanSize: "120 mm",
      heatPipes: 4,
      compatibility: "Intel / AMD"
    },
    featured: true
  },
  {
    id: 23,
    name: "Peerless Assassin 120 SE",
    brand: "Thermalright",
    category: "cooling",
    price: 39.99,
    image: "/images/thermalright-peerless.jpg",
    description: "Dual-tower air cooler with two 120mm fans.",
    specifications: {
      type: "Air Cooler",
      fanSize: "120 mm",
      heatPipes: 6,
      compatibility: "Intel / AMD"
    },
    featured: true
  },
  {
    id: 24,
    name: "Liquid Freezer III 360",
    brand: "Arctic",
    category: "cooling",
    price: 99.99,
    image: "/images/arctic-liquid-freezer.jpg",
    description: "High-performance 360mm all-in-one liquid cooling system.",
    specifications: {
      type: "Liquid Cooler",
      radiatorSize: "360 mm",
      fans: 3,
      compatibility: "Intel / AMD"
    },
    featured: false
  }
];

export default products;
