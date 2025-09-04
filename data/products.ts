import { Product } from "@/contexts/CartContext";

const faucetFeatured = "/faucet.png";
const toiletFeatured = "/toilet.png";
const sinkFeatured = "/basin.png";

export interface ProductSpecification {
  name: string;
  options: { value: string; label: string; priceModifier?: number }[];
}

export interface ProductDetails {
  overview: string;
  specifications: { [key: string]: string };
  installation: string;
  warranty: string;
}

export interface ExtendedProduct extends Product {
  images: string[];
  specifications: ProductSpecification[];
  details: ProductDetails;
  basePrice: number;
}

export const products: ExtendedProduct[] = [
  {
    id: "1",
    name: "Chrome Basin Faucet",
    price: 149.99,
    basePrice: 149.99,
    image: faucetFeatured,
    images: [faucetFeatured, faucetFeatured, faucetFeatured, faucetFeatured],
    category: "Taps",
    description:
      "Premium chrome-finished basin faucet with ceramic disc technology for smooth operation and long-lasting performance.",
    specifications: [
      {
        name: "Finish",
        options: [
          { value: "chrome", label: "Chrome" },
          {
            value: "brushed_nickel",
            label: "Brushed Nickel",
            priceModifier: 30,
          },
          { value: "matte_black", label: "Matte Black", priceModifier: 50 },
        ],
      },
      {
        name: "Handle Type",
        options: [
          { value: "single", label: "Single Handle" },
          { value: "dual", label: "Dual Handle", priceModifier: 25 },
        ],
      },
    ],
    details: {
      overview:
        "This premium basin faucet combines elegant design with superior functionality. Crafted with ceramic disc technology, it ensures smooth operation and exceptional durability. The contemporary styling complements any modern bathroom design.",
      specifications: {
        Material: "Solid Brass Construction",
        "Flow Rate": "1.2 GPM",
        Mounting: "Single Hole",
        Cartridge: "Ceramic Disc",
        Warranty: "10 Years",
        Dimensions: '6.5" H x 5.2" W x 8.1" D',
      },
      installation:
        'Professional installation recommended. Includes all necessary mounting hardware and detailed installation guide. Standard 1/2" water supply connections required.',
      warranty:
        "Limited 10-year warranty covering manufacturing defects. Does not cover damage from misuse, normal wear, or improper installation.",
    },
  },
  {
    id: "2",
    name: "Modern Wall-Hung Toilet",
    price: 899.99,
    basePrice: 899.99,
    image: toiletFeatured,
    images: [toiletFeatured, toiletFeatured, toiletFeatured, toiletFeatured],
    category: "Toilets",
    description:
      "Contemporary wall-mounted toilet with dual-flush technology and soft-close seat. Space-saving design perfect for modern bathrooms.",
    specifications: [
      {
        name: "Bowl Shape",
        options: [
          { value: "elongated", label: "Elongated" },
          { value: "round", label: "Round", priceModifier: -50 },
        ],
      },
      {
        name: "Flush Type",
        options: [
          { value: "dual_flush", label: "Dual Flush" },
          { value: "single_flush", label: "Single Flush", priceModifier: -75 },
        ],
      },
    ],
    details: {
      overview:
        "Experience modern luxury with this sleek wall-hung toilet. The space-saving design creates a clean, minimalist look while making floor cleaning effortless. Advanced dual-flush technology provides water efficiency without compromising performance.",
      specifications: {
        Type: "Wall-Hung",
        "Bowl Shape": "Elongated",
        "Flush Volume": "0.8/1.28 GPF Dual Flush",
        "Rough-in": "12 inches",
        "Weight Capacity": "880 lbs",
        Dimensions: '21.7" L x 14.2" W x 15" H',
      },
      installation:
        "Requires in-wall carrier system (). Professional installation strongly recommended. Wall framing must support minimum 880 lbs.",
      warranty:
        "Limited 5-year warranty on ceramic components, 1-year on mechanical parts. Installation warranty separate through certified installer.",
    },
  },
  {
    id: "3",
    name: "Ceramic Wash Basin",
    price: 299.99,
    basePrice: 299.99,
    image: sinkFeatured,
    images: [sinkFeatured, sinkFeatured, sinkFeatured, sinkFeatured],
    category: "Wash basins",
    description:
      "Elegant ceramic wash basin with smooth finish and excellent durability. Perfect for both residential and commercial use.",
    specifications: [
      {
        name: "Size",
        options: [
          { value: "standard", label: 'Standard (24")' },
          { value: "large", label: 'Large (30")', priceModifier: 100 },
          { value: "compact", label: 'Compact (18")', priceModifier: -50 },
        ],
      },
      {
        name: "Mounting",
        options: [
          { value: "wall_mount", label: "Wall Mount" },
          { value: "pedestal", label: "Pedestal", priceModifier: 150 },
        ],
      },
    ],
    details: {
      overview:
        "This elegant ceramic wash basin offers timeless appeal with modern functionality. The high-quality ceramic construction ensures long-lasting beauty and easy maintenance. Perfect for creating a sophisticated bathroom environment.",
      specifications: {
        Material: "Vitreous China",
        "Faucet Holes": "1 or 3 Hole",
        Overflow: "Integrated",
        Installation: "Wall Mount or Pedestal",
        Weight: "45 lbs",
        "Basin Depth": "6.5 inches",
      },
      installation:
        "Can be installed as wall-mount or with pedestal base. Requires standard plumbing connections. Template and hardware included.",
      warranty:
        "Limited lifetime warranty against manufacturing defects in materials and workmanship under normal residential use.",
    },
  },
  {
    id: "4",
    name: "Luxury Shower Set",
    price: 449.99,
    basePrice: 449.99,
    image: faucetFeatured,
    images: [faucetFeatured, faucetFeatured, faucetFeatured, faucetFeatured],
    category: "Accessories",
    description:
      "Complete shower set with rainfall showerhead, hand shower, and thermostatic mixer. Premium brass construction with chrome finish.",
    specifications: [
      {
        name: "Finish",
        options: [
          { value: "chrome", label: "Chrome" },
          {
            value: "brushed_nickel",
            label: "Brushed Nickel",
            priceModifier: 75,
          },
          {
            value: "oil_rubbed_bronze",
            label: "Oil Rubbed Bronze",
            priceModifier: 100,
          },
        ],
      },
      {
        name: "Shower Head Size",
        options: [
          { value: "8_inch", label: "8 inch" },
          { value: "10_inch", label: "10 inch", priceModifier: 50 },
          { value: "12_inch", label: "12 inch", priceModifier: 100 },
        ],
      },
    ],
    details: {
      overview:
        "Transform your daily shower into a spa-like experience with this luxury shower set. Features both rainfall and handheld shower options with precise thermostatic control for the perfect temperature every time.",
      specifications: {
        Material: "Solid Brass",
        "Valve Type": "Thermostatic",
        "Flow Rate": "2.5 GPM",
        "Temperature Range": "68°F - 100°F",
        "Shower Head": "Rain + Handheld",
        Diverter: "3-Way",
      },
      installation:
        "Professional installation required. Includes all valves, trim, and mounting hardware. Requires access to plumbing behind wall.",
      warranty:
        "Limited 15-year warranty on valve, 5-year warranty on trim and shower heads. Thermostatic cartridge guaranteed for 10 years.",
    },
  },
  {
    id: "5",
    name: "Designer Bathroom Mirror",
    price: 199.99,
    basePrice: 199.99,
    image: sinkFeatured,
    images: [sinkFeatured, sinkFeatured, sinkFeatured, sinkFeatured],
    category: "Accessories",
    description:
      "LED-lit bathroom mirror with anti-fog coating and touch sensor. Energy-efficient and stylish addition to any bathroom.",
    specifications: [
      {
        name: "Size",
        options: [
          { value: "24x32", label: '24" x 32"' },
          { value: "30x40", label: '30" x 40"', priceModifier: 100 },
          { value: "36x48", label: '36" x 48"', priceModifier: 200 },
        ],
      },
      {
        name: "Frame",
        options: [
          { value: "frameless", label: "Frameless" },
          { value: "black_frame", label: "Black Frame", priceModifier: 50 },
        ],
      },
    ],
    details: {
      overview:
        "Illuminate your bathroom with this sophisticated LED mirror featuring advanced anti-fog technology and intuitive touch controls. The energy-efficient LED lighting provides perfect illumination for grooming tasks.",
      specifications: {
        "LED Type": "Cool White 6000K",
        Power: "24W",
        "IP Rating": "IP44",
        Defogger: "Built-in",
        "Switch Type": "Touch Sensor",
        Lifespan: "50,000 hours",
      },
      installation:
        "Wall mounting hardware included. Electrical connection required - professional installation recommended for hardwired option.",
      warranty:
        "Limited 3-year warranty on LED components and electronics, 5-year warranty on mirror and frame.",
    },
  },
  {
    id: "6",
    name: "Single Handle Kitchen Faucet",
    price: 179.99,
    basePrice: 179.99,
    image: faucetFeatured,
    images: [faucetFeatured, faucetFeatured, faucetFeatured, faucetFeatured],
    category: "Taps",
    description:
      "High-arc kitchen faucet with pull-down spray head and 360-degree swivel spout. Stainless steel construction with easy installation.",
    specifications: [
      {
        name: "Finish",
        options: [
          { value: "stainless", label: "Stainless Steel" },
          { value: "chrome", label: "Chrome", priceModifier: -20 },
          { value: "matte_black", label: "Matte Black", priceModifier: 40 },
        ],
      },
      {
        name: "Spray Options",
        options: [
          { value: "dual_function", label: "Dual Function" },
          {
            value: "three_function",
            label: "Three Function",
            priceModifier: 30,
          },
        ],
      },
    ],
    details: {
      overview:
        "This versatile kitchen faucet combines professional-grade performance with residential elegance. The pull-down spray head offers multiple functions while the high-arc design provides ample clearance for large pots and pans.",
      specifications: {
        Material: "Stainless Steel",
        "Spout Height": "15.75 inches",
        "Spout Reach": "9 inches",
        "Flow Rate": "1.8 GPM",
        Mounting: "Single Hole",
        "Hose Length": "68 inches",
      },
      installation:
        'DIY-friendly installation with quick-connect system. All mounting hardware and supply lines included. Standard 1/2" connections.',
      warranty:
        "Limited lifetime warranty against manufacturing defects. Professional installation recommended but not required for warranty coverage.",
    },
  },
  {
    id: "7",
    name: "Comfort Height Toilet",
    price: 649.99,
    basePrice: 649.99,
    image: toiletFeatured,
    images: [toiletFeatured, toiletFeatured, toiletFeatured, toiletFeatured],
    category: "Toilets",
    description:
      "ADA-compliant comfort height toilet with powerful flush system and water-saving technology. Elongated bowl for added comfort.",
    specifications: [
      {
        name: "Color",
        options: [
          { value: "white", label: "White" },
          { value: "biscuit", label: "Biscuit", priceModifier: 25 },
          { value: "almond", label: "Almond", priceModifier: 25 },
        ],
      },
      {
        name: "Seat Type",
        options: [
          { value: "standard", label: "Standard Seat" },
          { value: "soft_close", label: "Soft Close", priceModifier: 75 },
          { value: "heated", label: "Heated Seat", priceModifier: 200 },
        ],
      },
    ],
    details: {
      overview:
        "Experience superior comfort and performance with this ADA-compliant comfort height toilet. The elongated bowl and optimized flush system deliver both comfort and efficiency in one elegant package.",
      specifications: {
        Height: "17-19 inches (Comfort Height)",
        "Bowl Shape": "Elongated",
        "Flush Volume": "1.28 GPF",
        "Rough-in": "12 inches",
        "Trap Way": "2-1/8 inches",
        "Water Surface": '10" x 8"',
      },
      installation:
        'Standard installation with included wax ring and bolts. Professional installation recommended. Compatible with standard 12" rough-in.',
      warranty:
        "Limited 10-year warranty on china, 5-year warranty on mechanical components. Seat warranty varies by type selected.",
    },
  },
  {
    id: "8",
    name: "Undermount Sink",
    price: 249.99,
    basePrice: 249.99,
    image: sinkFeatured,
    images: [sinkFeatured, sinkFeatured, sinkFeatured, sinkFeatured],
    category: "Wash basins",
    description:
      "Sleek undermount bathroom sink made from high-quality ceramic. Easy to clean and maintain with timeless design.",
    specifications: [
      {
        name: "Shape",
        options: [
          { value: "oval", label: "Oval" },
          { value: "rectangular", label: "Rectangular", priceModifier: 30 },
          { value: "round", label: "Round", priceModifier: -25 },
        ],
      },
      {
        name: "Size",
        options: [
          { value: "standard", label: "Standard" },
          { value: "large", label: "Large", priceModifier: 75 },
          { value: "compact", label: "Compact", priceModifier: -40 },
        ],
      },
    ],
    details: {
      overview:
        "This sophisticated undermount sink creates a seamless countertop appearance while providing exceptional functionality. The high-quality ceramic construction ensures lasting beauty and easy maintenance.",
      specifications: {
        Material: "Vitreous China",
        Installation: "Undermount",
        Overflow: "Yes",
        "Faucet Holes": "None (Deck Mount)",
        "Basin Depth": "7 inches",
        "Exterior Dimensions": '19" L x 16" W',
      },
      installation:
        "Professional installation recommended for undermount configuration. Requires compatible countertop material and proper support structure.",
      warranty:
        "Limited lifetime warranty against manufacturing defects in materials and workmanship under normal residential use.",
    },
  },
];
