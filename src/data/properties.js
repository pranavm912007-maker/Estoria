
const properties = [
  {
    id: "01",
    tourId: "glass-pavilion",
    name: "The Glass Pavilion",
    type: "LUXURY BUNGALOW",
    location: "Pune, Maharashtra",
    price: "₹4.8 Cr",
    priceValue: 48000000,
    beds: 4,
    baths: 5,
    area: "4,200 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",
    ],
    featured: true,
    description:
      "A contemporary luxury residence where modern architecture meets elegant living. The Glass Pavilion brings together open spaces, refined interiors and a seamless connection with its surroundings.",
    highlights: [
      "Contemporary architectural design",
      "Spacious living areas",
      "Elegant modern interiors",
      "Landscaped outdoor spaces",
    ],
  },
  {
    id: "02",
    tourId: "azure-heights",
    name: "Azure Heights",
    type: "MODERN VILLA",
    location: "Lonavala, Maharashtra",
    price: "₹6.2 Cr",
    priceValue: 62000000,
    beds: 5,
    baths: 6,
    area: "5,800 sq.ft",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
    ],
    description:
      "A striking modern villa designed around space, comfort and contemporary architecture. Azure Heights offers an elegant residential experience in the scenic surroundings of Lonavala.",
    highlights: [
      "Modern villa architecture",
      "Spacious five-bedroom layout",
      "Contemporary interiors",
      "Garden and pool experience",
    ],
  },
  {
    id: "03",
    tourId: "urban-residence",
    name: "The Urban Residence",
    type: "PREMIUM APARTMENT",
    location: "Mumbai, Maharashtra",
    price: "₹2.1 Cr",
    priceValue: 21000000,
    beds: 3,
    baths: 3,
    area: "1,850 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
    ],
    description:
      "A sophisticated urban residence combining contemporary interiors with thoughtfully planned living spaces. Created for comfortable city living.",
    highlights: [
      "Premium apartment design",
      "Three-bedroom layout",
      "Contemporary living spaces",
      "Thoughtfully planned interiors",
    ],
  },
  {
    id: "04",
    tourId: "skyline-penthouse",
    name: "Skyline Penthouse",
    type: "LUXURY PENTHOUSE",
    location: "Pune, Maharashtra",
    price: "₹8.5 Cr",
    priceValue: 85000000,
    beds: 4,
    baths: 4,
    area: "3,600 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90",
    ],
    description:
      "An exclusive penthouse concept featuring refined interiors, expansive living spaces and a contemporary architectural character above the city.",
    highlights: [
      "Exclusive penthouse design",
      "Four-bedroom layout",
      "Premium interior finishes",
      "Expansive living spaces",
    ],
  },
  {
    id: "05",
    tourId: "countryside-estate",
    name: "The Countryside Estate",
    type: "MODERN FARMHOUSE",
    location: "Karjat, Maharashtra",
    price: "₹3.6 Cr",
    priceValue: 36000000,
    beds: 4,
    baths: 4,
    area: "6,000 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1800&q=90",
    ],
    description:
      "A modern farmhouse concept that brings together generous spaces, contemporary design and a peaceful countryside setting.",
    highlights: [
      "Modern farmhouse architecture",
      "Large four-bedroom layout",
      "Expansive property space",
      "Indoor and outdoor living",
    ],
  },
];

export default properties;
