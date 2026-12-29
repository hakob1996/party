/* For testing only. Types a list of questions to Zib, one after another, the way a visitor would in the typing bar,
   and waits for each answer before the next. It does nothing unless the address asks for it:

     index.html?zibtest=I need a TV under 200|add the small one|how much is shipping

   The questions go through the typed side of Zib, as when a visitor chooses "Type". Add &zibmode=voice to have the
   voice side answer the typed questions instead (his answers are then also spoken).
   A line that starts with @press presses the page's own button with that text, as the visitor would, and types
   nothing: ...|@press Place test order|what is my order number
   The questions are kept for this browser tab, so the talk goes on when Zib opens another page.
   When the last answer is in, the page title starts with "ZIBTEST DONE". Use a new tab for a new talk. */
(() => {
  if (window.__zibtest) return; /* Zib can change the page without a reload: one copy of this is enough */
  window.__zibtest = true;
  const KEY = "zibtest";
  const address = new URLSearchParams(location.search),
    asked = address.get("zibtest");
  let state = null;
  try {
    if (asked) sessionStorage.setItem(KEY, JSON.stringify({ lines: asked.split("|").map((s) => s.trim()).filter(Boolean), next: 0, started: false, voice: address.get("zibmode") === "voice" }));
    state = JSON.parse(sessionStorage.getItem(KEY) || "null");
  } catch {}
  if (!state || state.done) return;
  const keep = () => sessionStorage.setItem(KEY, JSON.stringify(state));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const root = () => (document.getElementById("pip-host") || {}).shadowRoot;
  const words = () => ((root() && root().getElementById("bub")) || {}).textContent || "";

  /* an answer is in when his words changed and then stayed the same for a while */
  async function answered(before, least = 6000, quiet = 7000, most = 60000) {
    const began = Date.now();
    let last = words(),
      changedAt = 0;
    while (Date.now() - began < most) {
      await sleep(500);
      const now = words();
      if (now !== last) (last = now), (changedAt = Date.now());
      const changed = changedAt || now !== before;
      if (changed && Date.now() - began > least && Date.now() - (changedAt || began) > quiet) return;
    }
  }
  async function run() {
    for (let i = 0; i < 60 && !(window.Pip && root() && root().getElementById("bar")); i++) await sleep(500);
    if (!window.Pip || !root()) return;
    await sleep(2500);
    if (!state.started) {
      state.started = true;
      keep();
      if (state.voice) window.Pip.talk();
      else {
        root().getElementById("hey").click();
        for (let i = 0; i < 20 && !root().querySelector("#chips button"); i++) await sleep(300);
        const type = [...root().querySelectorAll("#chips button")].find((b) => /type/i.test(b.textContent));
        if (type) type.click();
      }
      await answered("", 3000, 5000, 30000);
    } else await answered(words(), 8000, 7000, 40000); /* the page changed in the middle of the talk: let him finish */
    while (state.next < state.lines.length) {
      const line = state.lines[state.next++];
      keep();
      if (line.startsWith("@press ")) {
        const text = line.slice(7).trim().toLowerCase(),
          button = [...document.querySelectorAll("button,input[type=submit],a")].find((b) => (b.textContent || b.value || "").trim().toLowerCase() === text);
        if (button) button.click();
        await sleep(2500);
        continue;
      }
      const before = words(),
        bar = root().getElementById("bar");
      root().getElementById("msg").value = line;
      bar.dispatchEvent(new Event("submit", { cancelable: true }));
      await answered(before);
      await sleep(4000);
    }
    state.done = true;
    keep();
    document.title = "ZIBTEST DONE " + document.title;
  }
  document.readyState === "complete" ? run() : addEventListener("load", run);
})();
