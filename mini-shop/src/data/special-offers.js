const specialOffers = [
    {
        id: 1,
        type: "pc",
        name: "Red Storm Gaming PC",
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
        image: "/images/red-storm-pc.png"
    },

    {
        id: 2,
        type: "pc",
        name: "Shadow Pro Gaming PC",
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
        image: "/images/shadow-pro-pc.png"
    },

    {
        id: 3,
        type: "pc",
        name: "White Phoenix Gaming PC",
        description: "Stylish white PC for gaming and productivity.",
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
        image: "/images/white-phoenix-pc.png"
    },

    

    {
        id: 4,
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
        image: "/images/amd-starter.png"
    },

    {
        id: 5,
        type: "bundle",
        name: "AMD Performance Bundle",
        description: "Excellent balance between price and performance.",
        components: [
            "AMD Ryzen 7 5700X",
            "B550 Motherboard",
            "32GB DDR4 RAM"
        ],
        oldPrice: 449,
        price: 389,
        discount: 13,
        image: "/images/amd-performance.png"
    },

    {
        id: 6,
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
        image: "/images/intel-gaming.png"
    },

    {
        id: 7,
        type: "bundle",
        name: "AMD Next Gen Bundle",
        description: "Modern AM5 platform with upgrade potential.",
        components: [
            "AMD Ryzen 5 7600",
            "B650 Motherboard",
            "32GB DDR5 RAM"
        ],
        oldPrice: 579,
        price: 519,
        discount: 10,
        image: "/images/amd-nextgen.png"
    },

    {
        id: 8,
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
        image: "/images/intel-performance.png"
    },

    {
        id: 9,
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
        image: "/images/ultimate-amd.png"
    },

    {
        id: 10,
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
        image: "/images/storage-pack.png"
    },

    {
        id: 11,
        type: "bundle",
        name: "Cooling Upgrade Pack",
        description: "Improve airflow and keep your system cool.",
        components: [
            "360mm AIO Liquid Cooler",
            "3x 120mm ARGB Fans"
        ],
        oldPrice: 179,
        price: 149,
        discount: 17,
        image: "/images/cooling-pack.png"
    },

    {
        id: 12,
        type: "bundle",
        name: "Gaming Essentials Pack",
        description: "Essential upgrades for a better gaming experience.",
        components: [
            "32GB DDR4 RAM",
            "1TB NVMe SSD",
            "650W 80+ Gold Power Supply"
        ],
        oldPrice: 249,
        price: 219,
        discount: 12,
        image: "/images/essentials-pack.png"
    }
];

export default specialOffers;