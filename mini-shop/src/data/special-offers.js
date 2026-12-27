import redStormPcImage from "../assets/red-storm-pc.webp";
import shadowProPcImage from "../assets/shadow-pro-pc.webp";
import whitePhoenixPcImage from "../assets/white-phoenix-pc.webp";
import amdStarterBundleImage from "../assets/bundle-amd-starter.webp";
import amdPerformanceBundleImage from "../assets/bundle-amd-performance.webp";
import intelGamingBundleImage from "../assets/bundle-intel-gaming.webp";
import amdNextGenBundleImage from "../assets/bundle-amd-nextgen.webp";
import intelPerformanceBundleImage from "../assets/bundle-intel-performance.webp";
import ultimateAmdBundleImage from "../assets/bundle-ultimate-amd.webp";
import storageBundleImage from "../assets/bundle-storage.webp";
import coolingBundleImage from "../assets/bundle-cooling.webp";
import essentialsBundleImage from "../assets/bundle-essentials.webp";

const specialOffers = [
    {
        id: 25,
        type: "pc",
        name: "Orange Flame Gaming PC",
        description: "Powerful gaming PC for high-performance gaming.",
        components: [
            "AMD Ryzen 7 5700X",
            "NVIDIA RTX 4070",
            "32GB DDR4 RAM",
            "1TB NVMe SSD",
            "750W Power Supply"
        ],
        oldPrice: 1499,
        price: 1299,
        discount: 13,
        image: redStormPcImage
    },

    {
        id: 26,
        type: "pc",
        name: "Shadow Dark Pro Gaming PC",
        description: "High-end gaming performance with modern components.",
        components: [
            "AMD Ryzen 7 7800X3D",
            "NVIDIA RTX 5070",
            "32GB DDR5 RAM",
            "2TB NVMe SSD",
            "850W Power Supply"
        ],
        oldPrice: 2199,
        price: 1949,
        discount: 11,
        image: shadowProPcImage
    },

    {
        id: 27,
        type: "pc",
        name: "White Phoenix Gaming PC",
        description: "Stylish white PC for gaming and demanding workload.",
        components: [
            "AMD Ryzen 5 7600",
            "AMD Radeon RX 7700 XT",
            "32GB DDR5 RAM",
            "1TB NVMe SSD",
            "750W Power Supply"
        ],
        oldPrice: 1599,
        price: 1399,
        discount: 13,
        image: whitePhoenixPcImage
    },

    

    {
        id: 28,
        type: "bundle",
        name: "AMD Starter Bundle",
        description: "A great starting point for a budget gaming PC.",
        components: [
            "AMD Ryzen 5 5600",
            "MSI B550M PRO-VDH",
            "16GB DDR4 RAM"
        ],
        oldPrice: 329,
        price: 279,
        discount: 15,
        image: amdStarterBundleImage
    },

    {
        id: 29,
        type: "bundle",
        name: "AMD Performance Bundle",
        description: "Balance between price and performance.",
        components: [
            "AMD Ryzen 7 5700X",
            "B550 Motherboard",
            "32GB DDR4 RAM"
        ],
        oldPrice: 449,
        price: 389,
        discount: 13,
        image: amdPerformanceBundleImage
    },

    {
        id: 30,
        type: "bundle",
        name: "Intel Gaming Bundle",
        description: "A solid platform for modern gaming.",
        components: [
            "Intel Core i5-14400F",
            "B760 Motherboard",
            "32GB DDR5 RAM"
        ],
        oldPrice: 499,
        price: 439,
        discount: 12,
        image: intelGamingBundleImage
    },

    {
        id: 31,
        type: "bundle",
        name: "AMD Next Gen Bundle",
        description: "Modern AM5 platform with excellent upgrade potential.",
        components: [
            "AMD Ryzen 5 7600",
            "B650 Motherboard",
            "32GB DDR5 RAM"
        ],
        oldPrice: 579,
        price: 519,
        discount: 10,
        image: amdNextGenBundleImage
    },

    {
        id: 32,
        type: "bundle",
        name: "Intel Performance Bundle",
        description: "Powerful combination for gaming and multitasking.",
        components: [
            "Intel Core i7-14700F",
            "B760 Motherboard",
            "32GB DDR5 RAM"
        ],
        oldPrice: 699,
        price: 619,
        discount: 11,
        image: intelPerformanceBundleImage
    },

    {
        id: 33,
        type: "bundle",
        name: "Ultimate AMD Bundle",
        description: "High-performance components for demanding users.",
        components: [
            "AMD Ryzen 7 7800X3D",
            "B650 Motherboard",
            "32GB DDR5 RAM"
        ],
        oldPrice: 799,
        price: 729,
        discount: 9,
        image: ultimateAmdBundleImage
    },

    {
        id: 34,
        type: "bundle",
        name: "Storage Upgrade Pack",
        description: "Give your PC more space and faster loading times.",
        components: [
            "2TB NVMe SSD",
            "1TB NVMe SSD"
        ],
        oldPrice: 229,
        price: 189,
        discount: 17,
        image: storageBundleImage
    },

    {
        id: 35,
        type: "bundle",
        name: "Cooling Upgrade Pack",
        description: "Improve airflow and keep your system cool. Crucial to improve your perfomance",
        components: [
            "360mm AIO Liquid Cooler",
            "3x 120mm ARGB Fans"
        ],
        oldPrice: 179,
        price: 149,
        discount: 17,
        image: coolingBundleImage
    },

    {
        id: 36,
        type: "bundle",
        name: "Gaming Essentials Pack",
        description: "Essential upgrades for a better experience.",
        components: [
            "32GB DDR4 RAM",
            "1TB NVMe SSD",
            "650W 80+ Gold Power Supply"
        ],
        oldPrice: 249,
        price: 219,
        discount: 12,
        image: essentialsBundleImage
    }
];

export default specialOffers;
