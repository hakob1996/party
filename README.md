# party

A made-up party shop, "Fenwick & Fizz": things to rent (chairs, tables, linens, tents, dance floors, decorations,
bounce houses, tableware), party supplies to buy (balloons, plates, banners, candles, piñatas) and catering menus
priced by the guest. It exists only as a website to test things on. Nothing is rented, sold, cooked or delivered,
no order is real and no payment is taken.

Live at https://hakob1996.github.io/party/

Plain HTML, CSS and a little JavaScript. No framework and no server. What a visitor chooses is kept in their own
browser.

| Path | What it is |
| --- | --- |
| `data/shop.mjs` | The company, its rules and prices, every rental, supply, menu, package and question. Change things here. |
| `data/pictures.mjs` | The drawing for each kind of thing |
| `build.mjs` | Makes every page from the data: `node build.mjs` |
| `index.html` | Home: the party planner that counts tables and chairs, and the three doors: rent, buy, eat |
| `rentals.html`, `rentals/`, `rent/` | Rentals: the overview, one page per kind, one page per item (made by the build) |
| `supplies.html`, `supplies/`, `buy/` | Supplies: the same three levels (made by the build) |
| `catering.html`, `catering/` | The menus and one page per menu (made by the build) |
| `packages.html` | Ready-made rental sets, 12% less than their items one by one |
| `cart.html` | "Your party": the date, delivery or pickup, the total with deposit, and the order form |
| `delivery.html`, `questions.html`, `contact.html`, `search.html` | Delivery areas with a ZIP check, questions and answers, the contact form, search |
| `assets/` | The stylesheet, the script, the pictures and `data.js`, which the build writes for the script |
| `tests/zib-talk.js` | For testing: types a list of questions to Zib when the address asks for it (`?zibtest=first question\|second question`). It does nothing otherwise. |

After changing anything in `data/` or `build.mjs`, run `node build.mjs` and commit the pages it makes.

## Where Zib is

Zib, the AI helper, is one line. It is written once, in the `page()` function in `build.mjs`, just before `</body>`:

```html
<script src="https://heyzib.com/zib.js" data-site="z-27d87c29de31a1ab" async></script>
```

`page()` is the frame every page shares, so the build puts that line at the end of every page it makes.
To take Zib off the website, delete that line and build again.
