export const IMAGES = {
  // Hero — aerial view of outdoor parking lot
  hero: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1920&q=80&auto=format&fit=crop",
  heroAlt: "Aerial view of parking lot",

  // East Campus — classic brick university hall with green lawn
  eastCampus: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=800&q=80&auto=format&fit=crop",

  // Brody Neighborhood — university residence halls
  brody: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80&auto=format&fit=crop",

  // North Neighborhood — modern university building exterior
  north: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?w=800&q=80&auto=format&fit=crop",

  // South Neighborhood — campus grounds with trees and walkway
  south: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=800&q=80&auto=format&fit=crop",

  // CTA background — tree-lined campus walkway
  campus1: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=1920&q=80&auto=format&fit=crop",
} as const;

export const LOCATION_IMAGES = [
  IMAGES.eastCampus,
  IMAGES.brody,
  IMAGES.north,
  IMAGES.south,
] as const;
