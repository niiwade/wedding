// All the wedding details live here. Edit this file to make the site your own.

export const couple = {
  first: "Clara",
  second: "Sam",
  fullNames: "Clara Hale and Sam Okoro",
  monogram: "CS",
  email: "hello@clara-and-sam.example",
  phone: "+44 15394 555 012",
};

// Month is 0-based in JavaScript: 5 = June.
export const weddingDate = new Date(2027, 5, 12, 14, 0, 0);

export const dateText = {
  short: "06.12.27",
  long: "Saturday 12 June 2027",
  spoken: "June twelfth, 2027",
  time: "Ceremony at two o'clock",
  replyBy: "Kindly reply by the first of May",
  place: "Windermere, England",
  town: "Windermere",
};

export const venue = {
  name: "Hartwell House Gardens",
  address: "Hartwell House Gardens, Lakeside Road, Windermere LA23 1AA",
  mapUrl: "https://www.openstreetmap.org/search?query=Windermere",
};

export const ceremony = {
  title: "The Ceremony",
  place: "The Rose Garden",
  lines: ["Two O'Clock in the Afternoon", "Hartwell House, Windermere", "Garden Formal Attire"],
};

export const reception = {
  title: "The Reception",
  place: "The Lakeside Marquee",
  lines: ["Following the Ceremony", "Dinner, Drinks, & Dancing", "Into the Small Hours"],
};

export const extraEvents = [
  { date: "June 11", name: "Welcome Drinks", lines: ["The Boathouse Inn", "Seven O'Clock in the Evening", "Bowness-on-Windermere", "Evening Chic"] },
  { date: "June 13", name: "Recovery Brunch", lines: ["The Orangery at Hartwell", "Eleven O'Clock in the Morning", "Windermere", "Come as You Are"] },
];

export const schedule = [
  { time: "13:30", title: "Guests arrive", note: "Welcome drinks on the terrace" },
  { time: "14:00", title: "The ceremony", note: "In the walled rose garden" },
  { time: "15:00", title: "Garden reception", note: "Canapés, lawn games and a string trio" },
  { time: "17:30", title: "Dinner", note: "In the lakeside marquee" },
  { time: "20:30", title: "First dance", note: "Then the band takes over" },
  { time: "23:30", title: "Late bites", note: "Wood-fired pizza by the fire pits" },
  { time: "01:00", title: "Carriages", note: "Last shuttle back to Windermere" },
];

export const dressCode = {
  title: "Garden Formal",
  text: "Long dresses, light suits and linen. The ceremony is on grass, so block heels or flats will serve you well. Please leave white and ivory to the bride.",
  swatches: [
    { color: "#e2b9b2", name: "Dusty rose" },
    { color: "#a9b39a", name: "Sage" },
    { color: "#c8a46a", name: "Antique gold" },
    { color: "#8fa3b8", name: "Lake blue" },
    { color: "#7a2f2a", name: "Claret" },
  ],
};

export const travel = {
  getHere: ["Manchester Airport, then the direct train", "to Windermere, about two hours.", "A shuttle meets guests at the station", "from 12:45 until 13:45."],
  hotels: [
    { name: "The Boathouse Inn", distance: "4 min walk", price: "£145" },
    { name: "Fellside Lodge", distance: "8 min by shuttle", price: "£110" },
    { name: "Windermere Station Hotel", distance: "12 min by shuttle", price: "£85" },
  ],
  hotelNote: "Mention “Clara & Sam” when booking. Rooms are held until 1 April.",
};

export const menu = [
  { course: "To Start", dishes: "Heritage tomato & burrata, or chilled pea & mint soup" },
  { course: "The Main", dishes: "Herb-crusted lamb, roast cod, or wild mushroom risotto" },
  { course: "To Finish", dishes: "Lemon posset, and the elderflower & raspberry cake" },
];

// The value is what's stored with each reply; the label is what guests see.
export const mains = [
  { value: "Lamb", label: "Herb-crusted lamb" },
  { value: "Cod", label: "Roast cod, shrimp butter" },
  { value: "Risotto", label: "Wild mushroom risotto (v)" },
];

export const activities = [
  { title: "A Lake Cruise", note: "See the fells from the water" },
  { title: "Orrest Head Walk", note: "The finest view in an hour" },
  { title: "Grasmere for Tea", note: "Spend a slow afternoon in the village" },
];

// Add a real url to each to turn the button into a link.
export const registry: { title: string; note: string; cta: string; url?: string }[] = [
  { title: "Honeymoon Fund", note: "Help us get to Lisbon", cta: "Contribute" },
  { title: "Our Home List", note: "A few things for the house", cta: "View the List" },
  { title: "A Gift to Charity", note: "The Lake District Foundation", cta: "Give" },
];

export const story = [
  { src: "/images/story1.jpg", caption: "Where it began: a rainy book fair, 2021" },
  { src: "/images/story2.jpg", caption: "First trip together, Lisbon 2022" },
  { src: "/images/story3.jpg", caption: "The proposal, Catbells summit 2025" },
];

export const heroImages = {
  desktop: "/images/hero.jpg",
  mobile: "/images/hero-m.jpg",
  alt: "Clara and Sam holding hands in front of an old wooden door with ironwork",
};

export type ReplyStatus = "yes" | "no" | "pending";
export type Guest = { n: string; s: ReplyStatus; g: number; m: string; d: string };

export const sampleGuests: Guest[] = (
  [
    ["Ama Mensah", "yes", 2, "Cod", "Pescatarian"],
    ["James Whitfield", "yes", 1, "Lamb", ""],
    ["Priya Shah", "yes", 2, "Risotto", "Vegan, no nuts"],
    ["Tom & Ellie Barker", "yes", 2, "Lamb", ""],
    ["Kofi Asante", "no", 1, "", ""],
    ["Hannah Moore", "pending", 2, "", ""],
    ["Lucas Martin", "yes", 1, "Cod", "Gluten-free"],
    ["Grandma Rose", "yes", 1, "Risotto", "Soft foods please"],
    ["Daniel Okafor", "pending", 1, "", ""],
    ["Sofia Rossi", "yes", 3, "Lamb", ""],
    ["Marcus Lee", "no", 2, "", ""],
    ["Uncle Peter", "yes", 2, "Cod", "Shellfish allergy"],
    ["Freya Lund", "pending", 1, "", ""],
    ["Noah & Mia Clarke", "yes", 2, "Risotto", ""],
  ] as [string, ReplyStatus, number, string, string][]
).map(([n, s, g, m, d]) => ({ n, s, g, m, d }));
