// Global Application Data Store (Single Source of Truth)
const appData = {
  // Ingredients
  ingredients: [
    { id: "ing-granny-smith", name: "Granny Smith", origin: "AUS · 1868", costPerKg: 9.35, tier: "commercial", wasteFactor: 0.18, supplierId: "sup-1" },
    { id: "ing-honeycrisp", name: "Honeycrisp", origin: "USA (MN) · 1960", costPerKg: 13.2, tier: "commercial", wasteFactor: 0.18, supplierId: "sup-2" },
    { id: "ing-pink-lady", name: "Pink Lady", origin: "AUS (WA) · 1973", costPerKg: 12.1, tier: "commercial", wasteFactor: 0.18, supplierId: "sup-3" },
    { id: "ing-fuji", name: "Fuji", origin: "JPN · 1939", costPerKg: 9.9, tier: "commercial", wasteFactor: 0.18, supplierId: "sup-4" },
    { id: "ing-cox", name: "Cox's Orange Pippin", origin: "England · 1825", costPerKg: 19.8, tier: "heritage", wasteFactor: 0.2, supplierId: "sup-5" },
    { id: "ing-hunza", name: "Hunza Ambri", origin: "Pakistan · Ancient", costPerKg: 49.5, tier: "origin", wasteFactor: 0.15, supplierId: "sup-6" },
    { id: "ing-golden", name: "Golden Delicious", origin: "USA · 1905", costPerKg: 9.35, tier: "commercial", wasteFactor: 0.15, supplierId: "sup-2" },
    { id: "ing-braeburn", name: "Braeburn", origin: "NZ · 1952", costPerKg: 10.45, tier: "commercial", wasteFactor: 0.2, supplierId: "sup-3" },
    { id: "ing-red-delicious", name: "Red Delicious", origin: "USA · 1880", costPerKg: 8.25, tier: "commercial", wasteFactor: 0.25, supplierId: "sup-2" },
    { id: "ing-mcintosh", name: "McIntosh", origin: "Canada · 1811", costPerKg: 15.4, tier: "specialty", wasteFactor: 0.15, supplierId: "sup-7" },
    { id: "ing-golab", name: "Golab", origin: "Iran · Ancient", costPerKg: 41.8, tier: "origin", wasteFactor: 0.1, supplierId: "sup-8" },
    { id: "ing-amasya", name: "Amasya", origin: "Turkey · Ottoman-era", costPerKg: 38.5, tier: "origin", wasteFactor: 0.1, supplierId: "sup-9" },
    { id: "ing-cosmic", name: "Cosmic Crisp", origin: "USA · 2017", costPerKg: 15.4, tier: "specialty", wasteFactor: 0.18, supplierId: "sup-2" },
    { id: "ing-jonagold", name: "Jonagold", origin: "USA · 1968", costPerKg: 14.3, tier: "specialty", wasteFactor: 0.18, supplierId: "sup-2" },
    { id: "ing-aport", name: "Almaty Aport", origin: "Kazakhstan · Ancient", costPerKg: 46.2, tier: "origin", wasteFactor: 0.1, supplierId: "sup-10" },
    { id: "ing-gala", name: "Gala", origin: "NZ · 1934", costPerKg: 9.9, tier: "commercial", wasteFactor: 0.15, supplierId: "sup-3" },
    { id: "ing-bramley", name: "Bramley", origin: "England · 1809", costPerKg: 17.6, tier: "heritage", wasteFactor: 0.15, supplierId: "sup-5" },
    { id: "ing-envy", name: "Envy", origin: "NZ", costPerKg: 13.2, tier: "commercial", wasteFactor: 0.15, supplierId: "sup-3" },
  ],

  suppliers: [
    { id: "sup-1", name: "Al Watania", region: "KSA" },
    { id: "sup-2", name: "USA Direct", region: "USA" },
    { id: "sup-3", name: "NZ Direct", region: "New Zealand" },
    { id: "sup-4", name: "Japan Direct", region: "Japan" },
    { id: "sup-5", name: "UK Heritage", region: "UK" },
    { id: "sup-6", name: "Pakistan Direct", region: "Pakistan" },
    { id: "sup-7", name: "Canada Direct", region: "Canada" },
    { id: "sup-8", name: "Iran Direct", region: "Iran" },
    { id: "sup-9", name: "Turkey Direct", region: "Turkey" },
    { id: "sup-10", name: "Kazakhstan Direct", region: "Kazakhstan" },
  ],

  // Pricing & Capacity
  pricing: {
    omakaseSeats: 7,
    omakasePrice: 285,
    tableSeats: 15,
    tablePrice: 190,
    covers: 22,
    daysPerWeek: 5,
    weeksPerYear: 50,
  },

  // Labour
  labour: {
    roles: [
      { id: "rol-1", name: "Head Chef (Supervisor)", count: 1, rate: 500, details: "Final QA, menu design, supplier relationships" },
      { id: "rol-2", name: "Omakase Chef (Lead)", count: 1, rate: 450, details: "Hot line, tableside theatre, guest engagement" },
      { id: "rol-3", name: "Omakase Chef (Second)", count: 1, rate: 400, details: "Precision plating, sauce work, cold finishing" },
      { id: "rol-4", name: "Line Cooks (Table)", count: 2, rate: 250, details: "Executes table service menu, prep support" },
      { id: "rol-5", name: "Prep Cook", count: 1, rate: 250, details: "Mise en place, ferments, confits, dehydration" },
      { id: "rol-6", name: "Steward / Dishwasher", count: 1, rate: 150, details: "Continuous pot washing, station cleaning" },
      { id: "rol-7", name: "FOH Manager", count: 1, rate: 400, details: "Guest journey oversight, service flow" },
      { id: "rol-8", name: "Waiters (Table)", count: 2, rate: 150, details: "Guide the table experience, course storytelling" },
      { id: "rol-9", name: "Counter Assistant", count: 1, rate: 200, details: "Supports Omakase chefs, retail storytelling" },
    ],
    overheads: 375,
    retailCosts: 150,
  },

  // Stations & Equipment
  stations: [
    { id: "stn-hotLine", name: "Hot Line" },
    { id: "stn-coldLine", name: "Cold Line" },
    { id: "stn-pastry", name: "Pastry" },
    { id: "stn-refrigeration", name: "Refrigeration & Storage" },
    { id: "stn-smallwares", name: "Smallwares & Tools" },
  ],

  equipment: [
    { id: "eqp-1", name: "Rational iCombi Pro 6‑grid", stationId: "stn-hotLine" },
    { id: "eqp-2", name: "6‑burner induction range", stationId: "stn-hotLine" },
    { id: "eqp-3", name: "Plancha", stationId: "stn-hotLine" },
    { id: "eqp-4", name: "Deep fryer", stationId: "stn-hotLine" },
    { id: "eqp-5", name: "Applewood charcoal grill", stationId: "stn-hotLine" },
    { id: "eqp-6", name: "Blowtorch x2", stationId: "stn-hotLine" },
    { id: "eqp-7", name: "Refrigerated prep tables x2", stationId: "stn-coldLine" },
    { id: "eqp-8", name: "Pacojet 2", stationId: "stn-coldLine" },
    { id: "eqp-9", name: "Thermomix TM6", stationId: "stn-coldLine" },
    { id: "eqp-10", name: "Vacuum sealer", stationId: "stn-coldLine" },
    { id: "eqp-11", name: "Immersion circulator", stationId: "stn-coldLine" },
    { id: "eqp-12", name: "Blast chiller", stationId: "stn-coldLine" },
    { id: "eqp-13", name: "Planetary mixer 5L/10L", stationId: "stn-pastry" },
    { id: "eqp-14", name: "Dough sheeter", stationId: "stn-pastry" },
    { id: "eqp-15", name: "Ice cream maker", stationId: "stn-pastry" },
    { id: "eqp-16", name: "Dehydrator 10‑tray", stationId: "stn-pastry" },
    { id: "eqp-17", name: "Freeze‑dryer", stationId: "stn-pastry" },
    { id: "eqp-18", name: "Marble slab", stationId: "stn-pastry" },
    { id: "eqp-19", name: "Reach‑in fridge x2", stationId: "stn-refrigeration" },
    { id: "eqp-20", name: "Reach‑in freezer", stationId: "stn-refrigeration" },
    { id: "eqp-21", name: "Blast freezer", stationId: "stn-refrigeration" },
    { id: "eqp-22", name: "Walk‑in cooler", stationId: "stn-refrigeration" },
    { id: "eqp-23", name: "Dry storage", stationId: "stn-refrigeration" },
    { id: "eqp-24", name: "Precision scales", stationId: "stn-smallwares" },
    { id: "eqp-25", name: "Thermapen x3", stationId: "stn-smallwares" },
    { id: "eqp-26", name: "Infrared thermometer", stationId: "stn-smallwares" },
    { id: "eqp-27", name: "Brix refractometer", stationId: "stn-smallwares" },
    { id: "eqp-28", name: "pH meter", stationId: "stn-smallwares" },
    { id: "eqp-29", name: "Knife set", stationId: "stn-smallwares" },
    { id: "eqp-30", name: "Mise en place containers", stationId: "stn-smallwares" },
    { id: "eqp-31", name: "Copper bowls x6", stationId: "stn-smallwares" },
    { id: "eqp-32", name: "iPad x2", stationId: "stn-smallwares" },
    { id: "eqp-33", name: "High‑speed blender", stationId: "stn-smallwares" },
    { id: "eqp-34", name: "Mandoline", stationId: "stn-smallwares" },
  ],

  // Retail Products
  retailProducts: [
    { id: "rtl-peel-crisps", name: "Apple Peel Crisps", size: "30g bag", price: 28, qty: 8, source: "peels" },
    { id: "rtl-compote", name: "Apple Compote", size: "60ml jar", price: 45, qty: 6, source: "bruising/trim" },
    { id: "rtl-pectin-syrup", name: "Apple Pectin Syrup", size: "40ml bottle", price: 38, qty: 6, source: "cores" },
    { id: "rtl-ice-cream", name: "Apple Ice Cream", size: "60ml cup", price: 52, qty: 5, source: "juice-pulp" },
    { id: "rtl-sauce", name: "Classic Apple Sauce", size: "60ml jar", price: 42, qty: 5, source: "trim" },
    { id: "rtl-fermented-drink", name: "Fermented Apple Drink", size: "50ml bottle", price: 34, qty: 4, source: "brine" },
    { id: "rtl-cider-vinegar", name: "Apple Cider Vinegar", size: "100ml bottle", price: 25, qty: 6, source: "cores-brine" },
    { id: "rtl-dehydrated-rings", name: "Dehydrated Apple Rings", size: "40g bag", price: 35, qty: 8, source: "core-flesh" },
    { id: "rtl-rose-jam", name: "Apple & Rose Petal Jam", size: "60ml jar", price: 40, qty: 5, source: "rose-trim" },
    { id: "rtl-cider-shot", name: "Apple Cider Shot", size: "50ml bottle", price: 12, qty: 6, source: "cider-base" },
    { id: "rtl-ginger-shrub", name: "Apple & Ginger Shrub", size: "30ml bottle", price: 15, qty: 6, source: "dehydrated-scrap" },
  ],
};

// Helper lookups
function getIngredient(id) {
  return appData.ingredients.find(i => i.id === id);
}
function getSupplier(id) {
  return appData.suppliers.find(s => s.id === id);
}
function getRole(id) {
  return appData.labour.roles.find(r => r.id === id);
}
function getEquipment(id) {
  return appData.equipment.find(e => e.id === id);
}
function getStation(id) {
  return appData.stations.find(s => s.id === id);
}
