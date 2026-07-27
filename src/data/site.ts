import {
  Accessibility,
  Building2,
  Cloud,
  Compass,
  GraduationCap,
  Hotel,
  Landmark,
  Layers,
  Map,
  Plane,
  QrCode,
  Route,
  ScanLine,
  Scale,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Factory,
  Presentation,
  Palette,
  Smartphone,
  Workflow,
} from "lucide-react";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Solutions", to: "/solutions" },
  { label: "Technology", to: "/technology" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const industries = [
  {
    name: "Hospitals",
    icon: Stethoscope,
    blurb: "Guide patients from entrance to department without adding pressure to front-desk staff.",
  },
  {
    name: "Universities",
    icon: GraduationCap,
    blurb: "Help new students and visitors find lecture halls, labs and admin blocks across campus.",
  },
  {
    name: "Corporate Offices",
    icon: Building2,
    blurb: "Welcome guests and hybrid teams with clear routes to meeting rooms and desks.",
  },
  {
    name: "Shopping Centres",
    icon: ShoppingBag,
    blurb: "Turn directories into live routes toward stores, amenities and parking levels.",
  },
  {
    name: "Airports",
    icon: Plane,
    blurb: "Support travellers moving between check-in, gates, transfers and services.",
  },
  {
    name: "Museums",
    icon: Palette,
    blurb: "Offer guided routes through galleries while keeping the experience calm and simple.",
  },
  {
    name: "Government Buildings",
    icon: Landmark,
    blurb: "Direct citizens to the right counter or office on their first attempt.",
  },
  {
    name: "Hotels",
    icon: Hotel,
    blurb: "Point guests to rooms, ballrooms and facilities the moment they arrive.",
  },
  {
    name: "Convention Centres",
    icon: Presentation,
    blurb: "Reconfigure destinations per event and publish new routes in minutes.",
  },
  {
    name: "Factories",
    icon: Factory,
    blurb: "Route contractors and visitors along approved, safety-aware paths.",
  },
] as const;

export const platformFeatures = [
  {
    title: "No app installation",
    icon: Smartphone,
    body: "Navigation opens in the mobile browser. Nothing to download, nothing to update.",
  },
  {
    title: "AI-powered routing",
    icon: Route,
    body: "Routing logic adapts to layout, floor changes and destination context.",
  },
  {
    title: "Step-by-step guidance",
    icon: Compass,
    body: "Clear, sequential directions designed to be understood at a glance while walking.",
  },
  {
    title: "QR-enabled entry points",
    icon: QrCode,
    body: "Placed at entrances, lifts and lobbies so any point can become a starting point.",
  },
  {
    title: "Multiple building types",
    icon: Layers,
    body: "One platform model that adapts to hospitals, campuses, terminals and offices.",
  },
  {
    title: "Designed for accessibility",
    icon: Accessibility,
    body: "Legible typography, high contrast and route options that consider step-free travel.",
  },
] as const;

export const techPillars = [
  {
    title: "AI-powered routing",
    icon: Sparkles,
    body: "A routing engine that interprets building structure and returns the most sensible path.",
  },
  {
    title: "Smart indoor maps",
    icon: Map,
    body: "Floor plans are converted into structured, navigable digital maps.",
  },
  {
    title: "Browser-based navigation",
    icon: Smartphone,
    body: "Delivered over the web so it works across devices without install friction.",
  },
  {
    title: "QR-enabled wayfinding",
    icon: ScanLine,
    body: "Physical anchors connect a real-world location to a digital starting point.",
  },
  {
    title: "Cloud-ready architecture",
    icon: Cloud,
    body: "Built to be hosted and managed centrally, with updates published instantly.",
  },
  {
    title: "Scalable platform",
    icon: Workflow,
    body: "Designed from the start for multiple buildings, floors and destination sets.",
  },
] as const;

export const roadmap = [
  {
    stage: "Concept",
    status: "Complete",
    body: "Problem research and product definition for browser-first indoor wayfinding.",
  },
  {
    stage: "Prototype",
    status: "Current",
    body: "Building and refining the core mapping, routing and QR entry-point experience.",
  },
  {
    stage: "Pilot Deployments",
    status: "Next",
    body: "Working with a small number of partner buildings in real conditions.",
  },
  {
    stage: "Enterprise Launch",
    status: "Planned",
    body: "Multi-building rollouts with administration, configuration and support workflows.",
  },
  {
    stage: "Smart Building Platform",
    status: "Vision",
    body: "Indoor navigation as one layer of a broader connected-building experience.",
  },
] as const;

export const observations = [
  "Visitors often rely on staff just to find departments.",
  "Indoor navigation remains an overlooked challenge.",
  "Organizations are looking for smarter visitor experiences.",
  "Static signage rarely survives a building's next reconfiguration.",
  "Accessibility needs are usually handled by asking someone, not by signage.",
  "Teams want a solution that does not require visitors to install anything.",
] as const;

export const faqs = [
  {
    q: "Is NavAIgator available today?",
    a: "NavAIgator is an early-stage product. We are refining the prototype and preparing for pilot deployments with partner organizations.",
  },
  {
    q: "Do visitors need to install an app?",
    a: "No. Navigation is delivered in the mobile browser after scanning a QR code, so there is nothing to download.",
  },
  {
    q: "What do you need from a building to get started?",
    a: "Floor plans and a list of the destinations that matter most to visitors. From there we structure the map and configure routing.",
  },
  {
    q: "Which buildings are the best fit for a pilot?",
    a: "Buildings where people frequently get lost and staff spend time giving directions — hospitals, universities, large public institutions and campuses.",
  },
  {
    q: "How is accessibility considered?",
    a: "Accessibility is a design priority: readable interfaces, strong contrast and route logic that can account for step-free travel where a building supports it.",
  },
  {
    q: "What does a pilot collaboration involve?",
    a: "A scoped deployment in one part of a building, close feedback loops with your team, and shared learning about what real visitors need.",
  },
] as const;

export const legalIcon = Scale;