import type { Product } from "@/types/product";

export const defaultProducts: Product[] = [
  {
    id: "1",
    name: "Aurora Headphones",
    price: 149.99,
    quantity: 20,
    description:
      "Immersive wireless headphones with deep bass and spatial sound.",
    details: "40h battery • ANC • USB-C fast charging",
    images: [
      "https://images.unsplash.com/photo-1518441902112-f9e77b01b3fd",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    ],
    seller: {
      name: "SoundForge",
      address: "Bangalore, India",
      contact: "+91 98765 43210",
    },
    likes: 124,
    reviews: [
      { user: "Amit", rating: 5, comment: "Sound quality is unreal." },
      { user: "Priya", rating: 4, comment: "Battery lasts forever." },
    ],
  },

  {
    id: "2",
    name: "Nebula Smartwatch",
    price: 199,
    quantity: 15,
    description: "Minimal smartwatch with health tracking and OLED display.",
    details: "Heart rate • Sleep • GPS",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    ],
    seller: {
      name: "Nebula Tech",
      address: "Mumbai, India",
      contact: "+91 99887 11223",
    },
    likes: 88,
    reviews: [
      { user: "Rahul", rating: 4, comment: "Clean UI, smooth performance." },
    ],
  },

  {
    id: "3",
    name: "Orbit Mirrorless Camera",
    price: 499,
    quantity: 8,
    description: "Compact mirrorless camera for creators.",
    details: "24MP • 4K • WiFi",
    images: [
      "https://images.unsplash.com/photo-1519183071298-a2962eadcdb2",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    ],
    seller: {
      name: "Photon Labs",
      address: "Delhi, India",
      contact: "+91 90000 11111",
    },
    likes: 210,
    reviews: [{ user: "Neha", rating: 5, comment: "Perfect for YouTube." }],
  },

  {
    id: "4",
    name: "Nova Mechanical Keyboard",
    price: 129,
    quantity: 30,
    description: "RGB mechanical keyboard with hot-swap switches.",
    details: "Gateron Red • USB-C • Aluminum body",
    images: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3"],
    seller: {
      name: "KeySmith",
      address: "Pune, India",
      contact: "+91 98888 33322",
    },
    likes: 65,
    reviews: [{ user: "Arjun", rating: 4, comment: "Great typing feel." }],
  },

  {
    id: "5",
    name: "Pulse Fitness Band",
    price: 79,
    quantity: 50,
    description: "Lightweight fitness tracker.",
    details: "Steps • Calories • Sleep",
    images: ["https://images.unsplash.com/photo-1576243345690-4e4b79b63288"],
    seller: {
      name: "Pulse Wear",
      address: "Hyderabad, India",
      contact: "+91 95555 22334",
    },
    likes: 43,
    reviews: [],
  },

  {
    id: "6",
    name: "Halo Desk Lamp",
    price: 59,
    quantity: 40,
    description: "Minimal LED desk lamp.",
    details: "Touch control • Warm light",
    images: ["https://images.unsplash.com/photo-1507473885765-e6ed057f782c"],
    seller: {
      name: "GlowWorks",
      address: "Chennai, India",
      contact: "+91 96666 77889",
    },
    likes: 31,
    reviews: [],
  },

  {
    id: "7",
    name: "Atlas Backpack",
    price: 89,
    quantity: 25,
    description: "Urban backpack for laptops and travel.",
    details: "Water resistant • 20L",
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62"],
    seller: {
      name: "Atlas Gear",
      address: "Kolkata, India",
      contact: "+91 94444 11100",
    },
    likes: 77,
    reviews: [],
  },

  {
    id: "8",
    name: "Echo Bluetooth Speaker",
    price: 99,
    quantity: 18,
    description: "Portable speaker with deep bass.",
    details: "12h playtime • IPX5",
    images: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1"],
    seller: {
      name: "Echo Audio",
      address: "Ahmedabad, India",
      contact: "+91 93333 22211",
    },
    likes: 56,
    reviews: [],
  },

  {
    id: "9",
    name: "Zen Ceramic Mug",
    price: 19,
    quantity: 100,
    description: "Minimal handmade ceramic mug.",
    details: "350ml • Matte finish",
    images: ["https://images.unsplash.com/photo-1517685352821-92cf88aee5a5"],
    seller: {
      name: "ZenCraft",
      address: "Jaipur, India",
      contact: "+91 91111 55566",
    },
    likes: 22,
    reviews: [],
  },

  {
    id: "10",
    name: "Vertex Phone Stand",
    price: 25,
    quantity: 60,
    description: "Aluminum adjustable phone stand.",
    details: "Foldable • Anti-slip",
    images: ["https://images.unsplash.com/photo-1583394838336-acd977736f90"],
    seller: {
      name: "Vertex Labs",
      address: "Surat, India",
      contact: "+91 92222 33445",
    },
    likes: 19,
    reviews: [],
  },
];
