/* ============================================================
   PRODUCT CATALOG DATA
   ============================================================ */

const PRODUCTS = [
  // FOOTBALL
  { id: 1, name: "ProStrike Match Football", category: "football", price: 1299, oldPrice: 1699, rating: 4.6, badge: "Bestseller", desc: "FIFA-spec size 5 match ball with textured grip panels for true flight and control." },
  { id: 2, name: "Thunderbolt Turf Boots", category: "football", price: 2499, oldPrice: 3199, rating: 4.4, badge: "New", desc: "Molded studs built for turf grip, lightweight synthetic upper for quick cuts." },
  { id: 3, name: "Goalkeeper Grip Gloves", category: "football", price: 899, oldPrice: 1199, rating: 4.3, badge: "", desc: "Latex palm gloves with wrist strap for maximum shot-stopping grip." },

  // BASKETBALL
  { id: 4, name: "SkyRim Indoor/Outdoor Ball", category: "basketball", price: 1099, oldPrice: 1399, rating: 4.7, badge: "Bestseller", desc: "Composite leather size 7 ball, deep channel grip for both court types." },
  { id: 5, name: "Crossover High-Top Sneakers", category: "basketball", price: 3299, oldPrice: 3999, rating: 4.5, badge: "New", desc: "Ankle-support high tops with responsive cushioning for explosive drives." },
  { id: 6, name: "Rim Master Portable Hoop", category: "basketball", price: 5499, oldPrice: 6999, rating: 4.2, badge: "", desc: "Height-adjustable portable hoop system with weighted base for stability." },

  // VOLLEYBALL
  { id: 7, name: "AeroSpike Match Volleyball", category: "volleyball", price: 899, oldPrice: 1199, rating: 4.5, badge: "Bestseller", desc: "Soft-touch microfiber cover, official size and weight for competitive play." },
  { id: 8, name: "NetGuard Knee Pads", category: "volleyball", price: 599, oldPrice: 799, rating: 4.3, badge: "", desc: "High-density foam padding for safe digs and floor defense." },
  { id: 9, name: "Court Grip Ankle Socks", category: "volleyball", price: 349, oldPrice: 449, rating: 4.1, badge: "", desc: "Cushioned sole with arch support, pack of 3 pairs." },

  // CRICKET
  { id: 10, name: "PowerWillow English Bat", category: "cricket", price: 4499, oldPrice: 5999, rating: 4.8, badge: "Bestseller", desc: "Grade-A English willow bat with mid-block profile for power hitting." },
  { id: 11, name: "RedSeam Leather Ball", category: "cricket", price: 449, oldPrice: 599, rating: 4.4, badge: "", desc: "Hand-stitched four-piece leather ball, tournament grade." },
  { id: 12, name: "Guard-Up Batting Pads", category: "cricket", price: 1799, oldPrice: 2299, rating: 4.3, badge: "New", desc: "Lightweight batting pads with triple-density protection." },
  { id: 13, name: "StumpKing Wicket Set", category: "cricket", price: 999, oldPrice: 1299, rating: 4.2, badge: "", desc: "Complete set of 3 stumps, 2 bails and carry bag." },

  // GYM EQUIPMENT
  { id: 14, name: "IronCore Adjustable Dumbbells", category: "gym", price: 3999, oldPrice: 4999, rating: 4.6, badge: "Bestseller", desc: "5-25kg adjustable pair with quick-lock plates, space-saving design." },
  { id: 15, name: "FlexBand Resistance Set", category: "gym", price: 699, oldPrice: 999, rating: 4.4, badge: "New", desc: "5-piece resistance band set with varying tension levels." },
  { id: 16, name: "CoreFit Yoga Mat", category: "gym", price: 799, oldPrice: 999, rating: 4.5, badge: "", desc: "6mm non-slip mat with carry strap, ideal for yoga and floor workouts." },
  { id: 17, name: "PowerBench Flat/Incline", category: "gym", price: 6999, oldPrice: 8999, rating: 4.3, badge: "", desc: "3-position adjustable bench, steel frame rated to 150kg." },

  // SHOES (general sports shoes / shocks)
  { id: 18, name: "SwiftRun Running Shoes", category: "shoes", price: 2199, oldPrice: 2799, rating: 4.5, badge: "Bestseller", desc: "Breathable mesh upper with shock-absorbing sole for daily training." },
  { id: 19, name: "TrailBlazer Trainers", category: "shoes", price: 2599, oldPrice: 3299, rating: 4.4, badge: "New", desc: "All-terrain grip sole built for gym floors and outdoor trails alike." },
  { id: 20, name: "AirCushion Sport Socks", category: "shoes", price: 299, oldPrice: 399, rating: 4.0, badge: "", desc: "Shock-absorbing cushioned sole socks, pack of 3." },
];

const CATEGORIES = [
  { id: "football",   label: "Football",   number: "07", color: "var(--c-orange)" },
  { id: "basketball", label: "Basketball", number: "23", color: "var(--c-yellow)" },
  { id: "volleyball", label: "Volleyball", number: "11", color: "var(--c-teal)" },
  { id: "cricket",    label: "Cricket",    number: "18", color: "var(--c-orange)" },
  { id: "gym",        label: "Gym Gear",   number: "99", color: "var(--c-teal)" },
  { id: "shoes",      label: "Shoes",      number: "01", color: "var(--c-yellow)" },
];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === Number(id));
}
