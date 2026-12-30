import type { Product } from "@/components/shared/ProductCard";

// Mock data for the shop page UI, shaped like the real API response
// (price/discounted_price as strings, like Postgres DECIMAL).
// Integration: replace this import in app/(main)/shop/page.tsx with
// the real getProducts call — nothing else needs to change shape.
export const mockProducts: Product[] = [
  {
    id: "mock-1",
    name: "Wireless Headphones",
    description:
      "Over-ear wireless headphones with immersive sound, noise isolation, and long-lasting battery life.",
    category_id: "audio",
    category: "Audio",
    price: "52000.00",
    discounted_price: "45000.00",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80",
    stock: 25,
    published: true,
    featured: true,
    created_at: "2026-11-20T10:00:00.000Z",
  },
  {
    id: "mock-2",
    name: "Smart Watch Series 5",
    description:
      "Fitness tracking, notifications, and a bright always-on display in a slim aluminium case.",
    category_id: "wearables",
    category: "Wearables",
    price: "65000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80",
    stock: 18,
    published: true,
    featured: true,
    created_at: "2026-12-10T10:00:00.000Z",
  },
  {
    id: "mock-3",
    name: "Wireless Earbuds",
    description:
      "Compact true-wireless earbuds with clear calls, punchy bass, and a pocketable charging case.",
    category_id: "audio",
    category: "Audio",
    price: "34000.00",
    discounted_price: "28000.00",
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80",
    stock: 40,
    published: true,
    featured: false,
    created_at: "2026-12-18T10:00:00.000Z",
  },
  {
    id: "mock-4",
    name: "Mechanical Keyboard",
    description:
      "Tactile mechanical switches, aluminium frame, and per-key backlighting for work and play.",
    category_id: "computer-accessories",
    category: "Computer Accessories",
    price: "55000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
    stock: 12,
    published: true,
    featured: false,
    created_at: "2026-10-05T10:00:00.000Z",
  },
  {
    id: "mock-5",
    name: "Precision Gaming Mouse",
    description:
      "High-DPI optical sensor, lightweight shell, and programmable buttons for competitive play.",
    category_id: "gaming",
    category: "Gaming",
    price: "32000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80",
    stock: 30,
    published: true,
    featured: false,
    created_at: "2026-12-22T10:00:00.000Z",
  },
  {
    id: "mock-6",
    name: "7-in-1 USB-C Hub",
    description:
      "HDMI, USB-A, SD card, and 100W pass-through charging in one pocketable aluminium hub.",
    category_id: "computer-accessories",
    category: "Computer Accessories",
    price: "24500.00",
    discounted_price: "19900.00",
    image:
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80",
    stock: 6,
    published: true,
    featured: false,
    created_at: "2026-09-14T10:00:00.000Z",
  },
  {
    id: "mock-7",
    name: "Fast Power Bank 20000mAh",
    description:
      "22.5W fast charging, USB-C in and out, and enough capacity for four full phone charges.",
    category_id: "power-charging",
    category: "Power & Charging",
    price: "21000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80",
    stock: 55,
    published: true,
    featured: true,
    created_at: "2026-08-30T10:00:00.000Z",
  },
  {
    id: "mock-8",
    name: "Studio Headphones",
    description:
      "Flat studio tuning, plush ear cushions, and a detachable coiled cable for creators.",
    category_id: "audio",
    category: "Audio",
    price: "78000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    stock: 9,
    published: true,
    featured: true,
    created_at: "2026-07-19T10:00:00.000Z",
  },
  {
    id: "mock-9",
    name: "Minimalist Watch",
    description:
      "Clean analogue face, leather strap, and Japanese movement for everyday wear.",
    category_id: "wearables",
    category: "Wearables",
    price: "42000.00",
    discounted_price: "36000.00",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    stock: 14,
    published: true,
    featured: false,
    created_at: "2026-11-02T10:00:00.000Z",
  },
  {
    id: "mock-10",
    name: "Bluetooth Speaker",
    description:
      "Room-filling 360 sound, IPX7 waterproofing, and 18 hours of playtime per charge.",
    category_id: "audio",
    category: "Audio",
    price: "38500.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80",
    stock: 0,
    published: true,
    featured: false,
    created_at: "2026-06-11T10:00:00.000Z",
  },
  {
    id: "mock-11",
    name: "Laptop Backpack",
    description:
      "Padded 15-inch laptop sleeve, water-resistant shell, and organised tech pockets.",
    category_id: "bags",
    category: "Bags",
    price: "29000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    stock: 22,
    published: true,
    featured: false,
    created_at: "2026-12-05T10:00:00.000Z",
  },
  {
    id: "mock-12",
    name: "Wireless Controller",
    description:
      "Low-latency wireless, hall-effect sticks, and remappable back buttons.",
    category_id: "gaming",
    category: "Gaming",
    price: "47000.00",
    discounted_price: "41500.00",
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80",
    stock: 16,
    published: true,
    featured: true,
    created_at: "2026-12-15T10:00:00.000Z",
  },
  {
    id: "mock-13",
    name: "Ultrabook Laptop 14",
    description:
      "14-inch 2.8K display, 16GB RAM, and all-day battery in a 1.3kg aluminium body.",
    category_id: "computer-accessories",
    category: "Computer Accessories",
    price: "685000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    stock: 4,
    published: true,
    featured: true,
    created_at: "2026-05-25T10:00:00.000Z",
  },
  {
    id: "mock-14",
    name: "Braided USB-C Cable 2m",
    description:
      "100W-rated braided cable with aluminium connectors, built to survive daily bends.",
    category_id: "power-charging",
    category: "Power & Charging",
    price: "6500.00",
    discounted_price: "5000.00",
    image:
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80",
    stock: 120,
    published: true,
    featured: false,
    created_at: "2026-04-08T10:00:00.000Z",
  },
  {
    id: "mock-15",
    name: "Fitness Tracker Band",
    description:
      "Heart-rate, sleep, and SpO2 tracking with a 14-day battery and 5ATM water resistance.",
    category_id: "wearables",
    category: "Wearables",
    price: "18500.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=900&q=80",
    stock: 38,
    published: true,
    featured: false,
    created_at: "2026-12-20T10:00:00.000Z",
  },
  {
    id: "mock-16",
    name: "Desk Organiser Tray",
    description:
      "Keep cables, drives, and everyday carry tidy in a weighted matte tray.",
    category_id: "accessories",
    category: "Accessories",
    price: "12000.00",
    discounted_price: null,
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80",
    stock: 27,
    published: true,
    featured: false,
    created_at: "2026-03-16T10:00:00.000Z",
  },
];
