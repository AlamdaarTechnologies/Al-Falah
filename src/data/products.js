/**
 * Product Catalogue Data (Informational Only)
 * Separated cleanly for easy additions or content updates.
 */

export const products = [
  // ================= ROYAL BIRDNET SOLUTIONS =================

  // 1. BIRD PROTECTION NET
  {
    id: "ss-304-anti-bird-spikes",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Bird Protection Net",
    category: "Bird Protection Net",
    shortDescription: "Reliable bird protection for homes, balconies, buildings and industries, in ready-made sizes and rolls.",
    fullDescription: "We offer high-quality Bird Nets designed to provide reliable protection for homes, balconies, buildings, industries, and open spaces. Available in multiple sizes, colours, and ply options to meet different requirements.",
    image: "/images/birdnet.jpeg",
    detailImage: "/images/birdnetcolors.jpeg",
    featured: true,
    features: [
      "Quality & Versatility",
      "Whether you need a small ready-made net or a large roll for commercial or industrial applications, we offer multiple options to suit your requirements."
    ],
    specifications: {
      "Ready-Made Bird Net Sizes": [
        "8 FT × 6 FT",
        "8 FT × 12 FT",
        "6 FT × 10 FT",
        "8 FT × 10 FT",
        "10 FT × 10 FT",
        "10 FT × 12 FT",
        "10 FT × 15 FT",
        "10 FT × 20 FT"
      ],
      "Bird Net Rolls": [
        "2 MTR × 30 MTR",
        "2.5 MTR × 30 MTR",
        "3 MTR × 30 MTR",
        "4.5 MTR × 30 MTR",
        "6 MTR × 30 MTR",
        "10 MTR × 30 MTR"
      ],
      "Available Colours": "White | Black | Green | Blue",
      "Available Ply": "12 Ply | 15 Ply | 18 Ply | 24 Ply"
    },
    additionalProduct: {
      name: "Nylon Bird Protection Net",
      image: "/images/nylonbird.jpeg",
      description: "Nylon Transparent Bird Net\nPly: 0.60 and 0.80\nSize: 3 × 30 MTR",
    },
  },

  // 2. BIRD SPIKE & MONKEY SPIKE
  {
    id: "bird-monkey-spike",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Monkey Spike and Bird Spike",
    category: "Monkey Spike & Bird Spike",
    shortDescription: "Spikes that keep monkeys and birds off ledges, rooftops, windows and other surfaces.",
    image: "/images/birdspike123.jpeg",
    cardImages: [
      "/images/bird1.jpeg",
      "/images/monkey1.jpeg",
    ],
    sections: [
      {
        id: "monkey-spike",
        title: "Monkey Spike",
        video: "/videos/spike.mp4",
        images: [
          "/images/monkey1.jpeg",
        ],
        description: "Protect your property from monkey nuisance with our high-quality Monkey Spikes",
        specifications: [
          "Virgin Monkey Spike",
          "Size: 12 inch",
          "Packing: 450 nos/ctn",
          "Colour: Black and White"
        ]
      },
      {
        id: "bird-spike",
        title: "Bird Spike",
        video: "",
        images: [
          "/images/bird1.jpeg",
          "/images/bird2.jpeg"
        ],
        description: "Bird Spikes: An effective and humane solution to prevent birds from sitting, nesting, and roosting on ledges, rooftops, windows, and other surfaces.",
        specifications: [
          "Virgin Bird Spike",
          "Size: 12 inch",
          "Packing: 320 nos/ctn"
        ]
      }
    ]
  },

  // 3. SPORTS NET
  {
    id: "sports-net",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Sports Net",
    category: "Sports Net",
    shortDescription: "Cricket, turf, badminton and volleyball nets for sports grounds and courts.",
    image: "/images/products/sports-net.svg",
    cardImages: [
      "/images/products/cricket-net.svg",
      "/images/products/turf-net.svg",
      "/images/products/badminton-net.svg",
      "/images/products/volleyball-net.svg",
    ],
    subcategories: [
      { id: "cricket-net", name: "Cricket Net", image: "/images/products/cricket-net.svg" },
      { id: "turf-net", name: "Turf Net", image: "/images/products/turf-net.svg" },
      { id: "badminton-net", name: "Badminton Net", image: "/images/products/badminton-net.svg" },
      { id: "volleyball-net", name: "Volleyball Net", image: "/images/products/volleyball-net.svg" },
    ],
  },

  // 4. CONSTRUCTION SAFETY NET
  {
    id: "construction-safety-net",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Construction Safety Net",
    category: "Construction Safety Net",
    shortDescription: "Protect your workers, pedestrians, and property with reliable safety net solutions.",
    image: "/images/construction.jpeg",
    detailImage: "/images/construction.jpeg",
    fullDescription:
      "Ensure a safer construction site with our premium-quality Construction Safety Nets. Featuring high-strength, durable, weather-resistant netting with a 12 mm four-sided outer rope, our safety nets help reduce the risk of falling debris and accidental falls. Suitable for residential, commercial, and industrial construction projects, with professional installation by experienced technicians.",
    detailSections: [
      {
        title: "Key Features",
        items: [
          "High-strength, durable netting",
          "Helps reduce the risk of falling debris and accidental falls",
          "Weather-resistant and long-lasting material",
          "Professional installation by experienced technicians",
          "Suitable for residential, commercial, and industrial construction projects",
          "12 mm four-sided outer rope"
        ]
      },
      {
        title: "Available In",
        items: [
          "Double Layer with Fishnet – 3 × 10 mtr & 5 × 10 mtr",
          "Single Layer without Fishnet – 3 × 10 mtr & 5 × 10 mtr",
          "Braided Net 2.5 mm Thickness – 3 × 10 mtr & 5 × 10 mtr"
        ]
      }
    ],
  },

  // 5. HEXAGONAL NET
  {
    id: "hdpe-balcony-anti-bird-net",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Hexagonal Fencing Net",
    category: "Hexagonal Fencing Net",
    shortDescription: "A practical, durable, and versatile fencing solution for residential, commercial, and industrial needs.",
    fullDescription: "Hexagonal Fencing Net is a durable and easy-to-install fencing solution suitable for homes, gardens, farms, commercial spaces, and outdoor areas. Made from high-quality HDPE material, it offers long-lasting performance, strength, and reliable protection. With excellent corrosion resistance and easy maintenance, it provides a practical and cost-effective fencing solution for residential, commercial, and industrial applications.",
    image: "/images/gardenfence (2).jpg",
    featured: true,
    features: [
      "Made from high-quality HDPE",
      "Durable and long-lasting",
      "High corrosion resistance, suitable for coastal areas",
      "Protective coating on components",
      "Easy to install and maintain",
      "Cost-effective fencing solution"
    ],
    specifications: {
      "Material": "High Density Polyethylene (HDPE)",
      "Available Heights": "1 MTR, 1.2 MTR, 1.5 MTR, 2 MTR, 2.1 MTR, 2.5 MTR, 3 MTR",
      "Roll Length": "25 MTR",
      "Packaging Options": "Plastic Bags, Woven Bags, Carton Boxes",
      "Custom Packaging": "Available"
    },
    applications: [
      "Gardens and Landscapes",
      "Poultry Farms",
      "Construction Sites",
      "Sports Grounds",
      "Balconies",
      "Railings and Safety Barriers"
    ]
  },

  // 6. MOSQUITO NET
  {
    id: "mosquito-net",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Mosquito Net Fiber / PVC",
    category: "Mosquito Net Fiber / PVC",
    shortDescription: "Keeps mosquitoes and insects out of doors and windows while letting fresh air flow through.",
    image: "/images/mosquito.jpeg",
    description:
      "Mosquito Net is a durable and economical solution designed to keep mosquitoes and insects out while allowing fresh air to flow freely. Its uniform thickness and special additives ensure long-lasting performance and reliability.",
    sections: [
      {
        id: "mosquito-net-details",
        title: "Mosquito Net Fiber / PVC",
        images: [
          "/images/mosquito.jpeg"
        ],
        description:
          "Mosquito Net is a durable and economical solution designed to keep mosquitoes and insects out while allowing fresh air to flow freely. Its uniform thickness and special additives ensure long-lasting performance and reliability.",
        features: [
          "Helps prevent mosquitoes and insects from entering",
          "Allows fresh air circulation",
          "Uniform thickness for better quality",
          "Easy to install and maintain",
          "Durable and cost-effective"
        ],
        specifications: [
          {
            title: "Available Colour",
            items: [
              "Fiber: Black | Grey | Ivory",
              "PVC: Black | Grey | Ivory | Brown | Coffee Brown"
            ]
          },
          {
            title: "Available Sizes",
            items: [
              "Width: 0.9 MTR",
              "Width: 1.2 MTR",
              "Width: 1.5 MTR",
              "Length: 15 MTR",
              "Length: 20 MTR",
              "Length: 30 MTR"
            ]
          },
          {
            title: "Packaging Options",
            items: [
              "Plastic Bags",
              "Woven Bags",
              "Carton Packaging",
              "Custom Packaging Available"
            ]
          },
          {
            title: "Applications",
            items: [
              "Doors",
              "Windows",
              "Residential Buildings",
              "Commercial Buildings"
            ]
          }
        ],
        closingNote:
          "A simple, effective, and reliable solution for insect protection and fresh air circulation."
      }
    ]
  },

  // 7. AGRO SHADE NET
  {
    id: "agro-shade-net",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Green Shade Net",
    category: "Green Shade Net",
    shortDescription: "Protects plants and crops from excessive sunlight and harsh weather while creating a suitable growing environment.",
    image: "/images/agro.jpeg",
    detailImage: "/images/agro.jpeg",
    fullDescription: "Green Shade Nets are designed to protect plants and crops from excessive sunlight, harmful UV rays, and harsh weather conditions. Made from high-quality HDPE material, they help create a suitable growing environment and support healthy crop growth.\n\nAvailable in different sunlight-blocking percentages to meet various agricultural and shading requirements.",
    features: [
      "Strong reflective structure",
      "Single and double colour options",
      "UV-stabilized for long outdoor life",
      "Helps reduce fertilizer leaching",
      "Supports air circulation and crop protection",
      "Durable, flexible, and weather-resistant"
    ],
    specifications: {
      "Material": "High-Density Polyethylene (HDPE)",
      "Sunlight Blocking": "30% – 95%",
      "Roll Sizes and Readymade Sizes": "Various widths and lengths available.",
      "Colour": "Green (other colours available)",
      "Type": "Single and double colour options",
      "Packaging Options": [
        "Plastic Bags",
        "Woven Bags",
        "Carton Packaging",
        "Custom Packaging Available"
      ]
    },
    applications: [
      "Greenhouses",
      "Agriculture and Crop Protection",
      "Poultry Farms",
      "Construction Sites",
      "Truck Shade Covers",
      "Sports Arenas (Cricket, Football, Tennis)",
      "Exhibition Hangers",
      "Fish Tanks and Aquaculture Areas"
    ],
    closingNote: "A durable and versatile shading solution for agriculture, commercial, and outdoor applications."
  },

  // 8. FIBER MESH
  {
    id: "fiberglass-mesh",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Fiberglass Mesh (Adhesive / Non Adhesive)",
    category: "Fiberglass Mesh (Adhesive / Non Adhesive)",
    shortDescription: "Alkali-resistant woven fiberglass mesh that reinforces walls and helps prevent cracks in construction work.",
    image: "/images/fibreglass123.jpeg",
    detailImage: "/images/fibreglass123.jpeg",
    images: ["/images/fibreglassin.jpeg"],
    fullDescription: "Fiberglass Mesh is a strong and durable reinforcement material designed for various construction applications. Made from woven fiberglass fabric with an alkali-resistant coating, it provides excellent strength, stability, and protection against wall cracks.\n\nIt is widely used in wall reinforcement, external wall insulation, roof waterproofing, and other construction projects.",
    features: [
      "High tensile strength and crack resistance",
      "Excellent alkali and corrosion resistance",
      "Strong and stable structure",
      "Helps prevent wall cracks and surface damage",
      "Moisture-resistant properties",
      "Supports thermal and sound insulation"
    ],
    specifications: {
      "Weight": "45 g/m² – 160 g/m²",
      "Mesh Sizes": "3×3 mm, 4×4 mm, 5×5 mm, 10×10 mm",
      "Available Widths": "20 cm, 50 cm, 1 m, 1.5 m, 2 m",
      "Available Lengths": "20 m, 50 m, 100 m",
      "Available Colours": "White, Blue, Red, Orange, Green",
      "Customization": "available as per customer requirements",
      "Packaging Options": [
        "Plastic Bags",
        "Woven Bags",
        "Carton Packaging",
        "Custom Packaging Available"
      ]
    },
    applications: [
      "Wall Reinforcement",
      "External Wall Insulation",
      "Roof Waterproofing",
      "Wall Crack Prevention",
      "Thermal and Sound Insulation",
      "Building Structure Protection",
      "Insect Prevention in Building Structures"
    ],
    closingNote: "A reliable reinforcement solution for stronger, more durable, and crack-resistant construction."
  },

  // 9. TREE GUARD
  {
    id: "tree-guard",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Tree Guard",
    category: "Tree Guard",
    shortDescription: "Lightweight, reusable guard that protects young plants and saplings from animals and external damage.",
    image: "/images/placeholders/tree-guard-card.svg",
    detailImage: "/images/placeholders/tree-guard-detail.svg",
    fullDescription: "Tree Guard is a durable and eco-friendly solution designed to protect young plants and saplings from animals and external damage. Made for easy installation, it offers a lightweight and cost-effective alternative to traditional iron mesh tree guards.\n\nSuitable for residential, commercial, and large-scale plantation projects.",
    features: [
      "Environment-friendly material",
      "UV-stabilized for long-lasting performance",
      "Lightweight and easy to install",
      "Reusable and recyclable",
      "Non-corrosive and weather-resistant",
      "Easy to maintain and economical"
    ],
    detailSections: [
      {
        title: "Available Sizes",
        items: [
          "Tubular Cut Sheets 4 × 6 FT",
          "Tubular Cut Sheets 4 × 5 FT",
          "Tubular Cut Sheets 4 × 4 FT"
        ]
      },
      {
        title: "Available Colours",
        items: [
          "Green",
          "Customized colours available on request"
        ]
      },
      {
        title: "Packaging Options",
        items: [
          "Plastic Bags",
          "Woven Bags",
          "Carton Packaging",
          "Custom Packaging Available"
        ]
      }
    ],
    applications: [
      "Roads and Highways Plantation",
      "Forest Department Projects",
      "Municipal Corporation Plantations",
      "NGO Plantation Activities",
      "CSR Plantation Programs"
    ],
    closingNote: "A smart, durable, and eco-friendly solution for protecting young trees and supporting greener surroundings."
  },

  // 10. SQUARE NET
  {
    id: "separation-net",
    divisionId: "royal-birdnet",
    divisionName: "THE ROYAL BIRD NET",
    name: "Square Net (Protection Net / Separation Net)",
    category: "Square Net (Protection Net / Separation Net)",
    shortDescription: "Lightweight HDPE flat net that guards AC and cooler back panels from dust and debris while allowing airflow.",
    image: "/images/placeholders/square-net-card.svg",
    detailImage: "/images/placeholders/square-net-detail.svg",
    fullDescription: "Square Net is a durable and lightweight extruded flat net made from high-quality polyethylene. It is designed to protect air conditioner and air cooler back panels from dust, debris, and external damage while allowing proper airflow.\n\nIts corrosion-resistant and maintenance-free properties make it suitable for both residential and industrial applications.",
    features: [
      "Made from durable HDPE material",
      "Non-corrosive and weather-resistant",
      "Lightweight and easy to handle",
      "Maintenance-free design",
      "Long-lasting and durable",
      "Eco-friendly and recyclable"
    ],
    specifications: {
      "Available Widths": "1 MTR, 1.2 MTR",
      "Roll Length": "25 MTR",
      "Customization": "Available as per customer requirements",
      "Packaging Options": [
        "Plastic Bags",
        "Woven Bags",
        "Carton Packaging",
        "Custom Packaging Available"
      ]
    },
    applications: [
      "Air Conditioner Back Panel Protection",
      "Air Cooler Protection",
      "Industrial Ventilation Protection",
      "Outdoor Equipment Protection"
    ],
    closingNote: "A lightweight, durable, and reliable protection solution for residential and industrial equipment."
  },
];

