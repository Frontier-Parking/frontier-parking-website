export const LOCATIONS = [
  {
    slug: "east-campus",
    name: "East Campus",
    neighborhood: "East Neighborhood",
    shortDescription: "Steps from the heart of campus life — dorms, dining, and classes.",
    description:
      "Our East Campus lots are among the closest options to central campus. Ideal for students living in the East Neighborhood or taking classes in Wells Hall, the International Center, or the Broad College of Business. Walk to class in minutes without the hassle of campus parking permits.",
    distance: "3–5 min walk to central campus",
    features: [
      "24/7 gated access",
      "Well-lit and monitored",
      "Closest lots to central campus",
      "Easy access to Grand River Ave",
    ],
    available: true,
    mapNote: "Located off Bogue Street, east of campus",
  },
  {
    slug: "brody-neighborhood",
    name: "Brody Neighborhood",
    neighborhood: "Brody Complex",
    shortDescription: "Convenient parking near Brody Hall and the south side of campus.",
    description:
      "Perfect for students in the Brody Neighborhood or anyone with classes on the south side of campus. These lots offer quick access to Brody Hall, the IM Sports buildings, and the surrounding residence halls. A reliable option if you want your car close without paying for premium on-campus permits.",
    distance: "4–7 min walk to Brody Complex",
    features: [
      "24/7 access",
      "Close to Brody dining and residence halls",
      "Paved and well-maintained",
      "Affordable semester and yearly rates",
    ],
    available: true,
    mapNote: "South of Shaw Lane, near Brody Complex",
  },
  {
    slug: "north-neighborhood",
    name: "North Neighborhood",
    neighborhood: "North Campus",
    shortDescription: "Great for engineering, natural science, and north-side dorms.",
    description:
      "Our North Neighborhood lots are ideal for students living in North Campus housing or studying in the College of Engineering, Lyman Briggs, or the natural science buildings. With easy access to Shaw Lane and Farm Lane, you can get to your car quickly after class or head off campus whenever you need to.",
    distance: "5–8 min walk to Engineering Building",
    features: [
      "24/7 access with keycard entry",
      "Near engineering and science buildings",
      "Quick access to Farm Lane",
      "Snow-cleared in winter",
    ],
    available: true,
    mapNote: "North of Shaw Lane, near Farm Lane",
  },
  {
    slug: "south-neighborhood",
    name: "South Neighborhood",
    neighborhood: "South Campus",
    shortDescription: "Close to Spartan Stadium, Akers, and south-side housing.",
    description:
      "These lots serve students in the South Neighborhood and anyone who wants convenient parking near Spartan Stadium, Akers Hall, or the south side of campus. A short walk or bike ride to most campus destinations, these spots fill up fast because of their balance of price and proximity.",
    distance: "6–10 min walk to Spartan Stadium",
    features: [
      "24/7 lot access",
      "Near Akers and Holmes halls",
      "Quick access to Harrison Road",
      "Bike-friendly routes to campus",
    ],
    available: true,
    mapNote: "South of Mt. Hope Road, near Harrison",
  },
] as const;

export const PRICING = {
  semester: {
    name: "Semester Pass",
    price: 345,
    period: "per semester",
    description: "Perfect for one semester of worry-free parking near campus.",
    features: [
      "Full semester access (Aug–Dec or Jan–May)",
      "24/7 lot access",
      "Guaranteed reserved spot",
      "No daily or hourly limits",
      "Come and go as you please",
    ],
  },
  year: {
    name: "Full-Year Pass",
    price: 595,
    period: "per year",
    description: "The best value — park all year without thinking about it.",
    features: [
      "Full academic year (Aug–May)",
      "24/7 lot access",
      "Guaranteed reserved spot",
      "No daily or hourly limits",
      "Come and go as you please",
      "Save over $90 vs. two semester passes",
    ],
    popular: true,
  },
} as const;

export const TESTIMONIALS = [
  {
    name: "Jordan M.",
    year: "Sophomore, James Madison College",
    quote:
      "I brought my car to MSU as a freshman and had nowhere to put it. Frontier Parking literally saved me. I just park and forget about it — no tickets, no stress.",
  },
  {
    name: "Priya K.",
    year: "Freshman, Lyman Briggs",
    quote:
      "My parents felt way better knowing I had a legit parking spot near campus. The signup was super easy and I've had zero issues all semester.",
  },
  {
    name: "Marcus T.",
    year: "Junior, Broad College of Business",
    quote:
      "I used to circle around looking for street parking and got two tickets in one month. Frontier was the obvious move. Totally worth it.",
  },
  {
    name: "Sarah L.",
    year: "Parent",
    quote:
      "As a parent, I just wanted something safe and reliable for my daughter. Frontier Parking was straightforward to set up and gave us peace of mind.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Is this 24/7 access?",
    answer:
      "Yes. Once you have a pass, you can access your lot any time — day or night, weekdays or weekends. There are no time restrictions.",
  },
  {
    question: "Is this long-term parking or hourly parking?",
    answer:
      "This is long-term parking only. We sell semester passes and full-year passes designed for students who need a reliable place to keep their car during the school year. We do not offer daily or hourly parking.",
  },
  {
    question: "Can I come and go whenever I want?",
    answer:
      "Absolutely. Your pass gives you unlimited in-and-out access. Use your car whenever you need to — groceries, trips home, late-night food runs — and your spot is always there when you get back.",
  },
  {
    question: "How close are the lots to campus?",
    answer:
      "It depends on the location. Our closest lots are a 3–5 minute walk from central campus. Others are a 5–10 minute walk or a quick bike ride. Check our Locations page for specifics.",
  },
  {
    question: "What happens if a lot fills up?",
    answer:
      "Spots are limited and we cap each lot to avoid overcrowding. If your preferred location is full, we'll help you find the next best option or add you to the waitlist.",
  },
  {
    question: "Is my parking spot guaranteed after I reserve?",
    answer:
      "Yes. Once you've completed your reservation and payment, your spot is secured for the duration of your pass. No surprises.",
  },
  {
    question: "What if I need help or have an issue?",
    answer:
      "Reach out to us anytime through our contact page or email. We're a small team that actually responds — usually within a few hours during business days.",
  },
  {
    question: "Can freshmen use Frontier Parking?",
    answer:
      "Yes — in fact, most of our customers are freshmen. MSU typically doesn't allow freshmen to buy on-campus parking permits, so Frontier Parking is built specifically to fill that gap.",
  },
  {
    question: "Do I need a parking permit from MSU?",
    answer:
      "No. Frontier Parking lots are off-campus private lots. You do not need an MSU parking permit to use them.",
  },
  {
    question: "Is the pricing the same for every lot?",
    answer:
      "Pricing may vary slightly depending on the location and proximity to campus. Check the pricing section on each location page for the most accurate info.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Locations", href: "/locations" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const PASS_OPTIONS = [
  {
    id: "semester-fall",
    label: "Fall Semester (Aug – Dec)",
    price: 345,
    type: "semester" as const,
  },
  {
    id: "semester-spring",
    label: "Spring Semester (Jan – May)",
    price: 345,
    type: "semester" as const,
  },
  {
    id: "full-year",
    label: "Full Year (Aug – May)",
    price: 595,
    type: "year" as const,
    badge: "Save $95",
  },
] as const;
