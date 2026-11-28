/**
 * Model catalog + taxonomy. Dependency-free so both the storefront and the
 * inventory module can import it without a cycle.
 */

export const CATEGORIES = ["Autos de lujo", "SUVs", "Deportivos", "Sedanes"] as const;
export type Category = (typeof CATEGORIES)[number];

/** A showroom name (see lib/locations.ts — managed from the dashboard). */
export type Location = string;

/** Catalog model template used to generate the sample for-sale inventory. */
export type CatalogModel = {
  id: string;
  name: string;
  brand: string;
  category: Category;
  location: Location;
  verified: boolean;
  image: string;
  seats: number;
  horsepower: number;
  zeroToHundred: number;
  fuel: "Nafta" | "Diésel" | "Híbrido" | "Eléctrico";
  transmission: "Automática" | "Doble embrague";
};

export const CATALOG: CatalogModel[] = [
  // Autos de lujo
  { id: "rolls-royce-wraith", name: "Rolls-Royce Wraith", brand: "Rolls-Royce", category: "Autos de lujo", location: "Uruguay", verified: true, image: "/cars/rolls-royce-wraith.jpg", seats: 4, horsepower: 624, zeroToHundred: 4.6, fuel: "Nafta", transmission: "Automática" },
  { id: "mercedes-amg-gt-r", name: "Mercedes-AMG GT R", brand: "Mercedes-Benz", category: "Autos de lujo", location: "Argentina", verified: true, image: "/cars/mercedes-amg-gt-r.jpg", seats: 2, horsepower: 577, zeroToHundred: 3.6, fuel: "Nafta", transmission: "Doble embrague" },
  { id: "audi-rs6-avant", name: "Audi RS6 Avant", brand: "Audi", category: "Autos de lujo", location: "Uruguay", verified: false, image: "/cars/audi-rs6-avant.jpg", seats: 5, horsepower: 591, zeroToHundred: 3.6, fuel: "Nafta", transmission: "Automática" },
  { id: "bugatti-chiron", name: "Bugatti Chiron", brand: "Bugatti", category: "Autos de lujo", location: "Argentina", verified: true, image: "/cars/bugatti-chiron.jpg", seats: 2, horsepower: 1479, zeroToHundred: 2.4, fuel: "Nafta", transmission: "Doble embrague" },

  { id: "lamborghini-aventador-s", name: "Lamborghini Aventador S", brand: "Lamborghini", category: "Autos de lujo", location: "Uruguay", verified: true, image: "/cars/lamborghini-aventador-s.jpg", seats: 2, horsepower: 730, zeroToHundred: 2.9, fuel: "Nafta", transmission: "Automática" },
  { id: "laferrari", name: "Ferrari LaFerrari", brand: "Ferrari", category: "Autos de lujo", location: "Argentina", verified: true, image: "/cars/laferrari.jpg", seats: 2, horsepower: 950, zeroToHundred: 2.4, fuel: "Híbrido", transmission: "Doble embrague" },

  // SUVs
  { id: "mercedes-g-class", name: "Mercedes-AMG G 63", brand: "Mercedes-Benz", category: "SUVs", location: "Uruguay", verified: true, image: "/cars/mercedes-g-class.jpg", seats: 5, horsepower: 577, zeroToHundred: 4.5, fuel: "Nafta", transmission: "Automática" },
  { id: "range-rover-autobiography", name: "Range Rover Autobiography", brand: "Land Rover", category: "SUVs", location: "Argentina", verified: true, image: "/cars/range-rover-autobiography.jpg", seats: 5, horsepower: 523, zeroToHundred: 4.6, fuel: "Nafta", transmission: "Automática" },
  { id: "range-rover-sport", name: "Range Rover Sport", brand: "Land Rover", category: "SUVs", location: "Argentina", verified: false, image: "/cars/range-rover-sport.jpg", seats: 5, horsepower: 350, zeroToHundred: 6.6, fuel: "Diésel", transmission: "Automática" },
  { id: "volvo-xc60", name: "Volvo XC60 Recharge", brand: "Volvo", category: "SUVs", location: "Uruguay", verified: true, image: "/cars/volvo-xc60.jpg", seats: 5, horsepower: 455, zeroToHundred: 4.8, fuel: "Híbrido", transmission: "Automática" },

  { id: "ford-expedition", name: "Ford Expedition Platinum", brand: "Ford", category: "SUVs", location: "Argentina", verified: false, image: "/cars/ford-expedition.jpg", seats: 8, horsepower: 440, zeroToHundred: 6.2, fuel: "Nafta", transmission: "Automática" },
  { id: "ford-explorer", name: "Ford Explorer Platinum", brand: "Ford", category: "SUVs", location: "Argentina", verified: true, image: "/cars/ford-explorer.jpg", seats: 7, horsepower: 400, zeroToHundred: 5.5, fuel: "Nafta", transmission: "Automática" },

  // Deportivos
  { id: "porsche-911-gt3", name: "Porsche 911 GT3", brand: "Porsche", category: "Deportivos", location: "Argentina", verified: true, image: "/cars/porsche-911-gt3.jpg", seats: 2, horsepower: 503, zeroToHundred: 3.4, fuel: "Nafta", transmission: "Doble embrague" },
  { id: "ferrari-f8-tributo", name: "Ferrari F8 Tributo", brand: "Ferrari", category: "Deportivos", location: "Uruguay", verified: true, image: "/cars/ferrari-f8-tributo.jpg", seats: 2, horsepower: 710, zeroToHundred: 2.9, fuel: "Nafta", transmission: "Doble embrague" },
  { id: "lamborghini-huracan-evo", name: "Lamborghini Huracán EVO", brand: "Lamborghini", category: "Deportivos", location: "Argentina", verified: false, image: "/cars/lamborghini-huracan-evo.jpg", seats: 2, horsepower: 631, zeroToHundred: 2.9, fuel: "Nafta", transmission: "Doble embrague" },
  { id: "mclaren-720s", name: "McLaren 720S", brand: "McLaren", category: "Deportivos", location: "Uruguay", verified: true, image: "/cars/mclaren-720s.jpg", seats: 2, horsepower: 710, zeroToHundred: 2.9, fuel: "Nafta", transmission: "Doble embrague" },

  { id: "audi-r8-v10", name: "Audi R8 V10", brand: "Audi", category: "Deportivos", location: "Uruguay", verified: true, image: "/cars/audi-r8-v10.jpg", seats: 2, horsepower: 602, zeroToHundred: 3.1, fuel: "Nafta", transmission: "Doble embrague" },
  { id: "bmw-m4-competition", name: "BMW M4 Competition", brand: "BMW", category: "Deportivos", location: "Uruguay", verified: false, image: "/cars/bmw-m4-competition.jpg", seats: 4, horsepower: 503, zeroToHundred: 3.9, fuel: "Nafta", transmission: "Automática" },

  // Sedanes
  { id: "bmw-7-series", name: "BMW Serie 7", brand: "BMW", category: "Sedanes", location: "Argentina", verified: true, image: "/cars/bmw-7-series.jpg", seats: 5, horsepower: 375, zeroToHundred: 5.4, fuel: "Nafta", transmission: "Automática" },
  { id: "porsche-panamera", name: "Porsche Panamera Turbo", brand: "Porsche", category: "Sedanes", location: "Uruguay", verified: true, image: "/cars/porsche-panamera.jpg", seats: 4, horsepower: 621, zeroToHundred: 3.1, fuel: "Nafta", transmission: "Doble embrague" },
  { id: "bmw-m5-competition", name: "BMW M5 Competition", brand: "BMW", category: "Sedanes", location: "Argentina", verified: false, image: "/cars/bmw-m5-competition.jpg", seats: 5, horsepower: 617, zeroToHundred: 3.3, fuel: "Nafta", transmission: "Automática" },
  { id: "audi-rs7-sportback", name: "Audi RS7 Sportback", brand: "Audi", category: "Sedanes", location: "Uruguay", verified: true, image: "/cars/audi-rs7-sportback.jpg", seats: 5, horsepower: 591, zeroToHundred: 3.6, fuel: "Nafta", transmission: "Automática" },
  { id: "tesla-model-3", name: "Tesla Model 3 Performance", brand: "Tesla", category: "Sedanes", location: "Argentina", verified: true, image: "/cars/tesla-model-3.jpg", seats: 5, horsepower: 510, zeroToHundred: 3.1, fuel: "Eléctrico", transmission: "Automática" },
  { id: "toyota-camry-xse", name: "Toyota Camry XSE", brand: "Toyota", category: "Sedanes", location: "Argentina", verified: false, image: "/cars/toyota-camry-xse.jpg", seats: 5, horsepower: 301, zeroToHundred: 5.8, fuel: "Nafta", transmission: "Automática" },
];

/** "All Cars" chip: every category, shown in a mixed order. */
