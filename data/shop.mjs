/* Fenwick & Fizz: the company, what it rents, what it sells and what it cooks.
   Everything here is made up. Change a price or an item here, then run `node build.mjs`. */

export const SHOP = {
  name: "Fenwick & Fizz",
  line: "Party rentals, supplies and catering",
  street: "410 Example Avenue",
  city: "Northridge, CA 91324",
  phone: "(818) 555-0143",
  tel: "+18185550143",
  email: "hello@fenwickfizz.example",
  showroom: [
    ["Monday to Saturday", "9 AM to 6 PM"],
    ["Sunday", "10 AM to 4 PM"],
  ],
  deliveries: "Deliveries and pickups run every day, 7 AM to 9 PM",
  since: 2011,
  /* the rules the prices follow; the cart uses the same numbers */
  extraDay: 0.5 /* each event day after the first costs half */,
  deposit: 0.25,
  waiver: 0.08,
  tax: 0.095,
  minDelivery: 120,
  freeDeliveryFrom: 600,
  zones: [
    { id: "a", name: "San Fernando Valley", fee: 45, zips: ["913", "914", "916"], note: "ZIP codes that start with 913, 914 or 916" },
    { id: "b", name: "Los Angeles, Glendale, Burbank, Pasadena and Santa Clarita", fee: 85, zips: ["900", "910", "911", "912", "915", "917"], note: "ZIP codes that start with 900, 910, 911, 912, 915 or 917" },
  ],
  setup: { chair: 1.5, table: 4 },
  shipping: 6.95,
  freeShippingFrom: 60,
  server: 38,
  serverHours: 4,
  cateringNotice: 5,
};

export const RENTAL_GROUPS = [
  { id: "chairs", name: "Chairs and seating", say: "From plain folding chairs to gold chiavari, counted and wiped before they leave." },
  { id: "tables", name: "Tables", say: "Round for talking, long for feasts, tall for standing with a drink." },
  { id: "linens", name: "Linens", say: "Pressed tablecloths, napkins and runners in six colors." },
  { id: "tents", name: "Tents and comfort", say: "Shade, cover from rain and heat for cold evenings. We put tents up and take them down." },
  { id: "dance", name: "Dance floor, sound and light", say: "A floor to dance on, a speaker that fills a yard and lights for after dark." },
  { id: "decor", name: "Decorations to rent", say: "Backdrops, arches and signs that make the photos." },
  { id: "fun", name: "Bounce houses, machines and games", say: "What keeps children busy and adults in line for popcorn." },
  { id: "tableware", name: "Plates, glasses and serving", say: "Real plates and glasses. Send them back rinsed; we do the washing." },
];

export const LINEN_COLORS = ["White", "Ivory", "Black", "Blush", "Navy", "Sage"];

const r = (id, group, name, price, stock, pic, color, say, facts = {}, more = {}) => ({ id, group, name, price, stock, pic, color, say, facts, ...more });

export const RENTALS = [
  r("white-folding-chair", "chairs", "White folding chair", 1.95, 600, "chair", "#ffffff", "The everyday party chair. Light plastic, folds flat, holds up to 300 lb.", { Seat: "Plastic, no cushion", "Good for": "Backyards, school events, large counts", Holds: "Up to 300 lb" }),
  r("white-resin-chair", "chairs", "White resin padded chair", 3.75, 400, "chair", "#f4f1ff", "A step up for weddings and showers: a solid resin frame with a padded seat.", { Seat: "Padded vinyl", "Good for": "Weddings, showers, anniversaries", Holds: "Up to 350 lb" }),
  r("gold-chiavari-chair", "chairs", "Gold chiavari chair", 7.5, 250, "chiavari", "#e0b040", "The ballroom chair. Comes with an ivory cushion tied on.", { Seat: "Ivory cushion included", "Good for": "Receptions, quinceañeras, galas", Holds: "Up to 300 lb" }),
  r("crossback-chair", "chairs", "Wooden crossback chair", 8.95, 160, "chiavari", "#a9744a", "A warm walnut-stained farmhouse chair. Looks right at a wooden farm table.", { Seat: "Wood, cushion on request at no charge", "Good for": "Garden and vineyard dinners", Holds: "Up to 300 lb" }),
  r("kids-chair", "chairs", "Kids chair", 1.5, 80, "chair", "#ff4f8b", "A small chair for ages 2 to 8, in pink, blue, yellow or green.", { Seat: "Plastic, 12 inches high", "Good for": "Children ages 2 to 8", Colors: "Pink, blue, yellow, green" }),
  r("bar-stool", "chairs", "Bar stool", 9, 40, "stool", "#1c1b3a", "A black bar stool with a back, the right height for our cocktail tables.", { Seat: "30 inches high, with a back", "Good for": "Cocktail tables and bars" }),
  r("white-lounge-sofa", "chairs", "White lounge sofa", 165, 6, "sofa", "#ffffff", "A white leather-look sofa for a lounge corner. Seats three.", { Seats: "3", "Good for": "Lounge corners, photo spots", Size: "7 ft long" }),

  r("round-table-60", "tables", "60-inch round table", 11.5, 60, "round", "#c9b38a", "The classic party table. Seats 8, or 10 if everyone is friendly.", { Seats: "8 comfortably, 10 at most", Size: "60 inches across, 30 inches high", Linen: "Takes a 120-inch round tablecloth to the floor" }, { seats: 8 }),
  r("round-table-72", "tables", "72-inch round table", 14.5, 30, "round", "#c9b38a", "A bigger round for 10, or 12 at most.", { Seats: "10 comfortably, 12 at most", Size: "72 inches across, 30 inches high", Linen: "Takes a 132-inch round tablecloth to the floor" }, { seats: 10 }),
  r("rect-table-6", "tables", "6-foot rectangular table", 9.5, 80, "rect", "#c9b38a", "Seats 6 to 8. Also the usual table for food, gifts and the cake.", { Seats: "6, or 8 with the ends used", Size: "6 ft by 30 inches", Linen: "Takes a 90 by 132 inch tablecloth to the floor" }, { seats: 6 }),
  r("rect-table-8", "tables", "8-foot rectangular table", 11.5, 60, "rect", "#c9b38a", "Seats 8 to 10. Line them up for one long family table.", { Seats: "8, or 10 with the ends used", Size: "8 ft by 30 inches", Linen: "Takes a 90 by 156 inch tablecloth to the floor" }, { seats: 8 }),
  r("cocktail-table", "tables", "Cocktail table", 12, 40, "cocktail", "#c9b38a", "A tall table to stand at with a drink. 4 to 5 people each.", { Stands: "4 to 5 people", Size: "30 inches across, 42 inches high", Linen: "Takes a spandex cocktail cover" }, { seats: 0 }),
  r("kids-table", "tables", "Kids table", 9, 12, "rect", "#12b5a6", "A low 6-foot table. Seats 8 to 10 children on our kids chairs.", { Seats: "8 to 10 children", Size: "6 ft long, 22 inches high" }, { seats: 0 }),
  r("farm-table", "tables", "Wooden farm table", 85, 14, "rect", "#8a5a34", "A solid 8-foot wooden table that needs no tablecloth. Seats 8 to 10.", { Seats: "8, or 10 with the ends used", Size: "8 ft by 40 inches", Linen: "None needed; a runner looks good" }, { seats: 8 }),
  r("sweetheart-table", "tables", "Sweetheart table", 45, 4, "round", "#ffffff", "A small white half-moon table for two, for the couple or the guests of honor.", { Seats: "2", Size: "4 ft wide" }, { seats: 0 }),

  r("round-tablecloth-120", "linens", "Round tablecloth, 120 inch", 14, 300, "cloth", "#ffc8dc", "Reaches the floor on a 60-inch round table. Polyester, pressed and on a hanger.", { Fits: "60-inch round table, to the floor", Fabric: "Polyester" }, { colors: true }),
  r("round-tablecloth-132", "linens", "Round tablecloth, 132 inch", 17, 120, "cloth", "#d8e6d2", "Reaches the floor on a 72-inch round table.", { Fits: "72-inch round table, to the floor", Fabric: "Polyester" }, { colors: true }),
  r("rect-tablecloth-132", "linens", "Rectangular tablecloth, 90 by 132 inch", 14, 200, "cloth", "#ffffff", "Reaches the floor on a 6-foot table.", { Fits: "6-foot rectangular table, to the floor", Fabric: "Polyester" }, { colors: true }),
  r("rect-tablecloth-156", "linens", "Rectangular tablecloth, 90 by 156 inch", 15, 160, "cloth", "#27305e", "Reaches the floor on an 8-foot table.", { Fits: "8-foot rectangular table, to the floor", Fabric: "Polyester" }, { colors: true }),
  r("cocktail-cover", "linens", "Spandex cocktail table cover", 12, 80, "cloth", "#1c1b3a", "A stretch cover that hugs a cocktail table. Wind cannot lift it.", { Fits: "Our cocktail table", Fabric: "Spandex" }, { colors: true }),
  r("cloth-napkin", "linens", "Cloth napkin", 0.85, 2000, "napkin", "#ffc8dc", "A 20-inch polyester napkin. Order one for each guest and a few spare.", { Size: "20 by 20 inches", Fabric: "Polyester" }, { colors: true }),
  r("table-runner", "linens", "Table runner", 6, 150, "napkin", "#d8e6d2", "A 108-inch runner for a color down the middle of the table.", { Size: "14 by 108 inches", Fabric: "Polyester satin" }, { colors: true }),

  r("popup-canopy", "tents", "10 by 10 pop-up canopy", 75, 24, "canopy", "#ffffff", "Shade for one food table or one round of guests. You can pick it up and put it up yourself in ten minutes.", { Covers: "100 square feet: 8 to 10 seated guests", Setup: "You can do it yourself, or we do it for $20", Ground: "Grass or pavement; weights included" }, { covers: 10 }),
  r("frame-tent-20x20", "tents", "20 by 20 frame tent", 395, 8, "tent", "#ffffff", "A real tent with no pole in the middle. Covers 40 guests at round tables.", { Covers: "400 square feet: 40 seated at rounds, 50 at long tables, 65 standing", Setup: "Included. We put it up the day before and take it down the day after", Ground: "Grass, or pavement with water barrels" }, { covers: 40 }),
  r("frame-tent-20x40", "tents", "20 by 40 frame tent", 695, 5, "tent", "#ffffff", "Covers 80 guests at round tables, with room left for a buffet.", { Covers: "800 square feet: 80 seated at rounds, 100 at long tables, 130 standing", Setup: "Included. We put it up the day before and take it down the day after", Ground: "Grass, or pavement with water barrels" }, { covers: 80 }),
  r("tent-sidewall", "tents", "Tent sidewall, 20 ft", 35, 30, "cloth", "#ffffff", "A white wall for one 20-foot side of a frame tent, against wind or for privacy.", { Fits: "Our frame tents", Size: "20 ft wide, 7 ft high" }),
  r("patio-heater", "tents", "Patio heater", 75, 20, "heater", "#9aa0a6", "A tall propane heater. Warms a circle about 15 feet across. A full propane tank is included and lasts about 8 hours.", { Warms: "About 15 ft across", Fuel: "Propane tank included, about 8 hours", "Good to know": "Outdoor use only, not under a pop-up canopy" }),
  r("market-umbrella", "tents", "Market umbrella with base", 30, 20, "umbrella", "#12b5a6", "A 9-foot umbrella with a heavy base. Shades one round table.", { Shades: "One 60-inch round table", Size: "9 ft across" }),

  r("dance-floor-12", "dance", "Dance floor, 12 by 12 ft", 295, 4, "floor", "#1c1b3a", "A black and white checkered floor that goes down on grass or pavement. Room for about 30 dancers at once.", { Size: "12 by 12 ft", Holds: "About 30 dancers", Setup: "Included" }),
  r("stage-riser", "dance", "Stage riser, 4 by 8 ft", 60, 8, "floor", "#3a3a52", "A carpeted platform one foot high, for a band, a DJ or speeches. Join several for a bigger stage.", { Size: "4 by 8 ft, 12 inches high", Setup: "Included" }),
  r("pa-speaker", "dance", "PA speaker with wireless microphone", 95, 10, "speaker", "#1c1b3a", "Loud enough for speeches and music for up to 150 guests. Plays from a phone by Bluetooth or cable.", { "Good for": "Up to 150 guests", Includes: "Stand, wireless microphone, cables", Power: "One ordinary outlet" }),
  r("bluetooth-speaker", "dance", "Bluetooth party speaker", 55, 12, "speaker", "#ff4f8b", "A rolling speaker with its own battery and lights. Enough for a backyard of 50.", { "Good for": "Up to 50 guests", Battery: "About 6 hours", Includes: "One wired microphone" }),
  r("string-lights", "dance", "String lights, 100 ft", 45, 30, "lights", "#ffc531", "Warm white bulbs on a black cord, the cafe look. We hang them for $40 a string if you have something to hang them from.", { Length: "100 ft, a bulb every 2 ft", Power: "One ordinary outlet", Hanging: "$40 a string, or do it yourself" }),
  r("led-uplight", "dance", "LED uplight", 18, 60, "uplight", "#7a5cff", "A small light that sits on the floor and washes a wall or tent leg in any color. Battery powered, with a remote.", { Colors: "Any, chosen with the remote", Battery: "About 10 hours" }),

  r("balloon-arch-frame", "decor", "Balloon arch frame", 45, 10, "arch", "#ff4f8b", "A sturdy frame 8 feet high and 10 feet wide to build a balloon arch on. Balloons are sold separately in our supply shop.", { Size: "8 ft high, 10 ft wide", Includes: "Frame and weighted bases. Balloons are not included" }),
  r("round-backdrop-gold", "decor", "Gold round backdrop stand", 65, 8, "ring", "#e0b040", "A 7-foot gold hoop for flowers, balloons or a sign. The photo spot at most showers.", { Size: "7 ft across", Includes: "Stand and base. Decorations are not included" }),
  r("flower-wall", "decor", "Flower wall, 8 by 8 ft", 225, 3, "flowerwall", "#ffc8dc", "A wall of blush and white silk roses on its own frame.", { Size: "8 by 8 ft", Setup: "Included" }),
  r("neon-happy-birthday", "decor", "Neon sign: Happy Birthday", 70, 5, "neon", "#ff4f8b", "A pink neon-look sign, 30 inches wide. Hangs on a backdrop or stands on a table.", { Size: "30 by 12 inches", Power: "One ordinary outlet" }),
  r("neon-lets-party", "decor", "Neon sign: Let's Party", 70, 4, "neon", "#12b5a6", "A teal neon-look sign, 28 inches wide.", { Size: "28 by 12 inches", Power: "One ordinary outlet" }),
  r("marquee-number", "decor", "Marquee number, 4 ft", 60, 20, "marquee", "#ffffff", "A white light-up number four feet tall. The price is for one digit: a 30 is two of them.", { Size: "4 ft tall", Digits: "0 to 9, two of each", Power: "One ordinary outlet" }),
  r("red-carpet", "decor", "Red carpet with posts and ropes", 95, 3, "carpet", "#d7263d", "25 feet of red carpet with four gold posts and velvet ropes.", { Size: "25 ft long, 3 ft wide", Includes: "4 posts, 2 ropes" }),
  r("cake-stand-set", "decor", "Cake stand set", 18, 15, "stand", "#ffffff", "Three white stands of different heights for a cake and desserts.", { Includes: "3 stands: 12, 10 and 8 inches across" }),

  r("bounce-house", "fun", "Bounce house, 13 by 13 ft", 165, 6, "bounce", "#ff4f8b", "A castle bounce house for ages 3 to 10. Up to 8 children at a time. We deliver, set it up and stake it down.", { Ages: "3 to 10", Holds: "Up to 8 children at a time", Needs: "A flat 15 by 15 ft space and one outlet within 50 ft", "Good to know": "Delivery only. An adult must watch it at all times. No use in rain or strong wind" }, { deliveryOnly: true }),
  r("bounce-slide-combo", "fun", "Bounce house with slide", 245, 3, "bounce", "#12b5a6", "A bigger bounce house with a climbing wall and a slide. Ages 3 to 12.", { Ages: "3 to 12", Holds: "Up to 8 children at a time", Needs: "A flat 15 by 28 ft space and one outlet within 50 ft", "Good to know": "Delivery only. An adult must watch it at all times. No use in rain or strong wind" }, { deliveryOnly: true }),
  r("popcorn-machine", "fun", "Popcorn machine", 70, 8, "machine", "#d7263d", "A red cart popcorn machine. Comes with corn, oil and bags for 50 servings.", { Includes: "Supplies for 50 servings", "More servings": "$12 for each 25", Power: "One ordinary outlet" }),
  r("cotton-candy-machine", "fun", "Cotton candy machine", 75, 6, "machine", "#ff9cc0", "Spins pink or blue cotton candy. Comes with sugar and cones for 50 servings.", { Includes: "Supplies for 50 servings", "More servings": "$12 for each 25", Power: "One ordinary outlet" }),
  r("snow-cone-machine", "fun", "Snow cone machine", 65, 6, "machine", "#4aa8ff", "Shaves ice for snow cones. Comes with three syrups and cups for 50. You bring the ice: about 20 lb.", { Includes: "Three syrups and cups for 50 servings", "You bring": "About 20 lb of ice", Power: "One ordinary outlet" }),
  r("chocolate-fountain", "fun", "Chocolate fountain", 90, 4, "fountain", "#6b3f24", "A three-tier fountain for about 60 guests. Comes with 6 lb of milk chocolate.", { Serves: "About 60 guests", Includes: "6 lb of milk chocolate. Fruit for dipping is not included", Power: "One ordinary outlet" }),
  r("photo-booth", "fun", "Photo booth with attendant", 450, 2, "booth", "#1c1b3a", "An open-air photo booth for 3 hours, with an attendant, a backdrop, props and prints that never run out.", { Time: "3 hours; each extra hour is $95", Includes: "Attendant, backdrop, props, prints and an online album", Needs: "A 10 by 10 ft space and one outlet" }, { deliveryOnly: true }),
  r("cornhole-set", "fun", "Cornhole set", 30, 8, "game", "#12b5a6", "Two boards and eight bags.", { Includes: "2 boards, 8 bags" }),
  r("giant-tumble-tower", "fun", "Giant tumble tower", 30, 6, "game", "#c9b38a", "54 big wooden blocks. Starts 2 feet tall and grows past 4.", { Includes: "54 blocks and a carry crate" }),

  r("dinner-plate", "tableware", "White china dinner plate", 0.75, 1200, "plate", "#ffffff", "A plain white 10.5-inch plate.", { Size: "10.5 inches", "Comes in": "Crates of 20" }),
  r("water-goblet", "tableware", "Water goblet", 0.7, 1000, "glass", "#cfe8ff", "A 12-ounce stemmed glass for water or wine.", { Size: "12 oz", "Comes in": "Racks of 25" }),
  r("champagne-flute", "tableware", "Champagne flute", 0.75, 800, "glass", "#ffe9a8", "A 6-ounce glass flute for the toast.", { Size: "6 oz", "Comes in": "Racks of 36" }),
  r("flatware-set", "tableware", "Flatware set", 1.2, 1000, "flatware", "#b8bcc4", "A stainless fork, knife and spoon for one guest.", { Includes: "Dinner fork, knife, teaspoon" }),
  r("chafing-dish", "tableware", "Chafing dish", 22, 40, "chafing", "#b8bcc4", "Keeps a full pan of food hot for about 2 hours. Comes with two cans of fuel.", { Holds: "One full pan or two half pans, 8 quarts", Includes: "2 cans of fuel, about 2 hours each" }),
  r("drink-dispenser", "tableware", "Drink dispenser, 3 gallon", 18, 30, "dispenser", "#ffc531", "A clear dispenser with a tap, for lemonade or iced tea. About 48 cups.", { Holds: "3 gallons, about 48 cups" }),
];

export const SUPPLY_GROUPS = [
  { id: "balloons", name: "Balloons and helium", say: "Latex, foil numbers, garland kits and the helium to lift them." },
  { id: "tableware", name: "Plates, cups and napkins", say: "Paper and plastic, in solid colors that mix." },
  { id: "decorations", name: "Decorations", say: "Banners, streamers and whole kits by theme." },
  { id: "cake", name: "Candles and cake", say: "The small things everyone forgets until the cake comes out." },
  { id: "favors", name: "Favors and games", say: "Piñatas, favor bags and things that glow." },
];

const s = (id, group, name, price, pic, color, say, facts = {}, more = {}) => ({ id, group, name, price, pic, color, say, facts, ...more });

export const SUPPLIES = [
  s("latex-balloons-50", "balloons", "Latex balloons, 12 inch, pack of 50", 8.99, "balloons", "#ff4f8b", "Fifty 12-inch latex balloons in one color. Each floats about 12 hours with helium.", { Count: "50", Colors: "Pink, gold, white, black, teal, lilac, red, blue", "Float time": "About 12 hours with helium" }),
  s("confetti-balloons-6", "balloons", "Confetti balloons, pack of 6", 7.49, "balloons", "#ffc531", "Clear balloons with gold confetti inside.", { Count: "6", "Float time": "About 8 hours with helium" }),
  s("number-balloon-40", "balloons", "Foil number balloon, 40 inch", 9.99, "numballoon", "#e0b040", "A giant foil number in gold, silver or rose gold. The price is for one digit. We fill it with helium at the showroom for $6.", { Digits: "0 to 9", Colors: "Gold, silver, rose gold", "Helium fill": "$6 each at the showroom", "Float time": "About 5 days" }),
  s("balloon-garland-kit", "balloons", "Balloon garland kit, 120 pieces", 18.99, "garland", "#b79cff", "Everything for a 16-foot balloon garland: 120 balloons in four sizes, the strip and the glue dots. In pastel, jewel tones or black and gold. No helium needed.", { Makes: "A garland about 16 ft long", Colors: "Pastel, jewel tones, black and gold", "Goes with": "Our balloon arch frame, to rent" }, { was: 23.99 }),
  s("helium-tank", "balloons", "Helium tank", 44.99, "tank", "#12b5a6", "A throwaway helium tank that fills about 30 latex balloons of 12 inches, or 16 small foil ones.", { Fills: "About 30 latex balloons of 12 inches", "Good to know": "One tank will not fill 50 balloons: take two" }),
  s("balloon-pump", "balloons", "Electric balloon pump", 21.99, "tank", "#ff4f8b", "Fills a balloon with air in two seconds. For garlands and arches, which need no helium.", { Power: "Plugs into an outlet" }),
  s("balloon-weights-6", "balloons", "Balloon weights, pack of 6", 5.49, "gift", "#ffc531", "Foil weights that keep a bunch of balloons where you put it.", { Count: "6", Holds: "Up to 10 latex balloons each" }),

  s("paper-plates-9", "tableware", "Paper dinner plates, 9 inch, pack of 24", 5.49, "plates", "#ff4f8b", "Sturdy 9-inch paper plates in one solid color.", { Count: "24", Colors: "Pink, gold, white, black, teal, lilac, red, blue" }),
  s("paper-plates-7", "tableware", "Paper dessert plates, 7 inch, pack of 24", 4.49, "plates", "#12b5a6", "Small plates for cake.", { Count: "24", Colors: "Pink, gold, white, black, teal, lilac, red, blue" }),
  s("paper-cups-12", "tableware", "Paper cups, 12 oz, pack of 24", 4.99, "cups", "#ffc531", "For cold or hot drinks.", { Count: "24", Colors: "Pink, gold, white, black, teal, lilac, red, blue" }),
  s("paper-napkins-50", "tableware", "Paper napkins, pack of 50", 3.99, "napkins", "#b79cff", "Two-ply lunch napkins.", { Count: "50", Colors: "Pink, gold, white, black, teal, lilac, red, blue" }),
  s("gold-cutlery-96", "tableware", "Gold plastic cutlery, 96 pieces", 13.99, "cutlery", "#e0b040", "32 forks, 32 knives and 32 spoons that look like metal. Enough for 32 guests.", { Count: "32 forks, 32 knives, 32 spoons", "Enough for": "32 guests" }),
  s("plastic-table-cover", "tableware", "Plastic table cover", 2.99, "napkins", "#ff4f8b", "A 54 by 108 inch cover that fits a 6-foot or 8-foot table.", { Size: "54 by 108 inches", Fits: "6-foot and 8-foot tables" }),
  s("plastic-flutes-24", "tableware", "Plastic champagne flutes, pack of 24", 9.99, "cups", "#ffe9a8", "Clear one-piece flutes for a toast.", { Count: "24", Size: "5 oz" }),

  s("happy-birthday-banner", "decorations", "Happy Birthday banner", 6.99, "banner", "#ffc531", "A gold card banner on a ribbon, 6 feet long.", { Size: "6 ft" }),
  s("crepe-streamers-2", "decorations", "Crepe streamers, pack of 2", 2.99, "streamer", "#ff4f8b", "Two rolls of 81 feet each.", { Count: "2 rolls of 81 ft", Colors: "Pink, gold, white, black, teal, lilac, red, blue" }),
  s("foil-fringe-curtain", "decorations", "Foil fringe curtain", 5.99, "curtain", "#e0b040", "A shimmering backdrop, 3 feet wide and 8 feet high. Two cover a doorway.", { Size: "3 by 8 ft", Colors: "Gold, silver, rose gold" }),
  s("tissue-pom-poms-9", "decorations", "Tissue pom poms, pack of 9", 10.99, "pompom", "#b79cff", "Paper flowers to hang, in three sizes.", { Count: "9: three each of 8, 10 and 14 inches" }),
  s("confetti-cannons-2", "decorations", "Confetti cannons, pack of 2", 9.99, "cannon", "#12b5a6", "Twist to shoot paper confetti about 15 feet. No gunpowder: they work with air.", { Count: "2", "Good to know": "Paper confetti, easy to sweep" }),
  s("paper-lanterns-10", "decorations", "Paper lanterns, pack of 10", 14.99, "pompom", "#ffffff", "White round lanterns in three sizes. No lights inside.", { Count: "10", Sizes: "8, 10 and 12 inches" }),
  s("photo-props-30", "decorations", "Photo booth props, 30 pieces", 8.99, "props", "#ff4f8b", "Glasses, mustaches, hats and speech bubbles on sticks.", { Count: "30" }),
  s("dinosaur-party-kit", "decorations", "Dinosaur party kit for 16", 29.99, "kit", "#6bbf59", "Plates, cups, napkins, a table cover, a banner and 16 favor bags with dinosaurs on them.", { "Enough for": "16 children", Includes: "16 plates, 16 cups, 32 napkins, table cover, banner, 16 favor bags" }),
  s("unicorn-party-kit", "decorations", "Unicorn party kit for 16", 29.99, "kit", "#ff9cc0", "Plates, cups, napkins, a table cover, a banner and 16 favor bags in pink, lilac and gold.", { "Enough for": "16 children", Includes: "16 plates, 16 cups, 32 napkins, table cover, banner, 16 favor bags" }),
  s("baby-shower-kit", "decorations", "Baby shower kit for 24", 34.99, "kit", "#cfe8ff", "A banner, a sash, plates, cups, napkins and a balloon bunch in sage, cream and gold.", { "Enough for": "24 guests", Includes: "Banner, sash, 24 plates, 24 cups, 48 napkins, 12 balloons" }, { was: 39.99 }),
  s("graduation-kit", "decorations", "Graduation kit, class of 2027", 27.99, "kit", "#1c1b3a", "Black and gold: a banner, a yard sign, 24 plates, cups and napkins and a photo frame prop.", { "Enough for": "24 guests", Includes: "Banner, yard sign, 24 plates, 24 cups, 48 napkins, photo frame prop" }),

  s("number-candle", "cake", "Number candle", 2.49, "candle", "#ffc531", "One gold glitter number, 3 inches tall. The price is for one digit.", { Digits: "0 to 9", Size: "3 inches" }),
  s("birthday-candles-24", "cake", "Birthday candles, pack of 24", 2.99, "candle", "#ff4f8b", "Striped candles with holders, in mixed colors.", { Count: "24 candles, 24 holders" }),
  s("sparkler-candles-6", "cake", "Sparkler candles, pack of 6", 5.99, "candle", "#e0b040", "Each sparkles for about 40 seconds. For outdoors or a well-aired room.", { Count: "6", Burns: "About 40 seconds each" }),
  s("cake-topper-gold", "cake", "Happy Birthday cake topper", 6.49, "banner", "#e0b040", "A gold mirror topper on two picks, 6 inches wide.", { Size: "6 inches wide" }),
  s("cupcake-stand", "cake", "Cupcake stand, 3 tiers", 11.99, "stand", "#ffffff", "A white card stand that holds 24 cupcakes. Folds flat to use again.", { Holds: "24 cupcakes" }),

  s("star-pinata", "favors", "Star piñata", 24.99, "pinata", "#ff4f8b", "A seven-point star in bright tissue, 24 inches across. Holds 3 lb of candy. Candy is sold separately.", { Size: "24 inches", Holds: "About 3 lb of candy, sold separately" }),
  s("pinata-candy-2lb", "favors", "Piñata candy mix, 2 lb", 13.99, "candy", "#ffc531", "About 120 wrapped candies and lollipops. Made in a factory that also handles peanuts and tree nuts.", { Weight: "2 lb, about 120 pieces", Allergens: "May contain peanuts and tree nuts" }),
  s("favor-bags-24", "favors", "Paper favor bags, pack of 24", 5.99, "gift", "#12b5a6", "Small kraft bags with handles, in one color.", { Count: "24", Colors: "Pink, gold, white, black, teal, lilac" }),
  s("party-hats-12", "favors", "Party hats, pack of 12", 5.49, "hat", "#b79cff", "Cone hats with an elastic, in mixed bright colors.", { Count: "12" }),
  s("glow-sticks-100", "favors", "Glow stick bracelets, pack of 100", 12.99, "glow", "#6bff9c", "Snap one and it glows for about 8 hours. With connectors to make bracelets and necklaces.", { Count: "100", Glows: "About 8 hours" }),
  s("bubble-wands-24", "favors", "Bubble wands, pack of 24", 11.99, "glow", "#4aa8ff", "Small bubble tubes with a wand in the cap. A favor that works outside.", { Count: "24" }),
  s("thank-you-cards-24", "favors", "Thank you cards, pack of 24", 7.99, "gift", "#ffffff", "Blank inside, with envelopes.", { Count: "24 cards, 24 envelopes" }),
  s("birthday-sash-crown", "favors", "Birthday sash and crown", 9.99, "hat", "#e0b040", "A satin sash that says Birthday Queen and a gold crown that fits adults and children.", { Includes: "Sash, crown" }),
];

export const MENUS = [
  { id: "taco-bar", name: "Taco bar", price: 16.5, min: 20, pic: "taco", color: "#ffc531", say: "The one everybody asks for. Two meats or a meat and a vegetable filling, built at the table.", has: ["Choose two: carne asada, chicken al pastor, pork carnitas, grilled vegetable fajita", "Corn and flour tortillas, three for each guest", "Mexican rice and pinto beans", "Three salsas, onions, cilantro, limes", "Tortilla chips and guacamole"], diet: "The vegetable fajita, rice and beans are vegan. Corn tortillas are gluten-free." },
  { id: "backyard-bbq", name: "Backyard barbecue", price: 21, min: 25, pic: "bbq", color: "#d7263d", say: "Smoked for twelve hours and brought hot.", has: ["Smoked beef brisket and barbecue chicken", "Macaroni and cheese", "Coleslaw and baked beans", "Cornbread with honey butter", "Two barbecue sauces and pickles"], diet: "The meats and coleslaw are gluten-free. This menu has no vegan main dish: add grilled vegetable skewers for $3 a guest." },
  { id: "mediterranean-table", name: "Mediterranean table", price: 19.5, min: 20, pic: "bowl", color: "#12b5a6", say: "Fresh, colorful and good for mixed crowds.", has: ["Chicken shawarma and falafel", "Saffron rice", "Hummus, baba ghanoush and warm pita", "Tabbouleh and a chopped salad", "Garlic sauce, tahini and pickled turnips"], diet: "Falafel, rice, hummus and salads are vegan. Everything except the pita and tabbouleh is gluten-free. The falafel and tahini contain sesame." },
  { id: "pasta-and-salad", name: "Pasta and salad", price: 15, min: 20, pic: "bowl", color: "#ff9c5b", say: "Two pastas, simple and filling.", has: ["Penne with tomato basil sauce", "Fettuccine Alfredo with grilled chicken", "Caesar salad and a garden salad", "Garlic bread"], diet: "The penne and garden salad are vegan. Gluten-free penne is $2 a guest more." },
  { id: "brunch", name: "Brunch", price: 17.5, min: 15, pic: "brunch", color: "#ffe9a8", say: "For showers and morning-after gatherings. Served until 1 PM.", has: ["Scrambled eggs and breakfast potatoes", "Bacon and chicken sausage", "French toast with berries and syrup", "Fruit platter and yogurt with granola", "Orange juice and coffee"], diet: "Potatoes and fruit are vegan. The granola contains almonds." },
  { id: "kids-party", name: "Kids party menu", price: 9.5, min: 12, pic: "kids", color: "#ff4f8b", say: "Food children finish. Priced for each child.", has: ["Mini cheese pizzas or chicken tenders", "Macaroni and cheese cups", "Fruit cups and carrot sticks", "Juice boxes and water"], diet: "Cheese pizza, macaroni, fruit and carrots are vegetarian. No nuts are used in this menu." },
  { id: "grazing-table", name: "Grazing table", price: 14, min: 25, pic: "grazing", color: "#b79cff", say: "A long board of small bites for cocktail hours and open houses.", has: ["Four cheeses and three cured meats", "Crackers, breads and breadsticks", "Seasonal fruit, olives, nuts and dried fruit", "Vegetables with two dips"], diet: "Contains tree nuts. A board with no meat is the same price." },
  { id: "dessert-bar", name: "Dessert bar", price: 8.5, min: 20, pic: "dessert", color: "#ffc8dc", say: "Three small desserts for each guest, set out on our stands.", has: ["Mini cheesecakes", "Chocolate brownies", "Fruit tarts", "Churro bites with caramel"], diet: "All vegetarian. Made in a kitchen that uses nuts." },
];

export const CATERING_EXTRAS = [
  { id: "drink-station", name: "Lemonade and agua fresca station", price: 3.5, per: "guest", say: "Fresh lemonade and one agua fresca, with ice, cups and a dispenser." },
  { id: "coffee-service", name: "Coffee service", price: 3.25, per: "guest", say: "Regular and decaf, with milk, sugar and cups." },
  { id: "sheet-cake", name: "Custom sheet cake", price: 89, per: "cake", say: "Serves 40. Vanilla, chocolate or half and half, with a message and one color." },
  { id: "cupcakes-dozen", name: "Cupcakes, one dozen", price: 32, per: "dozen", say: "Vanilla, chocolate or red velvet, with buttercream in your color." },
];

/* ready-made sets: what is in each, counted. The price is worked out by the build: the items' own prices, less 12%. */
export const PACKAGES = [
  { id: "backyard-birthday", name: "Backyard birthday", guests: 30, say: "Tables, chairs and linens for 30, shade for the food and music.", items: [["round-table-60", 4], ["white-folding-chair", 32], ["round-tablecloth-120", 4], ["rect-table-6", 2], ["rect-tablecloth-132", 2], ["popup-canopy", 1], ["bluetooth-speaker", 1]] },
  { id: "kids-party", name: "Kids party", guests: 20, say: "A bounce house, small tables and chairs for 20 children, and popcorn.", items: [["bounce-house", 1], ["kids-table", 2], ["kids-chair", 20], ["popcorn-machine", 1], ["rect-table-6", 1], ["rect-tablecloth-132", 1]] },
  { id: "baby-shower", name: "Baby or bridal shower", guests: 40, say: "Padded chairs and blush linens for 40, with a gold hoop for the photos.", items: [["round-table-60", 5], ["white-resin-chair", 40], ["round-tablecloth-120", 5], ["cloth-napkin", 40], ["round-backdrop-gold", 1], ["cake-stand-set", 1], ["rect-table-6", 2], ["rect-tablecloth-132", 2]] },
  { id: "graduation", name: "Graduation open house", guests: 60, say: "A tent, seating for 60 that comes and goes, and marquee numbers for the year.", items: [["frame-tent-20x20", 1], ["round-table-60", 5], ["cocktail-table", 4], ["cocktail-cover", 4], ["white-folding-chair", 40], ["round-tablecloth-120", 5], ["marquee-number", 4], ["pa-speaker", 1]] },
  { id: "wedding-reception", name: "Wedding reception", guests: 100, say: "Everything to seat, feed and dance 100 guests under tents.", items: [["frame-tent-20x40", 1], ["frame-tent-20x20", 1], ["round-table-60", 13], ["gold-chiavari-chair", 100], ["round-tablecloth-120", 13], ["cloth-napkin", 100], ["sweetheart-table", 1], ["dance-floor-12", 1], ["string-lights", 3], ["pa-speaker", 1], ["dinner-plate", 100], ["water-goblet", 100], ["champagne-flute", 100], ["flatware-set", 100]] },
  { id: "cocktail-hour", name: "Cocktail hour", guests: 50, say: "Standing tables, a few stools and warm light for 50.", items: [["cocktail-table", 10], ["cocktail-cover", 10], ["bar-stool", 12], ["led-uplight", 8], ["string-lights", 1], ["bluetooth-speaker", 1]] },
];

export const QUESTIONS = [
  ["Rentals", [
    ["How long do I keep a rental?", "The price is for one event day. We deliver the day before or the morning of your party and collect the day after, at no extra charge. Each extra event day costs half the first day."],
    ["How do I reserve?", "Put what you need in your cart, pick your date and send the order. We check that everything is free on your date and confirm by phone or email within one business day. A deposit of 25% holds your order; the rest is due 3 days before the party."],
    ["Can I cancel or change my order?", "Yes. Cancel 7 days or more before your party and the whole deposit comes back. Inside 7 days the deposit is kept as credit for a year. You can add items or change counts up to 3 days before, if we still have them."],
    ["What if something breaks?", "Normal wear is on us. For broken or missing things you pay the replacement price, unless you took the damage waiver: 8% of the rental total, and accidental damage is covered. The waiver does not cover loss, theft or burns in linens."],
    ["Do you set things up?", "Tents, dance floors, stages, bounce houses and the flower wall are always set up by us and that is in the price. Tables and chairs are left stacked at the curb or in the garage. We set them up for $4 a table and $1.50 a chair."],
    ["Do I need to wash plates and linens?", "No. Scrape and rinse plates and glasses and put them back in their crates. Shake out linens and put them in the bag dry, so they do not mildew."],
  ]],
  ["Delivery and pickup", [
    ["Where do you deliver and what does it cost?", "San Fernando Valley: $45 for delivery and collection together. Los Angeles, Glendale, Burbank, Pasadena and Santa Clarita: $85. Rental orders of $600 or more are delivered free in the San Fernando Valley. Farther away, call us for a price."],
    ["Is there a minimum order for delivery?", "Yes, $120 of rentals. Smaller orders can be picked up at the showroom."],
    ["Can I pick up myself?", "Yes, and it is free. Pick up at the showroom the day before your party and return the day after. Tents larger than the pop-up canopy, dance floors, bounce houses and the photo booth are delivery only."],
    ["Do you ship supplies?", "Yes. Balloons, tableware and decorations ship for $6.95, or free on supply orders of $60 or more, and arrive in 2 to 4 business days. They come free with a rental delivery, and showroom pickup is free. Helium tanks cannot be shipped: pickup or rental delivery only."],
  ]],
  ["Catering", [
    ["How far ahead do I order food?", "At least 5 days before your party. For more than 150 guests, 2 weeks."],
    ["What comes with the food?", "Disposable plates, napkins, forks and serving spoons, and the food in foil pans. Chafing dishes to keep it hot can be rented. Delivery is included in the San Fernando Valley."],
    ["Can you serve it?", "Yes. A server is $38 an hour with a minimum of 4 hours. Plan one server for every 30 guests at a buffet."],
    ["What about allergies?", "Each menu lists what is vegan, vegetarian and gluten-free. Our kitchen uses nuts, wheat, milk, eggs, soy and sesame, so we cannot promise that any dish is free of traces. Tell us about allergies in the notes of your order."],
    ["Can we taste first?", "Yes. A tasting for two is $40 at the showroom, by appointment, and the $40 comes off your order."],
  ]],
];
