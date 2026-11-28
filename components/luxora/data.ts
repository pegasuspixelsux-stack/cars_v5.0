export const CATEGORIES = ["Luxury Cars", "SUVs", "Sports Cars", "Sedans"] as const;
export type Category = (typeof CATEGORIES)[number];

export const LOCATIONS = [
  "Kochi, Kerala",
  "Edappally, Kerala",
  "Fort Kochi, Kerala",
  "Kakkanad, Kerala",
] as const;
export type Location = (typeof LOCATIONS)[number];

export type Car = {
  id: string;
  name: string;
  brand: string;
  category: Category;
  pricePerDay: number;
  rating: number;
  reviews: number;
  location: Location;
  verified: boolean;
  image: string;
  seats: number;
  horsepower: number;
  zeroToHundred: number;
  fuel: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Automatic" | "Dual-clutch";
};

export const CARS: Car[] = [
  // Luxury Cars
  { id: "rolls-royce-wraith", name: "Rolls-Royce Wraith", brand: "Rolls-Royce", category: "Luxury Cars", pricePerDay: 480, rating: 4.9, reviews: 64, location: "Kochi, Kerala", verified: true, image: "/cars/rolls-royce-wraith.jpg", seats: 4, horsepower: 624, zeroToHundred: 4.6, fuel: "Petrol", transmission: "Automatic" },
  { id: "mercedes-amg-gt-r", name: "Mercedes-AMG GT R", brand: "Mercedes-Benz", category: "Luxury Cars", pricePerDay: 350, rating: 4.8, reviews: 112, location: "Edappally, Kerala", verified: true, image: "/cars/mercedes-amg-gt-r.jpg", seats: 2, horsepower: 577, zeroToHundred: 3.6, fuel: "Petrol", transmission: "Dual-clutch" },
  { id: "audi-rs6-avant", name: "Audi RS6 Avant", brand: "Audi", category: "Luxury Cars", pricePerDay: 250, rating: 4.7, reviews: 89, location: "Fort Kochi, Kerala", verified: false, image: "/cars/audi-rs6-avant.jpg", seats: 5, horsepower: 591, zeroToHundred: 3.6, fuel: "Petrol", transmission: "Automatic" },
  { id: "bugatti-chiron", name: "Bugatti Chiron", brand: "Bugatti", category: "Luxury Cars", pricePerDay: 950, rating: 5.0, reviews: 18, location: "Kakkanad, Kerala", verified: true, image: "/cars/bugatti-chiron.jpg", seats: 2, horsepower: 1479, zeroToHundred: 2.4, fuel: "Petrol", transmission: "Dual-clutch" },

  { id: "lamborghini-aventador-s", name: "Lamborghini Aventador S", brand: "Lamborghini", category: "Luxury Cars", pricePerDay: 890, rating: 4.9, reviews: 27, location: "Kochi, Kerala", verified: true, image: "/cars/lamborghini-aventador-s.jpg", seats: 2, horsepower: 730, zeroToHundred: 2.9, fuel: "Petrol", transmission: "Automatic" },
  { id: "laferrari", name: "Ferrari LaFerrari", brand: "Ferrari", category: "Luxury Cars", pricePerDay: 990, rating: 4.9, reviews: 12, location: "Edappally, Kerala", verified: true, image: "/cars/laferrari.jpg", seats: 2, horsepower: 950, zeroToHundred: 2.4, fuel: "Hybrid", transmission: "Dual-clutch" },

  // SUVs
  { id: "mercedes-g-class", name: "Mercedes-AMG G 63", brand: "Mercedes-Benz", category: "SUVs", pricePerDay: 320, rating: 4.9, reviews: 143, location: "Kochi, Kerala", verified: true, image: "/cars/mercedes-g-class.jpg", seats: 5, horsepower: 577, zeroToHundred: 4.5, fuel: "Petrol", transmission: "Automatic" },
  { id: "range-rover-autobiography", name: "Range Rover Autobiography", brand: "Land Rover", category: "SUVs", pricePerDay: 380, rating: 4.8, reviews: 97, location: "Kakkanad, Kerala", verified: true, image: "/cars/range-rover-autobiography.jpg", seats: 5, horsepower: 523, zeroToHundred: 4.6, fuel: "Petrol", transmission: "Automatic" },
  { id: "range-rover-sport", name: "Range Rover Sport", brand: "Land Rover", category: "SUVs", pricePerDay: 280, rating: 4.7, reviews: 156, location: "Edappally, Kerala", verified: false, image: "/cars/range-rover-sport.jpg", seats: 5, horsepower: 350, zeroToHundred: 6.6, fuel: "Diesel", transmission: "Automatic" },
  { id: "volvo-xc60", name: "Volvo XC60 Recharge", brand: "Volvo", category: "SUVs", pricePerDay: 200, rating: 4.6, reviews: 74, location: "Fort Kochi, Kerala", verified: true, image: "/cars/volvo-xc60.jpg", seats: 5, horsepower: 455, zeroToHundred: 4.8, fuel: "Hybrid", transmission: "Automatic" },

  { id: "ford-expedition", name: "Ford Expedition Platinum", brand: "Ford", category: "SUVs", pricePerDay: 180, rating: 4.6, reviews: 88, location: "Kakkanad, Kerala", verified: false, image: "/cars/ford-expedition.jpg", seats: 8, horsepower: 440, zeroToHundred: 6.2, fuel: "Petrol", transmission: "Automatic" },
  { id: "ford-explorer", name: "Ford Explorer Platinum", brand: "Ford", category: "SUVs", pricePerDay: 160, rating: 4.5, reviews: 102, location: "Edappally, Kerala", verified: true, image: "/cars/ford-explorer.jpg", seats: 7, horsepower: 400, zeroToHundred: 5.5, fuel: "Petrol", transmission: "Automatic" },

  // Sports Cars
  { id: "porsche-911-gt3", name: "Porsche 911 GT3", brand: "Porsche", category: "Sports Cars", pricePerDay: 300, rating: 4.9, reviews: 128, location: "Kakkanad, Kerala", verified: true, image: "/cars/porsche-911-gt3.jpg", seats: 2, horsepower: 503, zeroToHundred: 3.4, fuel: "Petrol", transmission: "Dual-clutch" },
  { id: "ferrari-f8-tributo", name: "Ferrari F8 Tributo", brand: "Ferrari", category: "Sports Cars", pricePerDay: 520, rating: 4.9, reviews: 46, location: "Kochi, Kerala", verified: true, image: "/cars/ferrari-f8-tributo.jpg", seats: 2, horsepower: 710, zeroToHundred: 2.9, fuel: "Petrol", transmission: "Dual-clutch" },
  { id: "lamborghini-huracan-evo", name: "Lamborghini Huracán EVO", brand: "Lamborghini", category: "Sports Cars", pricePerDay: 560, rating: 4.8, reviews: 39, location: "Edappally, Kerala", verified: false, image: "/cars/lamborghini-huracan-evo.jpg", seats: 2, horsepower: 631, zeroToHundred: 2.9, fuel: "Petrol", transmission: "Dual-clutch" },
  { id: "mclaren-720s", name: "McLaren 720S", brand: "McLaren", category: "Sports Cars", pricePerDay: 540, rating: 4.8, reviews: 31, location: "Fort Kochi, Kerala", verified: true, image: "/cars/mclaren-720s.jpg", seats: 2, horsepower: 710, zeroToHundred: 2.9, fuel: "Petrol", transmission: "Dual-clutch" },

  { id: "audi-r8-v10", name: "Audi R8 V10", brand: "Audi", category: "Sports Cars", pricePerDay: 450, rating: 4.8, reviews: 54, location: "Fort Kochi, Kerala", verified: true, image: "/cars/audi-r8-v10.jpg", seats: 2, horsepower: 602, zeroToHundred: 3.1, fuel: "Petrol", transmission: "Dual-clutch" },
  { id: "bmw-m4-competition", name: "BMW M4 Competition", brand: "BMW", category: "Sports Cars", pricePerDay: 280, rating: 4.7, reviews: 96, location: "Kochi, Kerala", verified: false, image: "/cars/bmw-m4-competition.jpg", seats: 4, horsepower: 503, zeroToHundred: 3.9, fuel: "Petrol", transmission: "Automatic" },

  // Sedans
  { id: "bmw-7-series", name: "BMW 7 Series", brand: "BMW", category: "Sedans", pricePerDay: 320, rating: 4.8, reviews: 118, location: "Edappally, Kerala", verified: true, image: "/cars/bmw-7-series.jpg", seats: 5, horsepower: 375, zeroToHundred: 5.4, fuel: "Petrol", transmission: "Automatic" },
  { id: "porsche-panamera", name: "Porsche Panamera Turbo", brand: "Porsche", category: "Sedans", pricePerDay: 300, rating: 4.9, reviews: 92, location: "Kochi, Kerala", verified: true, image: "/cars/porsche-panamera.jpg", seats: 4, horsepower: 621, zeroToHundred: 3.1, fuel: "Petrol", transmission: "Dual-clutch" },
  { id: "bmw-m5-competition", name: "BMW M5 Competition", brand: "BMW", category: "Sedans", pricePerDay: 260, rating: 4.7, reviews: 133, location: "Kakkanad, Kerala", verified: false, image: "/cars/bmw-m5-competition.jpg", seats: 5, horsepower: 617, zeroToHundred: 3.3, fuel: "Petrol", transmission: "Automatic" },
  { id: "audi-rs7-sportback", name: "Audi RS7 Sportback", brand: "Audi", category: "Sedans", pricePerDay: 280, rating: 4.7, reviews: 81, location: "Fort Kochi, Kerala", verified: true, image: "/cars/audi-rs7-sportback.jpg", seats: 5, horsepower: 591, zeroToHundred: 3.6, fuel: "Petrol", transmission: "Automatic" },
  { id: "tesla-model-3", name: "Tesla Model 3 Performance", brand: "Tesla", category: "Sedans", pricePerDay: 180, rating: 4.8, reviews: 140, location: "Kakkanad, Kerala", verified: true, image: "/cars/tesla-model-3.jpg", seats: 5, horsepower: 510, zeroToHundred: 3.1, fuel: "Electric", transmission: "Automatic" },
  { id: "toyota-camry-xse", name: "Toyota Camry XSE", brand: "Toyota", category: "Sedans", pricePerDay: 150, rating: 4.6, reviews: 67, location: "Edappally, Kerala", verified: false, image: "/cars/toyota-camry-xse.jpg", seats: 5, horsepower: 301, zeroToHundred: 5.8, fuel: "Petrol", transmission: "Automatic" },
];

export const PRICE_MIN = 150;
export const PRICE_MAX = 1000;

export type Filters = {
  /** null = no limit */
  maxPrice: number | null;
  minRating: number | null;
  verifiedOnly: boolean;
};

export const DEFAULT_FILTERS: Filters = { maxPrice: null, minRating: null, verifiedOnly: false };

export function activeFilterCount(f: Filters) {
  return Number(f.maxPrice !== null) + Number(f.minRating !== null) + Number(f.verifiedOnly);
}

export function matchesQuery(car: Car, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [car.name, car.brand, car.location, car.category].some((s) => s.toLowerCase().includes(q));
}

export function matchesFilters(car: Car, f: Filters) {
  if (f.maxPrice !== null && car.pricePerDay > f.maxPrice) return false;
  if (f.minRating !== null && car.rating < f.minRating) return false;
  if (f.verifiedOnly && !car.verified) return false;
  return true;
}

export function formatPrice(n: number) {
  return `$ ${n.toLocaleString("en-US")}`;
}

export function formatRating(n: number) {
  return n.toFixed(1);
}
