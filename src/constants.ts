/**
 * constants.ts
 * Shared data for the IMB HOMES website
 */

import { 
  Home, 
  Briefcase, 
  Armchair, 
  Maximize as Blinds, 
  Lightbulb, 
  Layout, 
  CheckCircle, 
  Clock, 
  PenTool, 
  ShoppingBag,
  Gem,
  UserCheck
} from 'lucide-react';

export const WHATSAPP_NUMBER = "2348000000000"; // Placeholder, using a valid format
export const CONTACT_EMAIL = "info@imbhomes.com";
export const OFFICE_LOCATION = "Port Harcourt, Nigeria";

export const NAVIGATION_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Products', href: '/products' },
  { name: 'Contact', href: '/contact' },
];

export const SERVICES = [
  {
    title: "Residential Interior Design",
    description: "Tailored luxury living spaces that reflect your personality and comfort needs.",
    icon: Home,
  },
  {
    title: "Office & Commercial Design",
    description: "Professional environments designed to boost productivity and brand image.",
    icon: Briefcase,
  },
  {
    title: "Furniture Sourcing",
    description: "Access to premium international and local furniture makers for exclusive pieces.",
    icon: Armchair,
  },
  {
    title: "Curtains & Blinds Installation",
    description: "High-quality window treatments for privacy, light control, and elegance.",
    icon: Blinds,
  },
  {
    title: "Wall Panels & TV Console Walls",
    description: "Modern architectural wall features including fluted panels and luxury finishes.",
    icon: Layout,
  },
  {
    title: "POP Ceiling Design",
    description: "Expertly crafted ceiling solutions with integrated ambient lighting pathways.",
    icon: PenTool,
  },
  {
    title: "Lighting Design & Installation",
    description: "Strategic lighting setups that enhance the mood and beauty of your space.",
    icon: Lightbulb,
  },
  {
    title: "Full Renovation Supervision",
    description: "End-to-end management of your space transformation from concept to finishing.",
    icon: CheckCircle,
  },
  {
    title: "Space Planning",
    description: "Optimizing layouts for functionality while maintaining aesthetic flow.",
    icon: Layout,
  },
  {
    title: "Free Interior Consultation",
    description: "Expert advice on colors, materials, and design concepts for your property.",
    icon: UserCheck,
  },
  {
    title: "Wallpaper Installation",
    description: "Wide range of premium textured and patterned wallpaper applications.",
    icon: Layout,
  },
  {
    title: "Wardrobe Design & Installation",
    description: "Custom storage solutions that combine organizational efficiency with luxury style.",
    icon: ShoppingBag,
  }
];

export const WORK_STEPS = [
  { step: "Step 1", title: "Book free consultation", description: "Talk to us about your vision and needs for your space." },
  { step: "Step 2", title: "Space assessment and planning", description: "We visit your location for measurements and feasibility check." },
  { step: "Step 3", title: "Design concept creation", description: "We present a mood board and layout plans for your approval." },
  { step: "Step 4", title: "Material sourcing and execution", description: "Procurement of quality materials and on-site works begin." },
  { step: "Step 5", title: "Final styling and delivery", description: "The finishing touches are applied and your space is ready." }
];

export const WHY_CHOOSE_US = [
  "Free consultation before project start",
  "Professional supervision from concept to completion",
  "Access to quality furniture and materials sourcing",
  "Reliable delivery timelines",
  "Clean finishing and attention to detail",
  "Based in Port Harcourt serving residential and office clients"
];

export const PORTFOLIO = [
  { title: "Luxury living rooms", image: "https://picsum.photos/seed/living/800/600" },
  { title: "Modern bedrooms", image: "https://picsum.photos/seed/bedroom/800/600" },
  { title: "Office interiors", image: "https://picsum.photos/seed/office/800/600" },
  { title: "TV console wall panels", image: "https://picsum.photos/seed/console/800/600" },
  { title: "POP ceilings", image: "https://picsum.photos/seed/ceiling/800/600" },
  { title: "Curtain installations", image: "https://picsum.photos/seed/curtains/800/600" },
];

export const TRANSFORMATIONS = [
  {
    title: "Living Room Upgrade",
    description: "From empty plain walls to luxury wall panels with ambient lighting and premium finishing",
    before: "https://picsum.photos/seed/lr-before/800/600?grayscale",
    after: "https://picsum.photos/seed/lr-after/800/600"
  },
  {
    title: "Bedroom Upgrade",
    description: "From basic sleeping space to warm elegant relaxation environment",
    before: "https://picsum.photos/seed/br-before/800/600?grayscale",
    after: "https://picsum.photos/seed/br-after/800/600"
  },
  {
    title: "Office Upgrade",
    description: "From simple workspace to professional modern office interior",
    before: "https://picsum.photos/seed/off-before/800/600?grayscale",
    after: "https://picsum.photos/seed/off-after/800/600"
  }
];

export const PRODUCTS = [
  { id: 1, name: "Luxury Sofas", description: "Premium velvet and leather seating.", image: "https://picsum.photos/seed/sofa/600/600" },
  { id: 2, name: "Modern Beds", description: "Upholstered frames with ergonomic support.", image: "https://picsum.photos/seed/bed/600/600" },
  { id: 3, name: "Dining Table Sets", description: "Elegant stone and wood finishes.", image: "https://picsum.photos/seed/dining/600/600" },
  { id: 4, name: "Curtains", description: "High-grade blackout and sheer fabrics.", image: "https://picsum.photos/seed/curtain-p/600/600" },
  { id: 5, name: "Wallpapers", description: "Textured and luxury pattern rolls.", image: "https://picsum.photos/seed/wallpaper/600/600" },
  { id: 6, name: "Pendant Lighting", description: "Modern drop lights for focal points.", image: "https://picsum.photos/seed/light/600/600" },
  { id: 7, name: "Center Tables", description: "Marble and gold accent pieces.", image: "https://picsum.photos/seed/ctable/600/600" },
  { id: 8, name: "TV Console Panels", description: "Custom wall-mounted media units.", image: "https://picsum.photos/seed/tv-p/600/600" },
  { id: 9, name: "Wardrobes", description: "Built-in luxury storage solutions.", image: "https://picsum.photos/seed/wardrobe/600/600" },
  { id: 10, name: "Decor Accessories", description: "Vases, sculptures, and finishing touches.", image: "https://picsum.photos/seed/decor/600/600" },
  { id: 11, name: "Coffee Tables", description: "Contemporary minimalist designs.", image: "https://picsum.photos/seed/coffee/600/600" },
  { id: 12, name: "Accent Chairs", description: "Statement pieces for any room.", image: "https://picsum.photos/seed/chair/600/600" },
  { id: 13, name: "Luxury Rugs", description: "Hand-woven and premium area rugs.", image: "https://picsum.photos/seed/rug/600/600" },
  { id: 14, name: "Bedside Tables", description: "Matching drawers for bedroom suites.", image: "https://picsum.photos/seed/bedside/600/600" },
  { id: 15, name: "Office Chairs", description: "Ergonomic luxury for productivity.", image: "https://picsum.photos/seed/offchair/600/600" },
  { id: 16, name: "Reception Sofas", description: "Welcoming seating for corporate spaces.", image: "https://picsum.photos/seed/recp/600/600" },
];
