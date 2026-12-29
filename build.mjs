/* Makes every page of the website from the data in data/. Run: node build.mjs

   One function, page(), is the frame every page shares: the top bar, the footer and the scripts.
   Anything that must be on every page goes there, once. */
import { mkdirSync, writeFileSync } from "node:fs";
import { SHOP, RENTAL_GROUPS, RENTALS, LINEN_COLORS, SUPPLY_GROUPS, SUPPLIES, MENUS, CATERING_EXTRAS, PACKAGES, QUESTIONS } from "./data/shop.mjs";
import { picture } from "./data/pictures.mjs";

const SITE = "https://hakob1996.github.io/party";
const root = new URL("./", import.meta.url).pathname;
const written = [];
const write = (path, text) => {
  mkdirSync(root + path.split("/").slice(0, -1).join("/"), { recursive: true });
  writeFileSync(root + path, text);
  if (path.endsWith(".html") && path !== "404.html") written.push(path);
};

const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const whole = (n) => (Number.isInteger(n) ? "$" + n.toLocaleString("en-US") : money(n));
const byId = (list) => Object.fromEntries(list.map((x) => [x.id, x]));
const RENT = byId(RENTALS);

/* ---------- the frame every page shares ---------- */

const NAV = [
  ["rentals.html", "Rentals", "rentals"],
  ["supplies.html", "Supplies", "supplies"],
  ["catering.html", "Catering", "catering"],
  ["packages.html", "Packages", "packages"],
  ["delivery.html", "Delivery", "delivery"],
  ["questions.html", "Questions", "questions"],
];

function page({ path, title, describe, section = "", body, up = "" }) {
  const head = title ? `${title} | ${SHOP.name}` : `${SHOP.name}: ${SHOP.line.toLowerCase()}`;
  write(
    path,
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(head)}</title>
<meta name="description" content="${esc(describe)} A made-up shop for testing: not a real business.">
<link rel="icon" href="${up}assets/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}assets/style.css">
</head>
<body>
<p class="madeup">A made-up shop for testing. Nothing here is real: nothing is rented, sold, cooked or delivered.</p>
<header class="top">
  <div class="bar">
    <a class="logo" href="${up}index.html">Fenwick <span>&amp;</span> Fizz</a>
    <nav aria-label="Main">
${NAV.map(([href, name, id]) => `      <a href="${up}${href}"${section === id ? ' aria-current="page"' : ""}>${name}</a>`).join("\n")}
    </nav>
    <form class="find" action="${up}search.html" role="search">
      <label class="hide" for="q">Search</label>
      <input id="q" name="q" type="search" placeholder="Search chairs, balloons, tacos">
      <button type="submit">Search</button>
    </form>
    <a class="cartlink" href="${up}cart.html"${section === "cart" ? ' aria-current="page"' : ""}>Your party <span id="cart-count" aria-live="polite">0</span></a>
  </div>
  <div class="flags" aria-hidden="true"></div>
</header>
<main>
${body}
</main>
<footer>
  <div class="cols">
    <div>
      <strong>Showroom</strong>
      <p>${SHOP.street}<br>${SHOP.city}</p>
      <p>${SHOP.showroom.map(([d, h]) => `${d}: ${h}`).join("<br>")}</p>
    </div>
    <div>
      <strong>Reach us</strong>
      <p><a href="tel:${SHOP.tel}">${SHOP.phone}</a><br><a href="mailto:${SHOP.email}">${SHOP.email}</a></p>
      <p>${SHOP.deliveries}</p>
    </div>
    <div>
      <strong>Good to know</strong>
      <p><a href="${up}delivery.html">Delivery areas and prices</a><br><a href="${up}questions.html">Questions and answers</a><br><a href="${up}contact.html">Contact and directions</a></p>
    </div>
  </div>
  <p class="small">${SHOP.name} is not a real business. Every item, price, menu and address on this website is made up.</p>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>
<script src="${up}assets/data.js" defer></script>
<script src="${up}assets/party.js" defer></script>
<!-- Zib, the AI helper. This one line is all a website adds, and it is here once for every page. -->
<script src="https://heyzib.com/zib.js" data-site="z-27d87c29de31a1ab" async></script>
<!-- Only for testing Zib: types questions to him when the address has ?zibtest=... -->
<script src="${up}tests/zib-talk.js" defer></script>
</body>
</html>
`,
  );
}

/* ---------- pieces used on several pages ---------- */

const pic = (item, up) => `<img src="${up}assets/pic/${item.id}.svg" alt="${esc(item.name)}" width="200" height="150" loading="lazy">`;
const crumbs = (trail) => `<nav class="crumbs" aria-label="You are here">${trail.map(([name, href]) => (href ? `<a href="${href}">${esc(name)}</a>` : `<span>${esc(name)}</span>`)).join(" / ")}</nav>`;
const facts = (list) => `<dl class="facts">${Object.entries(list).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
const colorChoice = (colors, id) => `<label>Color <select data-option="${id}">${colors.map((c) => `<option>${esc(c)}</option>`).join("")}</select></label>`;
const colorsOf = (item) => (item.colors ? LINEN_COLORS : item.facts.Colors ? item.facts.Colors.split(", ").map((c) => c[0].toUpperCase() + c.slice(1)) : null);

function rentalCard(item, up) {
  return `<article class="item">
  <a class="pic" href="${up}rent/${item.id}.html">${pic(item, up)}</a>
  <h3><a href="${up}rent/${item.id}.html">${esc(item.name)}</a></h3>
  <p class="price"><b>${money(item.price)}</b> a day</p>
  <p class="say">${esc(item.say)}</p>
  <div class="add">
    <label>How many <input type="number" min="1" max="${item.stock}" value="1" inputmode="numeric" data-count="rent:${item.id}"></label>
    <button type="button" class="btn" data-add="rent:${item.id}">Reserve</button>
  </div>
</article>`;
}

function supplyCard(item, up) {
  return `<article class="item">
  <a class="pic" href="${up}buy/${item.id}.html">${pic(item, up)}</a>
  <h3><a href="${up}buy/${item.id}.html">${esc(item.name)}</a></h3>
  <p class="price"><b>${money(item.price)}</b>${item.was ? ` <s>${money(item.was)}</s> <span class="tag">Save ${money(item.was - item.price)}</span>` : ""}</p>
  <p class="say">${esc(item.say)}</p>
  <div class="add">
    <label>How many <input type="number" min="1" max="99" value="1" inputmode="numeric" data-count="buy:${item.id}"></label>
    <button type="button" class="btn" data-add="buy:${item.id}">Add to cart</button>
  </div>
</article>`;
}

function menuCard(menu, up) {
  return `<article class="item menu">
  <a class="pic" href="${up}catering/${menu.id}.html">${pic(menu, up)}</a>
  <h3><a href="${up}catering/${menu.id}.html">${esc(menu.name)}</a></h3>
  <p class="price"><b>${money(menu.price)}</b> a guest <span class="quiet">from ${menu.min} guests</span></p>
  <p class="say">${esc(menu.say)}</p>
  <div class="add">
    <label>Guests <input type="number" min="${menu.min}" max="500" value="${Math.max(menu.min, 30)}" inputmode="numeric" data-count="cater:${menu.id}"></label>
    <button type="button" class="btn" data-add="cater:${menu.id}">Add to quote</button>
  </div>
</article>`;
}

const sorter = `<label class="sort">Sort by <select data-sort><option value="">Our order</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="name">Name</option></select></label>`;

/* ---------- packages: priced from their items ---------- */

const PACKS = PACKAGES.map((p) => {
  const apart = p.items.reduce((sum, [id, n]) => sum + RENT[id].price * n, 0);
  return { ...p, apart, price: Math.round((apart * 0.88) / 5) * 5 };
});

/* ---------- home ---------- */

page({
  path: "index.html",
  describe: "Chairs, tables, tents and bounce houses to rent, balloons and party supplies to buy, and catering, in the San Fernando Valley.",
  body: `<section class="plan">
  <div>
    <h1>Tell us the party. We count the chairs.</h1>
    <p class="lead">Rentals, party supplies and catering from one showroom in Northridge, delivered across the San Fernando Valley and Los Angeles.</p>
    <form id="planner" class="sentence">
      <span>A</span>
      <label class="hide" for="plan-kind">Kind of party</label>
      <select id="plan-kind" name="kind">
        <option value="birthday">birthday party</option>
        <option value="wedding">wedding reception</option>
        <option value="shower">baby or bridal shower</option>
        <option value="graduation">graduation party</option>
        <option value="kids">kids party</option>
        <option value="cocktail">cocktail party</option>
      </select>
      <span>for</span>
      <label class="hide" for="plan-guests">Number of guests</label>
      <input id="plan-guests" name="guests" type="number" min="8" max="300" value="40" inputmode="numeric">
      <span>guests, at</span>
      <label class="hide" for="plan-seat">Seating</label>
      <select id="plan-seat" name="seat">
        <option value="round">round tables</option>
        <option value="long">long tables</option>
        <option value="standing">standing tables</option>
      </select>
      <label class="tick"><input type="checkbox" name="tent" id="plan-tent"> outdoors, add a tent</label>
    </form>
  </div>
  <div class="slip" id="plan-out" aria-live="polite">
    <h2>What that party needs</h2>
    <p class="quiet">Counting…</p>
  </div>
</section>

<section class="doors">
  <a href="rentals.html"><h2>Rent</h2><p>${RENTALS.length} things, from a ${money(RENT["white-folding-chair"].price)} chair to a tent for 80. Price is for the day of your party.</p><span>See rentals</span></a>
  <a href="supplies.html"><h2>Buy</h2><p>Balloons, plates, banners, candles and piñatas. Free with a rental delivery, or shipped.</p><span>See supplies</span></a>
  <a href="catering.html"><h2>Eat</h2><p>${MENUS.length} menus from ${money(Math.min(...MENUS.map((m) => m.price)))} a guest, brought hot with plates and forks.</p><span>See catering</span></a>
</section>

<section>
  <div class="head"><h2>Rented most</h2><a href="rentals.html">All rentals</a></div>
  <div class="grid">
${["white-folding-chair", "round-table-60", "round-tablecloth-120", "frame-tent-20x20", "bounce-house", "popcorn-machine", "gold-chiavari-chair", "string-lights"].map((id) => rentalCard(RENT[id], "")).join("\n")}
  </div>
</section>

<section>
  <div class="head"><h2>Ready-made packages</h2><a href="packages.html">All ${PACKS.length} packages</a></div>
  <ul class="packs">
${PACKS.slice(0, 3).map((p) => `    <li><a href="packages.html#${p.id}"><b>${esc(p.name)}</b> for ${p.guests} guests</a><span>${whole(p.price)}</span></li>`).join("\n")}
  </ul>
</section>

<section>
  <div class="head"><h2>On sale in supplies</h2><a href="supplies.html">All supplies</a></div>
  <div class="grid">
${SUPPLIES.filter((x) => x.was).concat(SUPPLIES.filter((x) => ["latex-balloons-50", "number-balloon-40"].includes(x.id))).map((x) => supplyCard(x, "")).join("\n")}
  </div>
</section>

<section class="promise">
  <h2>How renting works</h2>
  <ol>
    <li><b>Pick and send.</b> Put what you need in your party, choose the date and send the order. Nothing is charged on this website.</li>
    <li><b>We confirm.</b> Within one business day we check your date and call or email. A ${SHOP.deposit * 100}% deposit holds everything.</li>
    <li><b>We deliver.</b> The day before or the morning of the party. Tents, dance floors and bounce houses are set up by us.</li>
    <li><b>We collect.</b> The day after. Rinse the plates, shake out the linens, and leave the rest to us.</li>
  </ol>
</section>`,
});

/* ---------- rentals ---------- */

page({
  path: "rentals.html",
  title: "Party rentals",
  section: "rentals",
  describe: "Chairs, tables, linens, tents, dance floors, decorations, bounce houses and tableware to rent by the day.",
  body: `${crumbs([["Home", "index.html"], ["Rentals"]])}
<h1>Party rentals</h1>
<p class="lead">The price is for one event day: we bring it the day before or that morning and collect it the day after. Each extra day is half price. Delivery starts at ${whole(SHOP.zones[0].fee)}, and pickup at the showroom is free.</p>
<nav class="groups" aria-label="Kinds of rentals">${RENTAL_GROUPS.map((g) => `<a href="rentals/${g.id}.html">${esc(g.name)}</a>`).join("")}</nav>
${RENTAL_GROUPS.map((g) => {
  const items = RENTALS.filter((x) => x.group === g.id);
  return `<section>
  <div class="head"><h2>${esc(g.name)}</h2><a href="rentals/${g.id}.html">All ${items.length} in ${esc(g.name.toLowerCase())}</a></div>
  <p class="quiet">${esc(g.say)}</p>
  <div class="grid">
${items.slice(0, 4).map((x) => rentalCard(x, "")).join("\n")}
  </div>
</section>`;
}).join("\n")}`,
});

for (const g of RENTAL_GROUPS) {
  const items = RENTALS.filter((x) => x.group === g.id);
  page({
    path: `rentals/${g.id}.html`,
    up: "../",
    title: `${g.name} to rent`,
    section: "rentals",
    describe: g.say,
    body: `${crumbs([["Home", "../index.html"], ["Rentals", "../rentals.html"], [g.name]])}
<div class="head"><h1>${esc(g.name)}</h1>${sorter}</div>
<p class="lead">${esc(g.say)}</p>
<div class="grid" data-sortable>
${items.map((x) => rentalCard(x, "../")).join("\n")}
</div>`,
  });
}

for (const item of RENTALS) {
  const g = RENTAL_GROUPS.find((x) => x.id === item.group);
  const colors = colorsOf(item);
  const packs = PACKS.filter((p) => p.items.some(([id]) => id === item.id));
  page({
    path: `rent/${item.id}.html`,
    up: "../",
    title: `${item.name} rental`,
    section: "rentals",
    describe: item.say,
    body: `${crumbs([["Home", "../index.html"], ["Rentals", "../rentals.html"], [g.name, `../rentals/${g.id}.html`], [item.name]])}
<article class="one">
  <div class="pic big">${pic(item, "../")}</div>
  <div>
    <h1>${esc(item.name)}</h1>
    <p class="price"><b>${money(item.price)}</b> for one event day <span class="quiet">each extra day ${money(item.price * SHOP.extraDay)}</span></p>
    <p class="lead">${esc(item.say)}</p>
    <div class="add">
      ${colors ? colorChoice(colors, `rent:${item.id}`) : ""}
      <label>How many <input type="number" min="1" max="${item.stock}" value="1" inputmode="numeric" data-count="rent:${item.id}"></label>
      <button type="button" class="btn" data-add="rent:${item.id}">Reserve</button>
    </div>
    <p class="quiet">We own ${item.stock.toLocaleString("en-US")}. ${item.deliveryOnly ? "Delivery only: this cannot be picked up at the showroom." : "Pick it up free at the showroom, or have it delivered."} We confirm your date within one business day.</p>
    ${facts(item.facts)}
    ${packs.length ? `<p>Part of ${packs.map((p) => `<a href="../packages.html#${p.id}">${esc(p.name)}</a>`).join(", ")}.</p>` : ""}
  </div>
</article>
<section>
  <div class="head"><h2>More ${esc(g.name.toLowerCase())}</h2><a href="../rentals/${g.id}.html">All of them</a></div>
  <div class="grid">
${RENTALS.filter((x) => x.group === item.group && x.id !== item.id).slice(0, 4).map((x) => rentalCard(x, "../")).join("\n")}
  </div>
</section>`,
  });
}

/* ---------- supplies ---------- */

page({
  path: "supplies.html",
  title: "Party supplies",
  section: "supplies",
  describe: "Balloons, helium, plates, cups, banners, candles, piñatas and favors to buy.",
  body: `${crumbs([["Home", "index.html"], ["Supplies"]])}
<h1>Party supplies</h1>
<p class="lead">Yours to keep. Shipping is ${money(SHOP.shipping)}, free on supply orders of ${whole(SHOP.freeShippingFrom)} or more, and free with a rental delivery or showroom pickup.</p>
<nav class="groups" aria-label="Kinds of supplies">${SUPPLY_GROUPS.map((g) => `<a href="supplies/${g.id}.html">${esc(g.name)}</a>`).join("")}</nav>
${SUPPLY_GROUPS.map((g) => {
  const items = SUPPLIES.filter((x) => x.group === g.id);
  return `<section>
  <div class="head"><h2>${esc(g.name)}</h2><a href="supplies/${g.id}.html">All ${items.length} in ${esc(g.name.toLowerCase())}</a></div>
  <p class="quiet">${esc(g.say)}</p>
  <div class="grid">
${items.slice(0, 4).map((x) => supplyCard(x, "")).join("\n")}
  </div>
</section>`;
}).join("\n")}`,
});

for (const g of SUPPLY_GROUPS) {
  page({
    path: `supplies/${g.id}.html`,
    up: "../",
    title: g.name,
    section: "supplies",
    describe: g.say,
    body: `${crumbs([["Home", "../index.html"], ["Supplies", "../supplies.html"], [g.name]])}
<div class="head"><h1>${esc(g.name)}</h1>${sorter}</div>
<p class="lead">${esc(g.say)}</p>
<div class="grid" data-sortable>
${SUPPLIES.filter((x) => x.group === g.id).map((x) => supplyCard(x, "../")).join("\n")}
</div>`,
  });
}

for (const item of SUPPLIES) {
  const g = SUPPLY_GROUPS.find((x) => x.id === item.group);
  const colors = colorsOf(item);
  page({
    path: `buy/${item.id}.html`,
    up: "../",
    title: item.name,
    section: "supplies",
    describe: item.say,
    body: `${crumbs([["Home", "../index.html"], ["Supplies", "../supplies.html"], [g.name, `../supplies/${g.id}.html`], [item.name]])}
<article class="one">
  <div class="pic big">${pic(item, "../")}</div>
  <div>
    <h1>${esc(item.name)}</h1>
    <p class="price"><b>${money(item.price)}</b>${item.was ? ` <s>${money(item.was)}</s> <span class="tag">Save ${money(item.was - item.price)}</span>` : ""}</p>
    <p class="lead">${esc(item.say)}</p>
    <div class="add">
      ${colors ? colorChoice(colors, `buy:${item.id}`) : ""}
      <label>How many <input type="number" min="1" max="99" value="1" inputmode="numeric" data-count="buy:${item.id}"></label>
      <button type="button" class="btn" data-add="buy:${item.id}">Add to cart</button>
    </div>
    <p class="quiet">In stock. ${item.id === "helium-tank" ? "Cannot be shipped: showroom pickup or rental delivery only." : `Ships in 2 to 4 business days for ${money(SHOP.shipping)}, free on supply orders of ${whole(SHOP.freeShippingFrom)} or more.`}</p>
    ${facts(item.facts)}
  </div>
</article>
<section>
  <div class="head"><h2>More ${esc(g.name.toLowerCase())}</h2><a href="../supplies/${g.id}.html">All of them</a></div>
  <div class="grid">
${SUPPLIES.filter((x) => x.group === item.group && x.id !== item.id).slice(0, 4).map((x) => supplyCard(x, "../")).join("\n")}
  </div>
</section>`,
  });
}

/* ---------- catering ---------- */

const extras = `<table class="plain">
  <caption>Add to any menu</caption>
  <thead><tr><th scope="col">Extra</th><th scope="col">What it is</th><th scope="col">Price</th></tr></thead>
  <tbody>
${CATERING_EXTRAS.map((x) => `    <tr><th scope="row">${esc(x.name)}</th><td>${esc(x.say)}</td><td>${money(x.price)} a ${x.per}</td></tr>`).join("\n")}
    <tr><th scope="row">Server</th><td>Sets out the food, keeps it full and clears. One for every 30 guests at a buffet.</td><td>${whole(SHOP.server)} an hour, ${SHOP.serverHours} hours or more</td></tr>
  </tbody>
</table>`;

page({
  path: "catering.html",
  title: "Catering",
  section: "catering",
  describe: "Eight party menus priced by the guest: taco bar, barbecue, Mediterranean, pasta, brunch, kids menu, grazing table and dessert bar.",
  body: `${crumbs([["Home", "index.html"], ["Catering"]])}
<h1>Catering</h1>
<p class="lead">Cooked in our kitchen in Northridge and brought hot, with plates, napkins and forks. Order at least ${SHOP.cateringNotice} days before your party. Delivery is included in the San Fernando Valley.</p>
<div class="grid wide">
${MENUS.map((m) => menuCard(m, "")).join("\n")}
</div>
<section>
${extras}
  <p class="quiet">Extras and servers are added when we call to confirm your order: write what you want in the notes.</p>
</section>`,
});

for (const menu of MENUS) {
  page({
    path: `catering/${menu.id}.html`,
    up: "../",
    title: `${menu.name} catering`,
    section: "catering",
    describe: menu.say,
    body: `${crumbs([["Home", "../index.html"], ["Catering", "../catering.html"], [menu.name]])}
<article class="one">
  <div class="pic big">${pic(menu, "../")}</div>
  <div>
    <h1>${esc(menu.name)}</h1>
    <p class="price"><b>${money(menu.price)}</b> a guest <span class="quiet">from ${menu.min} guests: ${whole(menu.price * menu.min)} or more</span></p>
    <p class="lead">${esc(menu.say)}</p>
    <div class="add">
      <label>Guests <input type="number" min="${menu.min}" max="500" value="${Math.max(menu.min, 30)}" inputmode="numeric" data-count="cater:${menu.id}"></label>
      <button type="button" class="btn" data-add="cater:${menu.id}">Add to quote</button>
    </div>
    <h2>On the table</h2>
    <ul class="has">${menu.has.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    <h2>Diets and allergies</h2>
    <p>${esc(menu.diet)}</p>
    <p class="quiet">Comes with disposable plates, napkins, forks and serving spoons. Our kitchen uses nuts, wheat, milk, eggs, soy and sesame.</p>
  </div>
</article>
<section>
${extras}
</section>`,
  });
}

/* ---------- packages ---------- */

page({
  path: "packages.html",
  title: "Party packages",
  section: "packages",
  describe: "Ready-made rental sets for birthdays, kids parties, showers, graduations, weddings and cocktail hours.",
  body: `${crumbs([["Home", "index.html"], ["Packages"]])}
<h1>Party packages</h1>
<p class="lead">Sets we put together often, at 12% less than the same things rented one by one. Need a few more chairs? Reserve them on top.</p>
${PACKS.map(
  (p) => `<section class="pack" id="${p.id}">
  <div>
    <h2>${esc(p.name)}</h2>
    <p class="quiet">For ${p.guests} guests</p>
    <p>${esc(p.say)}</p>
    <p class="price"><b>${whole(p.price)}</b> for one event day <s>${money(p.apart)}</s></p>
    <button type="button" class="btn" data-add="pack:${p.id}">Reserve this package</button>
  </div>
  <ul>
${p.items.map(([id, n]) => `    <li><span>${n}</span> <a href="rent/${id}.html">${esc(RENT[id].name)}</a></li>`).join("\n")}
  </ul>
</section>`,
).join("\n")}`,
});

/* ---------- your party (the cart) ---------- */

page({
  path: "cart.html",
  title: "Your party",
  section: "cart",
  describe: "What you have chosen to rent, buy and have cooked, with the total.",
  body: `<h1>Your party</h1>
<div id="cart" class="cart">
  <p class="quiet">Looking at your party…</p>
</div>`,
});

/* ---------- delivery, questions, contact, search ---------- */

page({
  path: "delivery.html",
  title: "Delivery, pickup and setup",
  section: "delivery",
  describe: "Where we deliver, what it costs, what we set up, and how deposits and cancelling work.",
  body: `${crumbs([["Home", "index.html"], ["Delivery"]])}
<h1>Delivery, pickup and setup</h1>
<section class="zip">
  <h2>Do we deliver to you?</h2>
  <form id="zip-form">
    <label for="zip">Your ZIP code</label>
    <div><input id="zip" name="zip" inputmode="numeric" maxlength="5" placeholder="91324" autocomplete="postal-code"><button class="btn" type="submit">Check</button></div>
    <p id="zip-out" role="status" aria-live="polite"></p>
  </form>
</section>
<table class="plain">
  <caption>Rental delivery, there and back</caption>
  <thead><tr><th scope="col">Area</th><th scope="col">ZIP codes</th><th scope="col">Price</th></tr></thead>
  <tbody>
${SHOP.zones.map((z) => `    <tr><th scope="row">${esc(z.name)}</th><td>${esc(z.note)}</td><td>${whole(z.fee)}</td></tr>`).join("\n")}
    <tr><th scope="row">Anywhere else</th><td>Call us</td><td>Priced by the mile</td></tr>
  </tbody>
</table>
<ul class="rules">
  <li><b>Free delivery</b> in the San Fernando Valley on rental orders of ${whole(SHOP.freeDeliveryFrom)} or more.</li>
  <li><b>Smallest order we deliver:</b> ${whole(SHOP.minDelivery)} of rentals. Smaller orders are picked up at the showroom.</li>
  <li><b>When:</b> the day before your party or that morning, in a two-hour window we give you two days ahead. We collect the day after. ${SHOP.deliveries.replace("Deliveries and pickups run", "Trucks run")}.</li>
  <li><b>Showroom pickup is free.</b> ${SHOP.street}, ${SHOP.city}. Pick up the day before, return the day after.</li>
  <li><b>Setup:</b> tents, dance floors, stages, bounce houses and the flower wall are always set up by us, in the price. Tables and chairs are set up for ${whole(SHOP.setup.table)} a table and ${money(SHOP.setup.chair)} a chair, or left stacked for you.</li>
  <li><b>Deposit:</b> ${SHOP.deposit * 100}% holds your order. The rest is due 3 days before the party.</li>
  <li><b>Cancelling:</b> 7 days or more before the party, the whole deposit comes back. After that it is kept as credit for a year.</li>
  <li><b>Damage waiver:</b> ${SHOP.waiver * 100}% of the rental total covers accidental damage. It does not cover loss, theft or burns in linens.</li>
  <li><b>Supplies:</b> shipped for ${money(SHOP.shipping)}, free on supply orders of ${whole(SHOP.freeShippingFrom)} or more. Free with a rental delivery or showroom pickup.</li>
  <li><b>Sales tax:</b> ${(SHOP.tax * 100).toFixed(1)}% is added to rentals, supplies and catering.</li>
</ul>`,
});

page({
  path: "questions.html",
  title: "Questions and answers",
  section: "questions",
  describe: "How renting, delivery, deposits, cancelling and catering work.",
  body: `${crumbs([["Home", "index.html"], ["Questions"]])}
<h1>Questions and answers</h1>
${QUESTIONS.map(([name, list]) => `<section class="qa"><h2>${esc(name)}</h2>${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</section>`).join("\n")}
<p>Something else? <a href="contact.html">Write or call us.</a></p>`,
});

page({
  path: "contact.html",
  title: "Contact and directions",
  describe: "The showroom's address and hours, the phone number and a form to write to us.",
  body: `${crumbs([["Home", "index.html"], ["Contact"]])}
<h1>Contact and directions</h1>
<div class="two">
  <div>
    <h2>Showroom</h2>
    <p>${SHOP.street}<br>${SHOP.city}</p>
    <table class="plain hours"><tbody>${SHOP.showroom.map(([d, h]) => `<tr><th scope="row">${d}</th><td>${h}</td></tr>`).join("")}</tbody></table>
    <p>Phone: <a href="tel:${SHOP.tel}">${SHOP.phone}</a><br>Email: <a href="mailto:${SHOP.email}">${SHOP.email}</a></p>
    <p class="quiet">Parking is free behind the building. Come see the chairs and linens in person, and bring a swatch if you are matching a color. In business since ${SHOP.since}.</p>
  </div>
  <form id="write" class="form" novalidate>
    <h2>Write to us</h2>
    <label>Your name <input name="name" autocomplete="name" required></label>
    <label>Email <input name="email" type="email" autocomplete="email" required></label>
    <label>Phone <small>if you would like a call</small> <input name="phone" type="tel" autocomplete="tel"></label>
    <label>Date of your party <small>if you know it</small> <input name="date" type="date"></label>
    <label>About
      <select name="about"><option>A rental</option><option>Supplies</option><option>Catering</option><option>An order I sent</option><option>Something else</option></select>
    </label>
    <label>Your message <textarea name="message" rows="5" required></textarea></label>
    <button class="btn" type="submit">Send message</button>
    <p class="quiet">This is a test website: the message goes nowhere.</p>
    <p id="write-out" role="status" aria-live="polite"></p>
  </form>
</div>`,
});

page({
  path: "search.html",
  title: "Search",
  describe: "Search everything we rent, sell and cook.",
  body: `<h1>Search</h1>
<p class="lead" id="search-say">Type what you are looking for in the box at the top.</p>
<div class="grid" id="search-out"></div>`,
});

page({
  path: "404.html",
  up: "/party/",
  title: "Page not found",
  describe: "That page is not here.",
  body: `<h1>That page is not here</h1>
<p class="lead">It may have moved. Try <a href="/party/rentals.html">rentals</a>, <a href="/party/supplies.html">supplies</a>, <a href="/party/catering.html">catering</a> or the search box at the top.</p>`,
});

/* ---------- what the scripts need to know, the pictures, the site map ---------- */

const items = {};
for (const x of RENTALS) items[`rent:${x.id}`] = { name: x.name, price: x.price, url: `rent/${x.id}.html`, say: x.say, group: RENTAL_GROUPS.find((g) => g.id === x.group).name, max: x.stock, deliveryOnly: !!x.deliveryOnly };
for (const x of SUPPLIES) items[`buy:${x.id}`] = { name: x.name, price: x.price, url: `buy/${x.id}.html`, say: x.say, group: SUPPLY_GROUPS.find((g) => g.id === x.group).name, max: 99, pickupOnly: x.id === "helium-tank" };
for (const x of MENUS) items[`cater:${x.id}`] = { name: x.name, price: x.price, url: `catering/${x.id}.html`, say: x.say, group: "Catering", min: x.min, max: 500 };
for (const p of PACKS) items[`pack:${p.id}`] = { name: `${p.name} package`, price: p.price, url: `packages.html#${p.id}`, say: p.items.map(([id, n]) => `${n} ${RENT[id].name.toLowerCase()}`).join(", "), group: "Packages", max: 5, pic: p.items[0][0], deliveryOnly: p.items.some(([id]) => RENT[id].deliveryOnly) };
const { zones, extraDay, deposit, waiver, tax, minDelivery, freeDeliveryFrom, shipping, freeShippingFrom, setup } = SHOP;
write(
  "assets/data.js",
  `/* Made by build.mjs from data/shop.mjs. Do not edit here. */
window.FF = ${JSON.stringify({ rules: { zones, extraDay, deposit, waiver, tax, minDelivery, freeDeliveryFrom, shipping, freeShippingFrom, setup }, items })};
`,
);

for (const x of [...RENTALS, ...SUPPLIES, ...MENUS]) write(`assets/pic/${x.id}.svg`, picture(x.pic, x.color, x.name));
write("assets/icon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#1c1b3a"/><circle cx="12" cy="13" r="7" fill="#ff4f8b"/><circle cx="21" cy="12" r="6" fill="#ffc531"/><path d="M12 20 15 28M21 18l-5 10" stroke="#fff" stroke-width="1.5" fill="none"/></svg>`);
write(".nojekyll", "");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${written.map((p) => `  <url><loc>${SITE}/${p === "index.html" ? "" : p}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`${written.length} pages, ${RENTALS.length} rentals, ${SUPPLIES.length} supplies, ${MENUS.length} menus, ${PACKS.length} packages`);
