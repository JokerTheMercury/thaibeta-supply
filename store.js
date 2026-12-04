(() => {
  "use strict";
  const C = window.CATALOGUE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const baht = (n) => C.currency + n.toLocaleString("en-US");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (name, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const byId = Object.fromEntries([...C.products, ...C.rentals].map((p) => [p.id, p]));
  const catIcon = { hike: "summit", camp: "camp", climb: "crag" };

  /* ---------------- State ---------------- */
  const KEY = "tbs-pack-v1";
  let pack = load();
  const view = { cat: "all", place: "all", sort: "ref", open: null };

  function load() {
    try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v.filter((l) => byId[l.id] || l.bundle) : []; }
    catch { return []; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(pack)); } catch { /* private mode: cart lives for this visit */ } }

  /* ---------------- Hero tags ---------------- */
  $$(".tag[data-product]").forEach((el) => {
    const p = byId[el.dataset.product];
    if (!p) return;
    const rental = !!p.unit;
    el.innerHTML = `
      <span class="tag-ref">${p.ref}</span>
      <span class="tag-name">${esc(p.name)}</span>
      <span class="tag-price">${baht(p.price)}${rental ? `<small> / ${p.unit}</small>` : ""}</span>
      ${rental
        ? `<a class="btn btn-road btn-sm" href="#rent">Book kit</a>`
        : p.sizes
          ? `<button type="button" class="btn btn-road btn-sm" data-action="detail" data-id="${p.id}">Choose size</button>`
          : `<button type="button" class="btn btn-road btn-sm" data-action="add" data-id="${p.id}">Add to pack</button>`}`;
  });

  /* ---------------- Legend counts ---------------- */
  $$("[data-count]").forEach((el) => {
    const n = C.products.filter((p) => p.cat === el.dataset.count).length;
    el.textContent = `${n} items`;
  });

  /* ---------------- Gazetteer index ---------------- */
  const list = $("#gazetteer");
  function filtered() {
    let items = C.products.filter((p) => (view.cat === "all" || p.cat === view.cat) && (view.place === "all" || p.place === view.place));
    if (view.sort === "price-asc") items.sort((a, b) => a.price - b.price);
    else if (view.sort === "price-desc") items.sort((a, b) => b.price - a.price);
    else items.sort((a, b) => a.ref.localeCompare(b.ref));
    return items;
  }
  function renderIndex() {
    const items = filtered();
    if (!items.length) {
      list.innerHTML = `<li class="empty"><p>Nothing in that square yet.</p><button type="button" class="btn btn-ghost" data-action="reset-filters">Show all gear</button></li>`;
      return;
    }
    list.innerHTML = items.map((p) => {
      const open = view.open === p.id;
      return `
      <li class="entry${open ? " is-open" : ""}" data-place="${p.place}" data-id="${p.id}">
        <div class="entry-row">
          <span class="entry-ref">${p.ref}</span>
          ${icon(p.icon, "entry-icon")}
          <button type="button" class="entry-name" data-action="toggle" data-id="${p.id}" aria-expanded="${open}" aria-controls="d-${p.id}">${esc(p.name)}</button>
          <span class="leader" aria-hidden="true"></span>
          <span class="entry-price">${baht(p.price)}</span>
          ${p.sizes
            ? `<button type="button" class="btn btn-road btn-sm" data-action="toggle" data-id="${p.id}" aria-label="Choose a size for ${esc(p.name)}">Size</button>`
            : `<button type="button" class="btn btn-road btn-sm" data-action="add" data-id="${p.id}" aria-label="Add ${esc(p.name)} to pack">Add</button>`}
        </div>
        <p class="entry-used">${icon(catIcon[p.cat], "mini")} <i>${esc(p.usedAt)}</i> <span class="elev">${esc(p.elev)}</span></p>
        <div class="entry-detail" id="d-${p.id}" ${open ? "" : "hidden"}>
          <p>${esc(p.note)}</p>
          <ul class="specs">${p.specs.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
          ${p.sizes ? `
          <fieldset class="sizes">
            <legend>Size (EU)</legend>
            ${p.sizes.map((s) => `<label><input type="radio" name="size-${p.id}" value="${s}"><span>${s}</span></label>`).join("")}
          </fieldset>
          <p class="size-help">Not sure? Pick your best guess. You can swap the size free within 30 days.</p>
          <button type="button" class="btn btn-road" data-action="add" data-id="${p.id}">Add to pack</button>` : ""}
        </div>
      </li>`;
    }).join("");
  }

  function setCat(cat) {
    view.cat = cat;
    $$(".chips [data-filter]").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.filter === cat)));
    renderIndex();
  }

  /* ---------------- Locator (signature interaction) ---------------- */
  const locText = $("#locatorText");
  function locate(place, label) {
    $$(".loc-places [data-loc]").forEach((g) => g.classList.toggle("is-on", g.dataset.loc === place));
    if (locText) locText.textContent = label || "Select an item to see where we use it";
  }
  list.addEventListener("pointerover", (e) => {
    const li = e.target.closest(".entry"); if (!li) return;
    const p = byId[li.dataset.id]; locate(p.place, p.usedAt);
  });
  list.addEventListener("focusin", (e) => {
    const li = e.target.closest(".entry"); if (!li) return;
    const p = byId[li.dataset.id]; locate(p.place, p.usedAt);
  });
  list.addEventListener("pointerleave", () => locate(null));

  /* ---------------- Bundles ---------------- */
  $("#bundles").innerHTML = C.bundles.map((b) => {
    const full = b.items.reduce((s, id) => s + byId[id].price, 0);
    return `
    <li class="route">
      <div class="route-grade">${icon(b.icon)}<span>${b.grade}</span></div>
      <h3>${esc(b.name)}</h3>
      <p>${esc(b.line)}</p>
      <ul class="route-items">${b.items.map((id) => `<li>${icon(byId[id].icon, "mini")}${esc(byId[id].name)}</li>`).join("")}</ul>
      <p class="route-price"><span class="now">${baht(b.price)}</span> <s aria-label="Separately ${baht(full)}">${baht(full)}</s> <span class="save">Save ${baht(full - b.price)}</span></p>
      <button type="button" class="btn btn-road" data-action="add-bundle" data-id="${b.id}">Add kit to pack</button>
    </li>`;
  }).join("");

  /* ---------------- Rentals ---------------- */
  const today = new Date(); today.setDate(today.getDate() + 2);
  const minDate = today.toISOString().slice(0, 10);
  $("#rentals").innerHTML = C.rentals.map((r) => `
    <li class="rental">
      <div class="rental-top">${icon(r.icon, "rental-icon")}<span class="entry-ref">${r.ref}</span></div>
      <h3>${esc(r.name)}</h3>
      <p class="rental-price">${baht(r.price)} <small>/ ${r.unit}</small></p>
      <p>${esc(r.contains)}.</p>
      <p class="entry-used">${icon("pin", "mini")}<i>${esc(r.usedAt)}</i></p>
      <form class="rental-form" data-id="${r.id}">
        <label><span>Pick-up date</span><input type="date" name="date" min="${minDate}" required></label>
        <button type="submit" class="btn btn-road">Book kit</button>
      </form>
      <p class="deposit">Refundable deposit ${baht(r.deposit)}, returned when the kit comes back.</p>
    </li>`).join("");

  /* ---------------- Pack (cart) ---------------- */
  const cartEl = $("#cart"), scrim = $("#scrim"), cartBtn = $("[data-action='open-cart']");
  let lastFocus = null;

  function lineKey(l) { return [l.id || l.bundle, l.size || "", l.date || ""].join("|"); }
  function addLine(line) {
    const k = lineKey(line);
    const found = pack.find((l) => lineKey(l) === k);
    if (found) found.qty += 1; else pack.push({ ...line, qty: 1 });
    save(); renderCart(); bump();
  }
  function linePrice(l) { return l.bundle ? C.bundles.find((b) => b.id === l.bundle).price : byId[l.id].price; }
  function lineName(l) { return l.bundle ? `${C.bundles.find((b) => b.id === l.bundle).name} kit` : byId[l.id].name; }
  function totals() {
    const sub = pack.reduce((s, l) => s + linePrice(l) * l.qty, 0);
    const deposit = pack.filter((l) => byId[l.id]?.deposit).reduce((s, l) => s + byId[l.id].deposit * l.qty, 0);
    const ship = sub === 0 || sub >= C.shipping.freeOver ? 0 : C.shipping.flat;
    return { sub, ship, deposit, total: sub + ship + deposit };
  }
  function count() { return pack.reduce((s, l) => s + l.qty, 0); }

  function renderCart() {
    $("#cartCount").textContent = count();
    const body = $("#cartBody"), foot = $("#cartFoot"), route = $("#cartRoute");
    route.innerHTML = pack.map(() => `<span class="route-pin">${icon("pin")}</span>`).join("");
    if (!pack.length) {
      body.innerHTML = `<div class="cart-empty"><p>Your pack is empty.</p><p>Start from a place on the map, or browse the index.</p><a class="btn btn-ghost" href="#index" data-action="close-cart">Browse gear</a></div>`;
      foot.innerHTML = "";
      return;
    }
    body.innerHTML = `<ul class="cart-lines">${pack.map((l, i) => {
      const p = byId[l.id];
      const meta = [l.size && `Size EU ${l.size}`, l.date && `Pick-up ${new Date(l.date + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`, p?.unit && `per ${p.unit}`].filter(Boolean).join(" · ");
      return `
      <li class="cart-line">
        ${icon(p ? p.icon : C.bundles.find((b) => b.id === l.bundle).icon, "entry-icon")}
        <div class="cl-main">
          <p class="cl-name">${esc(lineName(l))}</p>
          ${meta ? `<p class="cl-meta">${esc(meta)}</p>` : ""}
          <div class="qty" role="group" aria-label="Quantity for ${esc(lineName(l))}">
            <button type="button" class="icon-btn" data-action="dec" data-i="${i}" aria-label="One fewer">${icon("minus")}</button>
            <span aria-live="polite">${l.qty}</span>
            <button type="button" class="icon-btn" data-action="inc" data-i="${i}" aria-label="One more">${icon("plus")}</button>
          </div>
        </div>
        <p class="cl-price">${baht(linePrice(l) * l.qty)}</p>
      </li>`;
    }).join("")}</ul>`;
    const t = totals();
    const toFree = C.shipping.freeOver - t.sub;
    foot.innerHTML = `
      <dl class="sums">
        <div><dt>Gear and rentals</dt><dd>${baht(t.sub)}</dd></div>
        <div><dt>Shipping</dt><dd>${t.ship ? baht(t.ship) : "Free"}</dd></div>
        ${t.deposit ? `<div><dt>Rental deposit (refundable)</dt><dd>${baht(t.deposit)}</dd></div>` : ""}
        <div class="sum-total"><dt>Total</dt><dd>${baht(t.total)}</dd></div>
      </dl>
      ${toFree > 0 ? `<p class="free-hint">Add ${baht(toFree)} more for free shipping.</p>` : ""}
      <div class="checkout" id="checkout">
        <button type="button" class="btn btn-road btn-wide" data-action="checkout-line">Send order on LINE</button>
        <button type="button" class="btn btn-ghost btn-wide" data-action="checkout-promptpay">Pay by PromptPay</button>
      </div>`;
  }

  function orderText(no) {
    const t = totals();
    const lines = pack.map((l) => `• ${lineName(l)}${l.size ? ` (EU ${l.size})` : ""}${l.date ? ` pick-up ${l.date}` : ""} × ${l.qty} = ${baht(linePrice(l) * l.qty)}`);
    return [`ThaiBeta Supply order ${no}`, ...lines, `Shipping: ${t.ship ? baht(t.ship) : "free"}`, t.deposit ? `Deposit: ${baht(t.deposit)}` : "", `Total: ${baht(t.total)}`, "Name / phone / address:"].filter(Boolean).join("\n");
  }
  function orderNo() { return "TBS-" + Date.now().toString(36).toUpperCase().slice(-6); }

  function openCart() {
    lastFocus = document.activeElement;
    cartEl.hidden = false; scrim.hidden = false;
    requestAnimationFrame(() => { cartEl.classList.add("is-open"); scrim.classList.add("is-open"); });
    cartBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("lock");
    $(".cart-head .icon-btn").focus();
  }
  function closeCart() {
    cartEl.classList.remove("is-open"); scrim.classList.remove("is-open");
    cartBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("lock");
    const done = () => { cartEl.hidden = true; scrim.hidden = true; };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) done(); else setTimeout(done, 320);
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !cartEl.hidden) closeCart(); });
  cartEl.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = $$("button, a[href], input, select", cartEl).filter((n) => !n.disabled && n.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });

  /* ---------------- Toast + bump ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("is-on"), 2600);
  }
  function bump() {
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  }

  /* ---------------- Events ---------------- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-filter-link]");
    if (link) { setCat(link.dataset.filterLink); }
    const a = e.target.closest("[data-action]"); if (!a) return;
    const act = a.dataset.action, id = a.dataset.id;
    switch (act) {
      case "add": {
        const p = byId[id];
        if (p.sizes) {
          const picked = $(`input[name="size-${id}"]:checked`);
          if (!picked) {
            if (view.open !== id) { view.open = id; renderIndex(); }
            const fs = $(`#d-${id} .sizes`); fs?.classList.add("need"); fs?.querySelector("input")?.focus();
            toast("Pick a size first. You can swap it free within 30 days.");
            return;
          }
          addLine({ id, size: picked.value });
        } else addLine({ id });
        toast(`${p.name} added to your pack.`);
        break;
      }
      case "detail": {
        view.open = id; setCat(byId[id].cat);
        $("#index").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        setTimeout(() => $(`.entry[data-id="${id}"] .entry-name`)?.focus({ preventScroll: true }), 400);
        break;
      }
      case "toggle": view.open = view.open === id ? null : id; renderIndex(); $(`.entry[data-id="${id}"] .entry-name`)?.focus(); break;
      case "add-bundle": addLine({ bundle: id }); toast(`${C.bundles.find((b) => b.id === id).name} kit added to your pack.`); break;
      case "reset-filters": view.place = "all"; $("#placeFilter").value = "all"; setCat("all"); break;
      case "open-cart": openCart(); break;
      case "close-cart": if (!cartEl.hidden) closeCart(); break;
      case "inc": pack[+a.dataset.i].qty++; save(); renderCart(); $(`[data-action="inc"][data-i="${a.dataset.i}"]`)?.focus(); break;
      case "dec": {
        const i = +a.dataset.i; pack[i].qty--; if (pack[i].qty <= 0) pack.splice(i, 1);
        save(); renderCart(); ($(`[data-action="dec"][data-i="${i}"]`) || $(".cart-head .icon-btn")).focus(); break;
      }
      case "checkout-line": {
        const no = orderNo();
        const url = `https://line.me/R/oaMessage/${encodeURIComponent(C.line.id)}/?${encodeURIComponent(orderText(no))}`;
        $("#checkout").innerHTML = `
          <div class="pay-step">
            <p><strong>Order ${no}</strong> is ready to send. LINE opens with your order typed in. Add your name and address, and we reply with the shipping time.</p>
            ${C.line.sample ? `<p class="sample-note">Sample LINE account. Swap in the real one in products.js before launch.</p>` : ""}
            <a class="btn btn-road btn-wide" href="${url}" target="_blank" rel="noopener">Open LINE</a>
          </div>`;
        $("#checkout .btn").focus();
        break;
      }
      case "checkout-promptpay": {
        const no = orderNo(), t = totals();
        $("#checkout").innerHTML = `
          <div class="pay-step">
            <p><strong>Order ${no}</strong>. Transfer <strong>${baht(t.total)}</strong> by PromptPay to:</p>
            <p class="pp-id"><span>${esc(C.promptpay.name)}</span> <span class="tabnum">${esc(C.promptpay.id)}</span></p>
            <p>Then send the payment slip and your address on LINE <span class="tabnum">${esc(C.line.id)}</span>, with the order number in the message. We ship once the transfer arrives.</p>
            ${C.promptpay.sample ? `<p class="sample-note">Sample PromptPay number. Nothing is charged in this preview.</p>` : ""}
            <button type="button" class="btn btn-ghost btn-wide" data-action="copy-order" data-no="${no}">Copy order details</button>
          </div>`;
        $("#checkout .btn").focus();
        break;
      }
      case "copy-order":
        navigator.clipboard?.writeText(orderText(a.dataset.no)).then(() => toast("Order copied. Paste it into LINE with your slip."), () => toast("Couldn’t copy. Select and copy the order by hand."));
        break;
      case "dismiss-note": $("#previewNote").remove(); break;
    }
  });

  $$(".chips [data-filter]").forEach((b) => b.addEventListener("click", () => setCat(b.dataset.filter)));
  $(".chips").addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const bs = $$(".chips [data-filter]"); const i = bs.findIndex((b) => b.getAttribute("aria-checked") === "true");
    const n = bs[(i + (e.key === "ArrowRight" ? 1 : bs.length - 1)) % bs.length]; n.focus(); setCat(n.dataset.filter);
  });
  $("#placeFilter").addEventListener("change", (e) => { view.place = e.target.value; renderIndex(); });
  $("#sortBy").addEventListener("change", (e) => { view.sort = e.target.value; renderIndex(); });
  list.addEventListener("change", (e) => { if (e.target.matches(".sizes input")) e.target.closest(".sizes").classList.remove("need"); });

  $("#rentals").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, date = f.date.value;
    if (!date) { f.date.focus(); return; }
    addLine({ id: f.dataset.id, date });
    toast(`${byId[f.dataset.id].name} booked for pick-up. It's in your pack.`);
  });

  renderIndex();
  renderCart();
})();
