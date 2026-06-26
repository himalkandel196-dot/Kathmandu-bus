const BUS_STOPS = {
  "Ratnapark":        { lat: 27.7045, lng: 85.3145 },
  "Putalisadak":      { lat: 27.7062, lng: 85.3216 },
  "New Baneshwor":    { lat: 27.6893, lng: 85.3349 },
  "Old Baneshwor":    { lat: 27.6974, lng: 85.3404 },
  "Tinkune":          { lat: 27.6862, lng: 85.3486 },
  "Koteshwor":        { lat: 27.6781, lng: 85.3497 },
  "Jadibuti":         { lat: 27.6772, lng: 85.3576 },
  "Balkumari":        { lat: 27.6699, lng: 85.3430 },
  "Gwarko":           { lat: 27.6633, lng: 85.3296 },
  "Lagankhel":        { lat: 27.6675, lng: 85.3236 },
  "Jawalakhel":       { lat: 27.6736, lng: 85.3122 },
  "Pulchowk":         { lat: 27.6789, lng: 85.3163 },
  "Kupondole":        { lat: 27.6856, lng: 85.3158 },
  "Tripureshwor":     { lat: 27.6938, lng: 85.3141 },
  "Kalimati":         { lat: 27.6968, lng: 85.2997 },
  "Kalanki":          { lat: 27.6936, lng: 85.2810 },
  "Sitapaila":        { lat: 27.7080, lng: 85.2820 },
  "Balaju":           { lat: 27.7298, lng: 85.3015 },
  "Samakhusi":        { lat: 27.7345, lng: 85.3175 },
  "Basundhara":       { lat: 27.7440, lng: 85.3320 },
  "Maharajgunj":      { lat: 27.7370, lng: 85.3340 },
  "Chabahil":         { lat: 27.7172, lng: 85.3470 },
  "Boudha":           { lat: 27.7215, lng: 85.3620 },
  "Jorpati":          { lat: 27.7270, lng: 85.3720 },
  "Sundarijal":       { lat: 27.7560, lng: 85.4220 },
  "Budhanilkantha":   { lat: 27.7790, lng: 85.3620 },
  "Gongabu":          { lat: 27.7355, lng: 85.3115 },
  "Machhapokhari":    { lat: 27.7320, lng: 85.3050 },
  "Airport":          { lat: 27.6966, lng: 85.3591 },
  "Sinamangal":       { lat: 27.6936, lng: 85.3527 },
  "Bhaktapur":        { lat: 27.6710, lng: 85.4298 },
  "Suryabinayak":     { lat: 27.6610, lng: 85.4350 },
  "Thimi":            { lat: 27.6810, lng: 85.3850 },
  "Kirtipur":         { lat: 27.6786, lng: 85.2770 },
  "Thankot":          { lat: 27.6900, lng: 85.2080 }
};

/* Distance-based fare slabs (NPR). */
const FARE_SLABS = [
  { label: "0–5 km",      min: 0,  max: 5,        fare: 24 },
  { label: "5–10 km",     min: 5,  max: 10,       fare: 33 },
  { label: "10–15 km",    min: 10, max: 15,       fare: 39 },
  { label: "15–20 km",    min: 15, max: 20,       fare: 44 },
  { label: "Above 20 km", min: 20, max: Infinity, fare: 50 }
];

const STUDENT_DISCOUNT = 0.45; // 45% off with student card

/* Bus companies. */
const COMPANIES = [
  {
    id: "sajha",
    name: "Sajha Yatayat",
    icon: "🚍",
    description: "Cooperative public bus service known for affordable, reliable green buses across the valley.",
    mainRoutes: ["Lagankhel ↔ Gongabu", "Lagankhel ↔ Budhanilkantha", "Thankot ↔ Airport"],
    hours: "6:00 AM – 8:00 PM"
  },
  {
    id: "nepal-yatayat",
    name: "Nepal Yatayat",
    icon: "🚌",
    description: "Wide network of buses connecting core city corridors and outer valley areas.",
    mainRoutes: ["Ratnapark ↔ Bhaktapur", "Koteshwor ↔ Kalanki", "Ratnapark ↔ Budhanilkantha"],
    hours: "5:30 AM – 9:00 PM"
  },
  {
    id: "electric",
    name: "Electric Buses",
    icon: "⚡",
    description: "Eco-friendly battery electric buses operating on major emission-sensitive corridors.",
    mainRoutes: ["Airport ↔ Lagankhel", "Sundarijal ↔ Ratnapark"],
    hours: "6:30 AM – 7:30 PM"
  },
  {
    id: "micro",
    name: "Microbuses",
    icon: "🚐",
    description: "Fast, frequent minibuses ideal for short hops and feeder routes.",
    mainRoutes: ["Koteshwor ↔ Kalanki", "Ratnapark ↔ Boudha", "Lagankhel ↔ Jawalakhel"],
    hours: "6:00 AM – 8:30 PM"
  },
  {
    id: "tempo",
    name: "Tempo Services",
    icon: "🛵",
    description: "Three-wheeler electric tempos serving dense inner-city short routes.",
    mainRoutes: ["Ratnapark ↔ Airport", "Ratnapark ↔ Kalanki"],
    hours: "6:00 AM – 8:00 PM"
  }
];

/* Routes. distanceKm and minutes are indicative. */
const ROUTES = [
  { id: "r1", company: "Sajha Yatayat", number: "SY-1", name: "Lagankhel ↔ Gongabu",
    stops: ["Lagankhel","Jawalakhel","Pulchowk","Kupondole","Tripureshwor","Ratnapark","Putalisadak","Samakhusi","Gongabu"],
    distanceKm: 9.5, minutes: 45 },
  { id: "r2", company: "Sajha Yatayat", number: "SY-2", name: "Lagankhel ↔ Budhanilkantha",
    stops: ["Lagankhel","Jawalakhel","Pulchowk","Tripureshwor","Ratnapark","Chabahil","Maharajgunj","Budhanilkantha"],
    distanceKm: 14, minutes: 60 },
  { id: "r3", company: "Sajha Yatayat", number: "SY-3", name: "Thankot ↔ Airport",
    stops: ["Thankot","Kalanki","Kalimati","Tripureshwor","Ratnapark","New Baneshwor","Tinkune","Sinamangal","Airport"],
    distanceKm: 18, minutes: 70 },
  { id: "r4", company: "Sajha Yatayat", number: "SY-4", name: "Thankot ↔ Budhanilkantha",
    stops: ["Thankot","Kalanki","Kalimati","Ratnapark","Chabahil","Maharajgunj","Budhanilkantha"],
    distanceKm: 21, minutes: 85 },
  { id: "r5", company: "Sajha Yatayat", number: "SY-5", name: "Bungamati ↔ Jamal (Ratnapark)",
    stops: ["Lagankhel","Jawalakhel","Pulchowk","Tripureshwor","Ratnapark"],
    distanceKm: 12, minutes: 55 },
  { id: "r6", company: "Sajha Yatayat", number: "SY-6", name: "Lele ↔ Jamal (Ratnapark)",
    stops: ["Lagankhel","Gwarko","Balkumari","Koteshwor","Tinkune","New Baneshwor","Ratnapark"],
    distanceKm: 16, minutes: 65 },
  { id: "r7", company: "Nepal Yatayat", number: "NY-11", name: "Ratnapark ↔ Bhaktapur",
    stops: ["Ratnapark","New Baneshwor","Tinkune","Koteshwor","Jadibuti","Thimi","Bhaktapur","Suryabinayak"],
    distanceKm: 15, minutes: 70 },
  { id: "r8", company: "Nepal Yatayat", number: "NY-12", name: "Koteshwor ↔ Kalanki (Ring Road)",
    stops: ["Koteshwor","Balkumari","Gwarko","Lagankhel","Jawalakhel","Kalimati","Kalanki"],
    distanceKm: 11, minutes: 50 },
  { id: "r9", company: "Nepal Yatayat", number: "NY-15", name: "Ratnapark ↔ Boudha",
    stops: ["Ratnapark","Putalisadak","Chabahil","Boudha","Jorpati"],
    distanceKm: 7.5, minutes: 35 },
  { id: "r10", company: "Electric Buses", number: "EB-1", name: "Airport ↔ Lagankhel",
    stops: ["Airport","Sinamangal","Tinkune","Koteshwor","Balkumari","Gwarko","Lagankhel"],
    distanceKm: 8, minutes: 40 },
  { id: "r11", company: "Electric Buses", number: "EB-2", name: "Sundarijal ↔ Ratnapark",
    stops: ["Sundarijal","Jorpati","Boudha","Chabahil","Ratnapark"],
    distanceKm: 13, minutes: 60 },
  { id: "r12", company: "Microbuses", number: "MB-7", name: "Ratnapark ↔ Kalanki",
    stops: ["Ratnapark","Tripureshwor","Kalimati","Kalanki"],
    distanceKm: 5, minutes: 25 },
  { id: "r13", company: "Microbuses", number: "MB-9", name: "Balaju ↔ Lagankhel",
    stops: ["Balaju","Machhapokhari","Gongabu","Samakhusi","Ratnapark","Tripureshwor","Kupondole","Pulchowk","Jawalakhel","Lagankhel"],
    distanceKm: 12.5, minutes: 60 },
  { id: "r14", company: "Tempo Services", number: "TP-3", name: "Ratnapark ↔ Airport",
    stops: ["Ratnapark","New Baneshwor","Tinkune","Sinamangal","Airport"],
    distanceKm: 6, minutes: 35 },
  { id: "r15", company: "Nepal Yatayat", number: "NY-20", name: "Sitapaila ↔ Basundhara",
    stops: ["Sitapaila","Balaju","Machhapokhari","Gongabu","Samakhusi","Basundhara"],
    distanceKm: 9, minutes: 45 },
    {
  id: "r16",
  company: "Nepal Yatayat",
  number: "NY-21",
  name: "Ratnapark ↔ Budhanilkantha",
  stops: [
    "Ratnapark",
    "Putalisadak",
    "Chabahil",
    "Maharajgunj",
    "Budhanilkantha"
  ],
  distanceKm: 12,
  minutes: 55
},

{
  id: "r17",
  company: "Nepal Yatayat",
  number: "NY-22",
  name: "Ratnapark ↔ Koteshwor",
  stops: [
    "Ratnapark",
    "New Baneshwor",
    "Tinkune",
    "Koteshwor"
  ],
  distanceKm: 6,
  minutes: 25
},

{
  id: "r18",
  company: "Nepal Yatayat",
  number: "NY-23",
  name: "Koteshwor ↔ Bhaktapur",
  stops: [
    "Koteshwor",
    "Jadibuti",
    "Thimi",
    "Bhaktapur"
  ],
  distanceKm: 9,
  minutes: 35
}
];

/* Expose globally (no module bundler used). */

window.KVBG_DATA = { BUS_STOPS, FARE_SLABS, STUDENT_DISCOUNT, COMPANIES, ROUTES };
console.log(window.KVBG_DATA);


// Route Finder

document.addEventListener("DOMContentLoaded", () => {

    const fromInput = document.getElementById("fromInput");
    const toInput = document.getElementById("toInput");
    const routeResults = document.getElementById("routeResults");
    const heroSearchForm = document.getElementById("heroSearchForm");

    heroSearchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const from = fromInput.value.trim();
        const to = toInput.value.trim();

        if (!from || !to) {
            routeResults.innerHTML = `
                <div class="route-card">
                    <h3>Please enter both locations</h3>
                </div>
            `;
            return;
        }

        const matchingRoutes = ROUTES.filter(route =>
            route.stops.includes(from) &&
            route.stops.includes(to)
        );

        if (matchingRoutes.length === 0) {
            routeResults.innerHTML = `
                <div class="route-card">
                    <h3>No Route Found</h3>
                    <p>No bus route exists between ${from} and ${to}</p>
                </div>
            `;
            return;
        }

        routeResults.innerHTML = matchingRoutes.map(route => `
            <div class="route-card">
                <h3>${route.name}</h3>
                <p><strong>Bus Company:</strong> ${route.company}</p>
                <p><strong>Route Number:</strong> ${route.number}</p>
                <p><strong>Distance:</strong> ${route.distanceKm} km</p>
                <p><strong>Travel Time:</strong> ${route.minutes} minutes</p>
                <p><strong>Stops:</strong></p>
                <p>${route.stops.join(" ➜ ")}</p>
            </div>
        `).join("");
    });

});
const calcFareBtn = document.getElementById("calcFareBtn");

calcFareBtn.addEventListener("click", () => {
    const distance = parseFloat(
        document.getElementById("distanceInput").value
    );

    const isStudent =
        document.getElementById("studentCard").checked;

    if (isNaN(distance)) {
        document.getElementById("fareOutput").innerHTML =
            "<p>Please enter distance.</p>";
        return;
    }

    let fare = 0;

    for (const slab of FARE_SLABS) {
        if (distance >= slab.min && distance < slab.max) {
            fare = slab.fare;
            break;
        }
    }

    if (isStudent) {
        fare = Math.round(fare * (1 - STUDENT_DISCOUNT));
    }

    document.getElementById("fareOutput").innerHTML = `
        <h3>Fare: NPR ${fare}</h3>
    `;
});