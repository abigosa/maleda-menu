(function () {
  "use strict";
  var M = window.MALEDA;
  var T = {
    en: { location: "Kilimani · B-Arcade Mall", table: "Table", takeawayPill: "Takeaway & delivery", viewOrder: "View order", yourOrder: "Your order",
      total: "Total", howGet: "How would you like it?", dine: "Dine-in", takeaway: "Takeaway", delivery: "Delivery", tableNo: "Table number",
      name: "Your name", phone: "Phone number", address: "Delivery address", addressPh: "Building, street, apartment, landmark",
      deliveryFee: "We'll confirm the <b>delivery fee</b> and time on WhatsApp.", payment: "Payment", cash: "Cash at counter",
      mpesa: "Pay <b>KSh {t}</b> by M-Pesa <b>Send Money</b> to <b>{p}</b> (Maleda), then share the confirmation SMS in the WhatsApp chat.",
      cashNote: "Pay at the counter when you collect or finish your meal.", cashDel: "Pay the rider in cash on delivery.",
      notes: "Notes (optional)", notesPh: "e.g. less spicy, extra injera", send: "Send order on WhatsApp", add: "Add", out: "Sold out",
      empty: "Your order is empty.", added: "Added", needType: "Please choose dine-in, takeaway or delivery.", needTable: "Please enter your table number.",
      needName: "Please enter your name.", needPhone: "Please enter your phone number.", needAddr: "Please enter your delivery address.",
      needPay: "Please choose how you'll pay.", footer: "Maleda Ethiopian Café · Kilimani, B-Arcade Mall, Nairobi", sent: "Opening WhatsApp…" },
    sw: { location: "Kilimani · B-Arcade Mall", table: "Meza", takeawayPill: "Chukua & usafirishaji", viewOrder: "Angalia oda", yourOrder: "Oda yako",
      total: "Jumla", howGet: "Ungependa vipi?", dine: "Kula hapa", takeaway: "Chukua", delivery: "Letewa", tableNo: "Namba ya meza",
      name: "Jina lako", phone: "Namba ya simu", address: "Anwani ya kuletewa", addressPh: "Jengo, barabara, nyumba, alama",
      deliveryFee: "Tutathibitisha <b>gharama ya usafirishaji</b> na muda kwenye WhatsApp.", payment: "Malipo", cash: "Taslimu kaunta",
      mpesa: "Lipa <b>KSh {t}</b> kwa M-Pesa <b>Tuma Pesa</b> kwa <b>{p}</b> (Maleda), kisha tuma ujumbe wa uthibitisho kwenye WhatsApp.",
      cashNote: "Lipa kaunta ukichukua au ukimaliza kula.", cashDel: "Mlipe msafirishaji taslimu ukipokea.",
      notes: "Maelezo (hiari)", notesPh: "mf. pilipili kidogo, injera zaidi", send: "Tuma oda kwa WhatsApp", add: "Ongeza", out: "Imeisha",
      empty: "Oda yako haina kitu.", added: "Imeongezwa", needType: "Tafadhali chagua kula hapa, chukua au letewa.", needTable: "Tafadhali weka namba ya meza.",
      needName: "Tafadhali weka jina lako.", needPhone: "Tafadhali weka namba ya simu.", needAddr: "Tafadhali weka anwani.",
      needPay: "Tafadhali chagua njia ya malipo.", footer: "Maleda Ethiopian Café · Kilimani, B-Arcade Mall, Nairobi", sent: "Inafungua WhatsApp…" },
    am: { location: "ኪሊማኒ · ቢ-አርኬድ ሞል", table: "ጠረጴዛ", takeawayPill: "ይዞ መሄድ እና ማድረስ", viewOrder: "ትዕዛዝ ይመልከቱ", yourOrder: "የእርስዎ ትዕዛዝ",
      total: "ጠቅላላ", howGet: "እንዴት ይፈልጋሉ?", dine: "እዚሁ", takeaway: "ይዞ መሄድ", delivery: "ማድረስ", tableNo: "የጠረጴዛ ቁጥር",
      name: "ስምዎ", phone: "ስልክ ቁጥር", address: "የማድረሻ አድራሻ", addressPh: "ህንፃ፣ መንገድ፣ ቤት ቁጥር፣ ምልክት",
      deliveryFee: "<b>የማድረሻ ክፍያ</b> እና ሰዓት በዋትስአፕ እናረጋግጣለን።", payment: "ክፍያ", cash: "በካውንተር ጥሬ ገንዘብ",
      mpesa: "<b>KSh {t}</b> በኤም-ፔሳ <b>Send Money</b> ወደ <b>{p}</b> (ማለዳ) ይላኩ፣ ከዚያ የማረጋገጫ መልዕክቱን በዋትስአፕ ያጋሩ።",
      cashNote: "ሲወስዱ ወይም ምግብዎን ሲጨርሱ በካውንተር ይክፈሉ።", cashDel: "ሲደርስዎ ለአድራሹ በጥሬ ገንዘብ ይክፈሉ።",
      notes: "ማስታወሻ (አማራጭ)", notesPh: "ለምሳሌ ቅመም ይቀንስ፣ ተጨማሪ እንጀራ", send: "ትዕዛዙን በዋትስአፕ ይላኩ", add: "ጨምር", out: "አልቋል",
      empty: "ትዕዛዝዎ ባዶ ነው።", added: "ተጨምሯል", needType: "እባክዎ እዚሁ፣ ይዞ መሄድ ወይም ማድረስ ይምረጡ።", needTable: "እባክዎ የጠረጴዛ ቁጥር ያስገቡ።",
      needName: "እባክዎ ስምዎን ያስገቡ።", needPhone: "እባክዎ ስልክ ቁጥር ያስገቡ።", needAddr: "እባክዎ አድራሻ ያስገቡ።",
      needPay: "እባክዎ የክፍያ መንገድ ይምረጡ።", footer: "ማለዳ የኢትዮጵያ ካፌ · ኪሊማኒ፣ ቢ-አርኬድ ሞል፣ ናይሮቢ", sent: "ዋትስአፕ በመክፈት ላይ…" }
  };

  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var params = new URLSearchParams(location.search);
  var tableParam = (params.get("t") || params.get("table") || "").trim();
  var mode = /^\d{1,3}$/.test(tableParam) ? "dine" : (tableParam === "takeaway" || tableParam === "delivery" ? tableParam : "");
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("maleda." + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("maleda." + k, JSON.stringify(v)); } catch (e) {} }
  };
  var lang = store.get("lang", "en");
  if (!T[lang]) lang = "en";
  var cart = store.get("cart", {});
  var soldOut = {};
  var byId = {};
  M.categories.forEach(function (c) { c.items.forEach(function (it) { byId[it.id] = it; }); });
  Object.keys(cart).forEach(function (id) { if (!byId[id] || cart[id] < 1) delete cart[id]; });

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function ksh(n) { return "KSh " + n.toLocaleString("en-KE"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function L(o) { return (o && (o[lang] || o.en)) || ""; }

  function renderStatic() {
    document.documentElement.lang = lang;
    document.body.classList.toggle("am", lang === "am");
    $$("[data-t]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-t")); });
    $$("[data-tp]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-tp")); });
    $$(".langs button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    $("#tablePill").textContent = mode === "dine" ? t("table") + " " + tableParam : t("takeawayPill");
    $("#phoneFoot").textContent = M.phoneDisplay;
  }

  function qtyControl(id) {
    var q = cart[id] || 0;
    if (soldOut[id]) return '<span class="badge-out">' + esc(t("out")) + "</span>";
    if (!q) return '<button class="add" data-add="' + id + '">+ ' + esc(t("add")) + "</button>";
    return '<span class="qty"><button data-dec="' + id + '" aria-label="−">−</button><span>' + q + '</span><button data-add="' + id + '" aria-label="+">+</button></span>';
  }

  function renderMenu() {
    var nav = "", html = "";
    M.categories.forEach(function (c) {
      nav += '<a href="#c-' + c.id + '" data-cat="' + c.id + '">' + esc(L(c.name)) + "</a>";
      html += '<section class="cat" id="c-' + c.id + '"><h2>' + esc(L(c.name)) + "</h2>";
      c.items.forEach(function (it) {
        var alt = lang === "am" ? it.name.en : it.name.am;
        html += '<article class="item' + (it.img ? " feat" : "") + (soldOut[it.id] ? " out" : "") + '">' +
          (it.img ? '<div class="ph" style="background-image:url(' + it.img + ')" role="img" aria-label="' + esc(it.name.en) + '"></div>' : "") +
          '<div class="body"><h3>' + esc(L(it.name)) + '</h3><p class="alt">' + esc(alt) + "</p>" +
          (it.desc ? '<p class="desc">' + esc(L(it.desc)) + "</p>" : "") +
          '<div class="row"><span class="price">' + ksh(it.price) + '</span><span id="q-' + it.id + '">' + qtyControl(it.id) + "</span></div></div></article>";
      });
      html += "</section>";
    });
    $("#catNav").innerHTML = nav;
    $("#menu").innerHTML = html;
    spy();
  }

  function count() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k]; }, 0); }
  function total() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k] * byId[k].price; }, 0); }

  function renderCart() {
    store.set("cart", cart);
    Object.keys(byId).forEach(function (id) { var el = document.getElementById("q-" + id); if (el) el.innerHTML = qtyControl(id); });
    var n = count();
    $("#bar").classList.toggle("hidden", n === 0 || !$("#sheet").classList.contains("hidden"));
    $("#barCount").textContent = n;
    $("#barTotal").textContent = ksh(total());
    var lines = "";
    Object.keys(cart).forEach(function (id) {
      var it = byId[id];
      lines += '<div class="line"><div class="n">' + esc(L(it.name)) + '<div class="s">' + ksh(it.price) + (soldOut[id] ? " · " + esc(t("out")) : "") +
        '</div></div><span class="qty"><button data-dec="' + id + '">−</button><span>' + cart[id] + '</span><button data-add="' + id + '">+</button></span></div>';
    });
    $("#lines").innerHTML = lines || '<p class="empty">' + esc(t("empty")) + "</p>";
    $("#sheetTotal").textContent = ksh(total());
    renderForm();
  }

  function val(name) { var el = document.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ""; }

  function renderForm() {
    var type = val("type"), pay = val("pay");
    $("#f-table").classList.toggle("hidden", type !== "dine");
    $("#f-phone").classList.toggle("hidden", type === "dine");
    $("#f-addr").classList.toggle("hidden", type !== "delivery");
    $("#delNote").classList.toggle("hidden", type !== "delivery");
    var note = $("#mpesaNote");
    if (pay === "mpesa") note.innerHTML = t("mpesa").replace("{t}", total().toLocaleString("en-KE")).replace("{p}", M.phoneDisplay);
    else if (pay === "cash") note.innerHTML = type === "delivery" ? t("cashDel") : t("cashNote");
    note.classList.toggle("hidden", !pay);
    $("#err").classList.add("hidden");
  }

  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 1200); }

  function openSheet(open) {
    $("#sheet").classList.toggle("hidden", !open);
    $("#sheetBg").classList.toggle("hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
    renderCart();
  }

  function fail(k, el) { var e = $("#err"); e.textContent = t(k); e.classList.remove("hidden"); if (el) el.focus(); return false; }

  function send() {
    if (!count()) return fail("empty");
    var type = val("type"), pay = val("pay");
    var table = $("#table").value.trim(), name = $("#name").value.trim(), phone = $("#phone").value.trim(), addr = $("#addr").value.trim(), notes = $("#notes").value.trim();
    if (!type) return fail("needType");
    if (type === "dine" && !table) return fail("needTable", $("#table"));
    if (!name) return fail("needName", $("#name"));
    if (type !== "dine" && phone.replace(/\D/g, "").length < 9) return fail("needPhone", $("#phone"));
    if (type === "delivery" && !addr) return fail("needAddr", $("#addr"));
    if (!pay) return fail("needPay");
    store.set("customer", { name: name, phone: phone, addr: addr });
    var d = new Date();
    var ref = "M" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0") + "-" + Math.random().toString(36).slice(2, 4).toUpperCase();
    var typeTxt = type === "dine" ? "Dine-in, Table " + table : type === "takeaway" ? "Takeaway" : "Delivery";
    var msg = ["*New order " + ref + " · Maleda*", "", "*" + typeTxt + "*"];
    Object.keys(cart).forEach(function (id) { var it = byId[id]; msg.push(cart[id] + " × " + it.name.en + " (" + it.name.am + ") · " + ksh(it.price * cart[id])); });
    msg.push("", "*Total: " + ksh(total()) + "*" + (type === "delivery" ? " + delivery fee" : ""));
    msg.push("Payment: " + (pay === "mpesa" ? "M-Pesa Send Money to " + M.phoneDisplay : "Cash" + (type === "delivery" ? " on delivery" : " at counter")));
    msg.push("", "Name: " + name);
    if (type !== "dine") msg.push("Phone: " + phone);
    if (type === "delivery") msg.push("Address: " + addr);
    if (notes) msg.push("Notes: " + notes);
    msg.push("Language: " + { en: "English", sw: "Swahili", am: "Amharic" }[lang]);
    toast(t("sent"));
    var url = "https://wa.me/" + M.phone + "?text=" + encodeURIComponent(msg.join("\n"));
    cart = {}; store.set("cart", cart);
    setTimeout(function () { openSheet(false); }, 400);
    window.location.href = url;
  }

  function spy() {
    var links = $$("#catNav a");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          var id = e.target.id.slice(2);
          links.forEach(function (a) { a.classList.toggle("on", a.dataset.cat === id); if (a.dataset.cat === id) a.scrollIntoView({ inline: "center", block: "nearest" }); });
        }
      });
    }, { rootMargin: "-130px 0px -60% 0px" });
    $$("section.cat").forEach(function (s) { io.observe(s); });
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"), d = e.target.closest("[data-dec]"), lb = e.target.closest("[data-lang]");
    if (a) { var id = a.dataset.add; if (soldOut[id]) return; var first = !cart[id]; cart[id] = (cart[id] || 0) + 1; renderCart(); if (first && $("#sheet").classList.contains("hidden")) toast(t("added")); }
    else if (d) { var id2 = d.dataset.dec; cart[id2] = (cart[id2] || 0) - 1; if (cart[id2] <= 0) delete cart[id2]; renderCart(); }
    else if (lb) { lang = lb.dataset.lang; store.set("lang", lang); renderStatic(); renderMenu(); renderCart(); }
  });
  $("#openCart").addEventListener("click", function () { openSheet(true); });
  $("#closeCart").addEventListener("click", function () { openSheet(false); });
  $("#sheetBg").addEventListener("click", function () { openSheet(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") openSheet(false); });
  $$('input[name="type"], input[name="pay"]').forEach(function (r) { r.addEventListener("change", renderForm); });
  $("#send").addEventListener("click", send);

  // prefill
  var c = store.get("customer", {});
  $("#name").value = c.name || ""; $("#phone").value = c.phone || ""; $("#addr").value = c.addr || "";
  if (mode) { var r = document.querySelector('input[name="type"][value="' + mode + '"]'); if (r) r.checked = true; }
  if (mode === "dine") $("#table").value = tableParam;

  renderStatic(); renderMenu(); renderCart();

  // sold-out list from the admin page (Cloudflare Pages Function). Fails quietly when offline or not set up.
  fetch("/api/stock", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || !Array.isArray(j.out)) return;
    soldOut = {}; j.out.forEach(function (id) { soldOut[id] = true; });
    renderMenu(); renderCart();
  }).catch(function () {});
})();
