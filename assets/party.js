/* What the pages do: the party (cart), the planner on the home page, sorting, the ZIP check, search and the forms.
   The items and the rules come from assets/data.js, which the build writes as window.FF. */
(() => {
  const { rules, items } = window.FF;
  const up = document.querySelector('link[rel="stylesheet"][href$="assets/style.css"]').getAttribute("href").replace("assets/style.css", "");
  const $ = (id) => document.getElementById(id);
  const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const kindOf = (key) => key.split(":")[0];
  const partOf = (key) => (kindOf(key) === "pack" ? "rent" : kindOf(key)); /* a package is a rental */
  const picOf = (key) => items[key].pic || key.split(":")[1];
  const WORD = { rent: "reserved", pack: "reserved", buy: "in your cart", cater: "in your quote" };

  /* ---------- the party: what the visitor has chosen, kept in their own browser ---------- */

  const read = (name, otherwise) => {
    try {
      return JSON.parse(localStorage.getItem(name)) || otherwise;
    } catch {
      return otherwise;
    }
  };
  const keep = (name, value) => {
    try {
      localStorage.setItem(name, JSON.stringify(value));
    } catch {}
  };
  let lines = read("ff-party", []).filter((l) => items[l.key]); /* [{key, count, option}] */
  let plan = { date: "", days: 1, zip: "", how: "delivery", waiver: false, ...read("ff-plan", {}) };

  function save() {
    keep("ff-party", lines);
    keep("ff-plan", plan);
    const n = lines.length;
    $("cart-count").textContent = n;
    if ($("cart")) drawCart();
  }

  function add(key, count, option = "") {
    const item = items[key];
    count = Math.max(item.min || 1, Math.min(item.max, Math.round(count) || 1));
    const line = lines.find((l) => l.key === key && l.option === option);
    if (line && kindOf(key) !== "cater") line.count = Math.min(item.max, line.count + count);
    else if (line) line.count = count;
    else lines.push({ key, count, option });
    return count;
  }

  let toastTimer;
  function toast(text) {
    const t = $("toast");
    t.innerHTML = `${esc(text)} <a href="${up}cart.html">See your party</a>`;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (t.hidden = true), 6000);
  }

  document.addEventListener("click", (e) => {
    const button = e.target.closest("[data-add]");
    if (button) {
      const key = button.dataset.add;
      const count = document.querySelector(`[data-count="${key}"]`);
      const option = document.querySelector(`[data-option="${key}"]`);
      const n = add(key, count ? +count.value : 1, option ? option.value : "");
      save();
      const what = kindOf(key) === "cater" ? `${items[key].name} for ${n} guests` : `${n} × ${items[key].name}${option ? ", " + option.value.toLowerCase() : ""}`;
      toast(`${what}: ${WORD[kindOf(key)]}.`);
    }
  });

  /* ---------- what a party costs ---------- */

  function zoneOf(zip) {
    return /^\d{5}$/.test(zip) ? rules.zones.find((z) => z.zips.includes(zip.slice(0, 3))) || null : undefined;
  }

  function sums() {
    const days = Math.max(1, Math.min(7, +plan.days || 1));
    const dayRate = 1 + rules.extraDay * (days - 1);
    const of = (kind) => lines.filter((l) => partOf(l.key) === kind);
    const rent = of("rent").reduce((s, l) => s + items[l.key].price * l.count * dayRate, 0);
    const buy = of("buy").reduce((s, l) => s + items[l.key].price * l.count, 0);
    const cater = of("cater").reduce((s, l) => s + items[l.key].price * l.count, 0);
    const zone = zoneOf(plan.zip);
    const delivered = plan.how === "delivery" && (rent > 0 || cater > 0);
    let delivery = 0,
      deliverySay = "";
    if (plan.how === "pickup") deliverySay = "Showroom pickup: free";
    else if (rent > 0) {
      if (zone === undefined) deliverySay = "Enter your ZIP code to see delivery";
      else if (zone === null) deliverySay = "Outside our delivery area: call us for a price";
      else if (zone.id === "a" && rent >= rules.freeDeliveryFrom) deliverySay = `Free delivery: rentals of ${money(rules.freeDeliveryFrom)} or more in the San Fernando Valley`;
      else (delivery = zone.fee), (deliverySay = `Delivery and collection, ${zone.name}`);
    } else if (cater > 0) deliverySay = zone && zone.id === "b" ? "Catering delivery outside the Valley: we call with the price" : "Catering delivery in the San Fernando Valley: included";
    const shipping = buy > 0 && !delivered && plan.how !== "pickup" ? (buy >= rules.freeShippingFrom ? 0 : rules.shipping) : 0;
    const waiver = plan.waiver ? rent * rules.waiver : 0;
    const before = rent + buy + cater + waiver;
    const tax = (rent + buy + cater) * rules.tax;
    const total = before + tax + delivery + shipping;
    return { days, dayRate, rent, buy, cater, zone, delivery, deliverySay, shipping, shipsAlone: buy > 0 && !delivered && plan.how !== "pickup", waiver, tax, total, deposit: (rent + cater) * rules.deposit, small: plan.how === "delivery" && rent > 0 && rent < rules.minDelivery };
  }

  /* ---------- the page "Your party" ---------- */

  const HEAD = { rent: ["Rentals", "for the day of your party"], buy: ["Supplies", "yours to keep"], cater: ["Catering", "priced by the guest"] };

  function drawCart() {
    const el = $("cart");
    if (el.dataset.sent) return;
    if (!lines.length) {
      el.innerHTML = `<div class="nothing"><h2>Nothing here yet</h2><p>Reserve a chair, add a pack of balloons or pick a menu, and it shows up here with the total.</p><p><a class="btn" href="${up}rentals.html">See rentals</a> <a class="btn plain" href="${up}packages.html">Start from a package</a></p></div>`;
      return;
    }
    const s = sums();
    const typed = $("order") ? Object.fromEntries(new FormData($("order"))) : {}; /* what they have typed stays when the list is drawn again */
    const part = (kind) => {
      const mine = lines.filter((l) => partOf(l.key) === kind);
      if (!mine.length) return "";
      const [name, note] = HEAD[kind];
      return `<section class="part"><h2>${name} <small>${note}</small></h2><ul class="lines">${mine
        .map((l) => {
          const it = items[l.key];
          const i = lines.indexOf(l);
          const each = kind === "rent" ? it.price * s.dayRate : it.price;
          return `<li>
  <img src="${up}assets/pic/${picOf(l.key)}.svg" alt="" width="80" height="60">
  <div><a href="${up}${it.url}">${esc(it.name)}</a>${l.option ? `<span class="quiet">${esc(l.option)}</span>` : ""}${kindOf(l.key) === "pack" ? `<span class="quiet">${esc(it.say)}</span>` : ""}<span class="quiet">${money(it.price)} ${kind === "cater" ? "a guest" : kind === "rent" ? "a day" : "each"}</span></div>
  <label>${kind === "cater" ? "Guests" : "How many"} <input type="number" min="${it.min || 1}" max="${it.max}" value="${l.count}" inputmode="numeric" data-line="${i}"></label>
  <b>${money(each * l.count)}</b>
  <button type="button" class="link" data-remove="${i}" aria-label="Remove ${esc(it.name)}">Remove</button>
</li>`;
        })
        .join("")}</ul></section>`;
    };
    const row = (name, value, cls = "") => `<div class="${cls}"><dt>${name}</dt><dd>${value}</dd></div>`;
    el.innerHTML = `<div class="chosen">
  <section class="when">
    <h2>When and where</h2>
    <div class="fields">
      <label>Date of the party <input type="date" id="plan-date" value="${esc(plan.date)}"></label>
      <label>Event days <select id="plan-days">${[1, 2, 3, 4, 5, 6, 7].map((d) => `<option${d === s.days ? " selected" : ""}>${d}</option>`).join("")}</select></label>
      <label>How you get it <select id="plan-how"><option value="delivery"${plan.how === "delivery" ? " selected" : ""}>Delivered to me</option><option value="pickup"${plan.how === "pickup" ? " selected" : ""}>I pick up at the showroom</option></select></label>
      <label>ZIP code of the party <input id="plan-zip" inputmode="numeric" maxlength="5" value="${esc(plan.zip)}" placeholder="91324"></label>
    </div>
  </section>
  ${part("rent")}${part("cater")}${part("buy")}
</div>
<aside class="total">
  <h2>The total</h2>
  <dl>
    ${s.rent ? row(`Rentals, ${s.days} ${s.days > 1 ? "days" : "day"}`, money(s.rent)) : ""}
    ${s.cater ? row("Catering", money(s.cater)) : ""}
    ${s.buy ? row("Supplies", money(s.buy)) : ""}
    ${s.rent ? `<div class="tickrow"><label class="tick"><input type="checkbox" id="plan-waiver"${plan.waiver ? " checked" : ""}> Damage waiver, ${rules.waiver * 100}% of rentals</label><dd>${s.waiver ? money(s.waiver) : ""}</dd></div>` : ""}
    ${s.rent || s.cater ? row(esc(s.deliverySay), s.delivery ? money(s.delivery) : "", "note") : ""}
    ${s.shipsAlone ? row("Shipping of supplies", s.shipping ? money(s.shipping) : "Free") : ""}
    ${row(`Sales tax, ${(rules.tax * 100).toFixed(1)}%`, money(s.tax))}
    ${row("Total", money(s.total), "sum")}
    ${s.deposit ? row(`Deposit to hold it, ${rules.deposit * 100}% of rentals and catering`, money(s.deposit), "note") : ""}
  </dl>
  ${s.small ? `<p class="warn">We deliver rental orders of ${money(rules.minDelivery)} or more. Add ${money(rules.minDelivery - s.rent)} of rentals, or choose showroom pickup.</p>` : ""}
  ${plan.how === "pickup" && lines.some((l) => items[l.key].deliveryOnly) ? `<p class="warn">${esc(lines.filter((l) => items[l.key].deliveryOnly).map((l) => items[l.key].name).join(", "))}: delivery only, it cannot be picked up.</p>` : ""}
  <form id="order" class="form" novalidate>
    <h2>Send the order</h2>
    <label>Your name <input name="name" autocomplete="name" required></label>
    <label>Phone <input name="phone" type="tel" autocomplete="tel" required></label>
    <label>Email <input name="email" type="email" autocomplete="email" required></label>
    <label>Address of the party <small>for delivery</small> <input name="address" autocomplete="street-address"></label>
    <label>Notes <small>colors, extras, allergies, where to leave things</small> <textarea name="notes" rows="3"></textarea></label>
    <p id="order-out" class="warn" role="alert" hidden></p>
    <button class="btn" type="submit">Place test order</button>
    <p class="quiet">Nothing is charged and nothing is sent: this is a test website.</p>
  </form>
</aside>`;
    for (const [name, value] of Object.entries(typed)) $("order").elements[name].value = value;
  }

  if ($("cart")) {
    $("cart").addEventListener("change", (e) => {
      const t = e.target;
      if (t.dataset.line) {
        const l = lines[+t.dataset.line],
          it = items[l.key];
        l.count = Math.max(it.min || 1, Math.min(it.max, Math.round(+t.value) || 1));
      } else if (t.id === "plan-date") plan.date = t.value;
      else if (t.id === "plan-days") plan.days = +t.value;
      else if (t.id === "plan-how") plan.how = t.value;
      else if (t.id === "plan-zip") plan.zip = t.value.trim();
      else if (t.id === "plan-waiver") plan.waiver = t.checked;
      else return;
      save();
    });
    $("cart").addEventListener("click", (e) => {
      const b = e.target.closest("[data-remove]");
      if (!b) return;
      lines.splice(+b.dataset.remove, 1);
      save();
    });
    $("cart").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target,
        out = $("order-out"),
        s = sums();
      const missing = [...f.querySelectorAll("[required]")].filter((i) => !i.value.trim()).map((i) => i.name);
      const problem = missing.length
        ? `Please fill in your ${missing.join(", ")}.`
        : !/^\S+@\S+\.\S+$/.test(f.email.value.trim())
          ? "That email address does not look right."
          : (s.rent || s.cater) && !plan.date
            ? "Choose the date of the party, at the top of this page."
            : s.small
              ? `Rental orders under ${money(rules.minDelivery)} are pickup only: choose showroom pickup, or add more.`
              : plan.how === "delivery" && (s.rent || s.cater) && !f.address.value.trim()
                ? "Add the address of the party, so we know where to deliver."
                : "";
      out.hidden = !problem;
      out.textContent = problem;
      if (problem) return;
      const number = "FF-" + String(Math.floor(10000 + Math.random() * 90000));
      const when = plan.date ? new Date(plan.date + "T12:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }) : "";
      const el = $("cart");
      el.dataset.sent = "1";
      el.innerHTML = `<div class="done" tabindex="-1">
  <h2>Test order ${number} is in</h2>
  <p class="lead">Thank you, ${esc(f.name.value.trim().split(" ")[0])}. Your order number is <b>${number}</b>.</p>
  <dl class="facts">
    ${when ? `<div><dt>Party</dt><dd>${when}${s.days > 1 ? `, ${s.days} days` : ""}</dd></div>` : ""}
    <div><dt>${plan.how === "pickup" ? "Pickup" : "Delivery"}</dt><dd>${plan.how === "pickup" ? "At the showroom, the day before" : esc(f.address.value.trim() || "Supplies shipped")}</dd></div>
    <div><dt>Things</dt><dd>${lines.map((l) => (kindOf(l.key) === "cater" ? `${esc(items[l.key].name)} for ${l.count} guests` : `${l.count} × ${esc(items[l.key].name)}`)).join("; ")}</dd></div>
    <div><dt>Total</dt><dd>${money(s.total)}</dd></div>
    ${s.deposit ? `<div><dt>Deposit</dt><dd>${money(s.deposit)}, asked for when we confirm</dd></div>` : ""}
  </dl>
  <p>On a real order we would check your date and call ${esc(f.phone.value.trim())} within one business day. This is a test website, so nothing was sent or charged.</p>
  <p><a class="btn" href="${up}index.html">Back to the start</a></p>
</div>`;
      lines = [];
      keep("ff-party", lines);
      $("cart-count").textContent = 0;
      el.querySelector(".done").focus();
      scrollTo({ top: 0 });
    });
  }

  /* ---------- the planner on the home page ---------- */

  const CHAIR = { wedding: "gold-chiavari-chair", shower: "white-resin-chair" };
  function needs(kind, guests, seat, tent) {
    const list = [];
    const put = (id, n) => n > 0 && list.push([`rent:${id}`, n]);
    if (kind === "kids") {
      put("kids-table", Math.ceil(guests / 10));
      put("kids-chair", guests);
      put("bounce-house", 1);
    } else if (seat === "standing") {
      const tables = Math.ceil(guests / 5);
      put("cocktail-table", tables);
      put("cocktail-cover", tables);
      put("bar-stool", Math.ceil(guests / 4));
    } else {
      const tables = Math.ceil(guests / 8);
      put(seat === "long" ? "rect-table-8" : "round-table-60", tables);
      put(seat === "long" ? "rect-tablecloth-156" : "round-tablecloth-120", tables);
      put(CHAIR[kind] || "white-folding-chair", guests);
    }
    const food = guests > 60 ? 3 : guests >= 20 ? 2 : 1;
    put("rect-table-6", food);
    put("rect-tablecloth-132", food);
    if (kind === "wedding") put("dance-floor-12", 1);
    if (tent) {
      if (guests <= 10) put("popup-canopy", 1);
      else if (guests <= 40) put("frame-tent-20x20", 1);
      else if (guests <= 80) put("frame-tent-20x40", 1);
      else if (guests <= 120) put("frame-tent-20x40", 1), put("frame-tent-20x20", 1);
      else put("frame-tent-20x40", Math.ceil(guests / 80));
    }
    return list;
  }

  const planner = $("planner");
  if (planner) {
    let list = [];
    const draw = () => {
      const guests = Math.max(8, Math.min(300, Math.round(+planner.guests.value) || 8));
      list = needs(planner.kind.value, guests, planner.seat.value, planner.tent.checked);
      const total = list.reduce((s, [key, n]) => s + items[key].price * n, 0);
      $("plan-out").innerHTML = `<h2>What that party needs</h2>
<ul>${list.map(([key, n]) => `<li><span>${n}</span><a href="${items[key].url}">${esc(items[key].name)}</a><b>${money(items[key].price * n)}</b></li>`).join("")}</ul>
<p class="sum"><span>For one event day, before delivery and tax</span><b>${money(total)}</b></p>
<p class="quiet">${planner.kind.value === "kids" ? "Kids tables seat 10 children each." : planner.seat.value === "standing" ? "One standing table for every 5 guests, and stools for a quarter of them." : "8 guests to a table, a chair for everyone, and tables for the food."}</p>
<button type="button" class="btn" id="plan-add">Reserve all of it</button>`;
    };
    planner.addEventListener("input", draw);
    planner.addEventListener("submit", (e) => e.preventDefault());
    $("plan-out").addEventListener("click", (e) => {
      if (e.target.id !== "plan-add") return;
      for (const [key, n] of list) add(key, n);
      save();
      toast(`${list.length} kinds of things reserved for your party.`);
    });
    draw();
  }

  /* ---------- sorting a list ---------- */

  const sorter = document.querySelector("[data-sort]");
  if (sorter) {
    const grid = document.querySelector("[data-sortable]");
    const first = [...grid.children];
    const price = (card) => parseFloat(card.querySelector(".price b").textContent.replace(/[$,]/g, ""));
    sorter.addEventListener("change", () => {
      const by = sorter.value;
      const now = [...first];
      if (by === "low") now.sort((a, b) => price(a) - price(b));
      if (by === "high") now.sort((a, b) => price(b) - price(a));
      if (by === "name") now.sort((a, b) => a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent));
      grid.append(...now);
    });
  }

  /* ---------- the ZIP check ---------- */

  const zipForm = $("zip-form");
  if (zipForm)
    zipForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const zip = zipForm.zip.value.trim(),
        zone = zoneOf(zip);
      $("zip-out").textContent =
        zone === undefined
          ? "A ZIP code has five digits."
          : zone === null
            ? `We do not have a set price for ${zip}. Call us and we will price it by the mile.`
            : `Yes, we deliver to ${zip}. ${zone.name}: ${money(zone.fee)} for delivery and collection${zone.id === "a" ? `, free on rental orders of ${money(rules.freeDeliveryFrom)} or more` : ""}.`;
      if (zone) (plan.zip = zip), keep("ff-plan", plan);
    });

  /* ---------- writing to us ---------- */

  const write = $("write");
  if (write)
    write.addEventListener("submit", (e) => {
      e.preventDefault();
      const missing = [...write.querySelectorAll("[required]")].filter((i) => !i.value.trim()).map((i) => i.name);
      const out = $("write-out");
      if (missing.length) return void (out.textContent = `Please fill in your ${missing.join(", ")}.`);
      if (!/^\S+@\S+\.\S+$/.test(write.email.value.trim())) return void (out.textContent = "That email address does not look right.");
      out.textContent = `Thank you, ${write.name.value.trim().split(" ")[0]}. On a real website we would answer within one business day. This test message was not sent anywhere.`;
      write.reset();
    });

  /* ---------- search ---------- */

  const found = $("search-out");
  if (found) {
    const q = (new URLSearchParams(location.search).get("q") || "").trim();
    $("q").value = q;
    if (q) {
      const words = q.toLowerCase().split(/\s+/).map((w) => w.replace(/(es|s)$/, ""));
      const hits = Object.entries(items)
        .map(([key, it]) => {
          if (kindOf(key) === "pack") return [0];
          const name = it.name.toLowerCase(),
            rest = (it.say + " " + it.group).toLowerCase();
          const score = words.reduce((s, w) => s + (name.includes(w) ? 3 : rest.includes(w) ? 1 : -9), 0);
          return [score, key, it];
        })
        .filter(([score]) => score > 0)
        .sort((a, b) => b[0] - a[0]);
      $("search-say").textContent = hits.length ? `${hits.length} ${hits.length > 1 ? "things" : "thing"} for "${q}"` : `Nothing for "${q}". Try a simpler word, like chair, tent or balloon.`;
      const WHAT = { rent: ["Reserve", " a day", "How many"], buy: ["Add to cart", "", "How many"], cater: ["Add to quote", " a guest", "Guests"] };
      found.innerHTML = hits
        .map(([, key, it]) => {
          const [button, per, label] = WHAT[kindOf(key)];
          return `<article class="item">
  <a class="pic" href="${it.url}"><img src="assets/pic/${key.split(":")[1]}.svg" alt="${esc(it.name)}" width="200" height="150"></a>
  <h3><a href="${it.url}">${esc(it.name)}</a></h3>
  <p class="price"><b>${money(it.price)}</b>${per} <span class="quiet">${esc(it.group)}</span></p>
  <p class="say">${esc(it.say)}</p>
  <div class="add"><label>${label} <input type="number" min="${it.min || 1}" max="${it.max}" value="${it.min ? Math.max(it.min, 30) : 1}" inputmode="numeric" data-count="${key}"></label><button type="button" class="btn" data-add="${key}">${button}</button></div>
</article>`;
        })
        .join("");
    }
  }

  save();
})();
