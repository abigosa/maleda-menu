(function () {
  "use strict";
  var M = window.MALEDA;
  var T = {
    en: { instTitle: "Get the Maleda app", instText: "Add Maleda to your home screen to order in one tap next time. No app store needed.", instIos: "Tap {s} <b>Share</b>, then <b>Add to Home Screen</b>.", instBtn: "Install", instOk: "Got it", instLater: "Not now", getApp: "📲 Install the Maleda app", instDone: "Maleda added to your home screen",
      h1: "Taste", h2: "Ethiopia", h3: "at Maleda", lead: "Real Ethiopian food, made fresh every morning in Kilimani. Order from your table in three taps.", s1: "Pick your dishes", s2: "Send the order on WhatsApp", s3: "Pay cash or M-Pesa", cta: "See the menu", picksEyebrow: "Chef's picks", picksTitle: "House favourites", cravEyebrow: "Categories", cravTitle: "What are you craving?", menuEyebrow: "Full menu", menuTitle: "Pick your plate", visitTitle: "Come say selam", map: "Open map", items: "items", sticker: "ORDER ON WHATSAPP • SCAN • EAT • ",
      location: "Kilimani · B-Arcade Mall", table: "Table", takeawayPill: "Takeaway & delivery", viewOrder: "View order", yourOrder: "Your order",
      total: "Total", howGet: "How would you like it?", dine: "Dine-in", takeaway: "Takeaway", delivery: "Delivery", tableNo: "Table number",
      name: "Your name", phone: "Phone number", address: "Delivery address", addressPh: "Building, street, apartment, landmark",
      deliveryFee: "We'll confirm the <b>delivery fee</b> and time on WhatsApp.", payment: "Payment", cash: "Cash at counter",
      mpesa: "Pay <b>KSh {t}</b> by M-Pesa <b>Send Money</b> to <b>{p}</b> (Maleda), then share the confirmation SMS in the WhatsApp chat.",
      cashNote: "Pay at the counter when you collect or finish your meal.", cashDel: "Pay the rider in cash on delivery.",
      notes: "Notes (optional)", notesPh: "e.g. less spicy, extra injera", send: "Send order on WhatsApp", add: "Add", out: "Sold out",
      empty: "Your order is empty.", added: "Added", needType: "Please choose dine-in, takeaway or delivery.", needTable: "Please enter your table number.",
      needName: "Please enter your name.", needPhone: "Please enter your phone number.", needAddr: "Please enter your delivery address.",
      needPay: "Please choose how you'll pay.", footer: "Maleda Ethiopian Café · Kilimani, B-Arcade Mall, Nairobi", sent: "Opening WhatsApp…" },
    sw: { instTitle: "Pata app ya Maleda", instText: "Weka Maleda kwenye skrini yako ili kuagiza kwa mguso mmoja. Hakuna haja ya app store.", instIos: "Gusa {s} <b>Share</b>, kisha <b>Add to Home Screen</b>.", instBtn: "Weka", instOk: "Sawa", instLater: "Baadaye", getApp: "📲 Weka app ya Maleda", instDone: "Maleda imewekwa kwenye skrini yako",
      h1: "Onja", h2: "Ethiopia", h3: "kwa Maleda", lead: "Chakula halisi cha Kiethiopia, kinapikwa kila asubuhi Kilimani. Agiza ukiwa mezani kwa hatua tatu.", s1: "Chagua vyakula", s2: "Tuma oda kwa WhatsApp", s3: "Lipa taslimu au M-Pesa", cta: "Ona menyu", picksEyebrow: "Chaguo la mpishi", picksTitle: "Vipendwa vyetu", cravEyebrow: "Aina", cravTitle: "Unatamani nini?", menuEyebrow: "Menyu kamili", menuTitle: "Chagua sahani", visitTitle: "Karibu Maleda", map: "Fungua ramani", items: "vyakula", sticker: "AGIZA KWA WHATSAPP • SKANI • KULA • ",
      location: "Kilimani · B-Arcade Mall", table: "Meza", takeawayPill: "Chukua & usafirishaji", viewOrder: "Angalia oda", yourOrder: "Oda yako",
      total: "Jumla", howGet: "Ungependa vipi?", dine: "Kula hapa", takeaway: "Chukua", delivery: "Letewa", tableNo: "Namba ya meza",
      name: "Jina lako", phone: "Namba ya simu", address: "Anwani ya kuletewa", addressPh: "Jengo, barabara, nyumba, alama",
      deliveryFee: "Tutathibitisha <b>gharama ya usafirishaji</b> na muda kwenye WhatsApp.", payment: "Malipo", cash: "Taslimu kaunta",
      mpesa: "Lipa <b>KSh {t}</b> kwa M-Pesa <b>Tuma Pesa</b> kwa <b>{p}</b> (Maleda), kisha tuma ujumbe wa uthibitisho kwenye WhatsApp.",
      cashNote: "Lipa kaunta ukichukua au ukimaliza kula.", cashDel: "Mlipe msafirishaji taslimu ukipokea.",
      notes: "Maelezo (hiari)", notesPh: "mf. pilipili kidogo, injera zaidi", send: "Tuma oda kwa WhatsApp", add: "Ongeza", out: "Imeisha",
      empty: "Oda yako haina kitu.", added: "Imeongezwa", needType: "Tafadhali chagua kula hapa, chukua au letewa.", needTable: "Tafadhali weka namba ya meza.",
      needName: "Tafadhali weka jina lako.", needPhone: "Tafadhali weka namba ya simu.", needAddr: "Tafadhali weka anwani.",
      needPay: "Tafadhali chagua njia ya malipo.", footer: "Maleda Ethiopian Café · Kilimani, B-Arcade Mall, Nairobi", sent: "Inafungua WhatsApp…" },
    am: { instTitle: "የማለዳ መተግበሪያ", instText: "በሚቀጥለው ጊዜ በአንድ ንክኪ ለማዘዝ ማለዳን በስልክዎ መነሻ ገጽ ላይ ያስቀምጡ።", instIos: "{s} <b>Share</b> ይንኩ፣ ከዚያ <b>Add to Home Screen</b> ይምረጡ።", instBtn: "ጫን", instOk: "እሺ", instLater: "አሁን አይደለም", getApp: "📲 የማለዳ መተግበሪያ ይጫኑ", instDone: "ማለዳ በመነሻ ገጽዎ ላይ ተቀምጧል",
      h1: "የኢትዮጵያ", h2: "ጣዕም", h3: "በማለዳ", lead: "በየማለዳው በኪሊማኒ ትኩስ የሚዘጋጅ እውነተኛ የኢትዮጵያ ምግብ። ከጠረጴዛዎ በሶስት ንክኪ ይዘዙ።", s1: "ምግብዎን ይምረጡ", s2: "ትዕዛዙን በዋትስአፕ ይላኩ", s3: "በጥሬ ገንዘብ ወይም በኤም-ፔሳ ይክፈሉ", cta: "ሜኑውን ይመልከቱ", picksEyebrow: "የሼፍ ምርጫ", picksTitle: "ተወዳጆቻችን", cravEyebrow: "ምድቦች", cravTitle: "ምን ይፈልጋሉ?", menuEyebrow: "ሙሉ ሜኑ", menuTitle: "ሳህንዎን ይምረጡ", visitTitle: "እንኳን ደህና መጡ", map: "ካርታ ይክፈቱ", items: "ምግቦች", sticker: "ORDER ON WHATSAPP • ማለዳ • ",
      location: "ኪሊማኒ · ቢ-አርኬድ ሞል", table: "ጠረጴዛ", takeawayPill: "ይዞ መሄድ እና ማድረስ", viewOrder: "ትዕዛዝ ይመልከቱ", yourOrder: "የእርስዎ ትዕዛዝ",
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
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("maleda." + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("maleda." + k, JSON.stringify(v)); } catch (e) {} }
  };
  // Remember a scanned table for 3 hours, so opening the installed app at the table keeps the table number.
  if (/^\d{1,3}$/.test(tableParam)) store.set("table", { t: tableParam, at: Date.now() });
  else if (!tableParam) { var lt = store.get("table", null); if (lt && Date.now() - lt.at < 3 * 3600e3) tableParam = lt.t; }
  var mode = /^\d{1,3}$/.test(tableParam) ? "dine" : (tableParam === "takeaway" || tableParam === "delivery" ? tableParam : "");
  var lang = store.get("lang", "en"); if (!T[lang]) lang = "en";
  var cart = store.get("cart", {});
  var soldOut = {}, openId = null;
  var byId = {}, catOf = {};
  M.categories.forEach(function (c) { c.items.forEach(function (it) { byId[it.id] = it; catOf[it.id] = c; }); });
  Object.keys(cart).forEach(function (id) { if (!byId[id] || cart[id] < 1) delete cart[id]; });
  var CRAVE_IMG = { breakfast: "img/ful.webp", lunch: "img/doro-wet.webp", fasting: "leaf", drinks: "img/symbol-dark.svg" };
  var LEAF = '<svg viewBox="0 0 64 64" width="58" height="58" aria-hidden="true"><path d="M50 10C24 10 12 26 14 50c22 2 38-10 36-40z" fill="#A9C98B"/><path d="M14 50C26 36 34 28 44 18" stroke="#1F5A43" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';

  function t(k) { return (T[lang] && T[lang][k]) || T.en[k] || k; }
  function ksh(n) { return "KSh " + n.toLocaleString("en-KE"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function L(o) { return (o && (o[lang] || o.en)) || ""; }
  function alt(it) { return lang === "am" ? it.name.en : it.name.am; }
  function buzz() { if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) {} }

  function renderStatic() {
    document.documentElement.lang = lang;
    document.body.classList.toggle("am", lang === "am");
    $$("[data-t]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-t")); });
    $$("[data-tp]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-tp")); });
    $$(".langs button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    $(".hero-title").setAttribute("aria-label", t("h1") + " " + t("h2") + " " + t("h3"));
    $("#tablePill").textContent = mode === "dine" ? t("table") + " " + tableParam : t("takeawayPill");
    $("#stickerText").textContent = t("sticker");
    $("#phoneFoot").textContent = M.phoneDisplay;
    $("#waLink").href = "https://wa.me/" + M.phone;
    var words = []; M.categories.forEach(function (c) { c.items.forEach(function (it) { if (it.img || c.id === "lunch") words.push(L(it.name)); }); });
    var row = words.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
    $("#ticker").innerHTML = row + row;
  }

  function control(id, big) {
    if (soldOut[id]) return '<span class="soldout">' + esc(t("out")) + "</span>";
    var q = cart[id] || 0;
    if (big) {
      if (!q) return '<button class="add" data-add="' + id + '">+ ' + esc(t("add")) + "</button>";
      return '<span class="qty"><button data-dec="' + id + '" aria-label="−">−</button><span>' + q + '</span><button data-add="' + id + '" aria-label="+">+</button></span>';
    }
    return q ? '<span class="mini-q">×' + q + "</span>" : '<button class="mini-add" data-add="' + id + '" aria-label="' + esc(t("add")) + '">+</button>';
  }

  function renderPicks() {
    var html = "", n = 0;
    M.categories.forEach(function (c) { c.items.forEach(function (it) {
      if (!it.img) return; n++;
      html += '<article class="card" data-open="' + it.id + '"><div class="ph"><span class="tag">' + esc(L(c.name)) + '</span><img src="' + it.img + '" alt="' + esc(it.name.en) + '" loading="lazy"></div>' +
        "<h3>" + esc(L(it.name)) + '</h3><p class="alt">' + esc(alt(it)) + '</p><div class="row"><span class="price">' + ksh(it.price) + '</span><span class="c-ctl" data-ctl="' + it.id + '">' + control(it.id, true) + "</span></div></article>";
    }); });
    $("#picks").innerHTML = html;
    var d = ""; for (var i = 0; i < n; i++) d += "<i" + (i ? "" : ' class="on"') + "></i>";
    $("#picksDots").innerHTML = d;
  }

  function renderCrave() {
    $("#crave").innerHTML = M.categories.map(function (c) {
      var im = CRAVE_IMG[c.id], inner = im === "leaf" ? LEAF : '<img src="' + im + '" alt=""' + (im.indexOf(".svg") > 0 ? ' class="sym"' : "") + ">";
      return '<button class="crave" data-jump="' + c.id + '"><span class="c"' + (im === "leaf" ? ' style="background:#1F5A43"' : "") + ">" + inner + "</span><b>" + esc(L(c.name)) + "</b><small>" + c.items.length + " " + esc(t("items")) + "</small></button>";
    }).join("");
  }

  function renderMenu() {
    $("#tabs").innerHTML = M.categories.map(function (c) { return '<a href="#c-' + c.id + '" data-cat="' + c.id + '">' + esc(L(c.name)) + "</a>"; }).join("");
    var html = "";
    M.categories.forEach(function (c) {
      html += '<div class="cat" id="c-' + c.id + '"><div class="cat-h"><h3>' + esc(L(c.name)) + "</h3><span>" + c.items.length + " " + esc(t("items")) + "</span></div>";
      c.items.forEach(function (it, i) {
        var open = openId === it.id;
        html += '<div class="dish' + (open ? " open" : "") + (soldOut[it.id] ? " out" : "") + '" id="d-' + it.id + '">' +
          '<div class="dish-top" data-toggle="' + it.id + '" role="button" tabindex="0" aria-expanded="' + open + '"><span class="num">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<span class="dname"><strong>' + esc(L(it.name)) + "</strong><em>" + esc(alt(it)) + '</em></span><span class="dprice">' + ksh(it.price) + '</span><span data-ctl-mini="' + it.id + '">' + control(it.id, false) + "</span></div>" +
          '<div class="dish-body"><div><div class="dish-inner">' + (it.img ? '<img src="' + it.img + '" alt="" loading="lazy">' : "") + "<span>" + esc(L(it.desc) || "") + '</span></div><div class="ctl" data-ctl="' + it.id + '">' + control(it.id, true) + "</div></div></div></div>";
      });
      html += "</div>";
    });
    $("#menuList").innerHTML = html;
    spy();
  }

  function count() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k]; }, 0); }
  function total() { return Object.keys(cart).reduce(function (s, k) { return s + cart[k] * byId[k].price; }, 0); }

  function refreshControls() {
    $$("[data-ctl]").forEach(function (el) { el.innerHTML = control(el.getAttribute("data-ctl"), true); });
    $$("[data-ctl-mini]").forEach(function (el) { el.innerHTML = control(el.getAttribute("data-ctl-mini"), false); });
  }

  function renderCart() {
    store.set("cart", cart);
    refreshControls();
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

  function fly(from) {
    var bar = $("#bar button"); if (!from || !bar || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var a = from.getBoundingClientRect(), b = bar.getBoundingClientRect();
    var dot = document.createElement("div"); dot.className = "fly";
    dot.style.left = a.left + a.width / 2 - 10 + "px"; dot.style.top = a.top + a.height / 2 - 10 + "px";
    document.body.appendChild(dot);
    requestAnimationFrame(function () { dot.style.transform = "translate(" + (b.left + 40 - a.left - a.width / 2) + "px," + (b.top + b.height / 2 - a.top - a.height / 2) + "px) scale(.6)"; dot.style.opacity = ".2"; });
    setTimeout(function () { dot.remove(); var br = $("#bar"); br.classList.remove("bump"); void br.offsetWidth; br.classList.add("bump"); }, 600);
  }

  function openSheet(open) {
    $("#sheet").classList.toggle("hidden", !open);
    $("#sheetBg").classList.toggle("hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
    renderCart();
  }

  function fail(k, el) { var e = $("#err"); e.textContent = t(k); e.classList.remove("hidden"); if (el) el.focus(); else e.scrollIntoView({ block: "center" }); return false; }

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

  var io;
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    if (io) io.disconnect();
    var links = $$("#tabs a");
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id.slice(2);
        links.forEach(function (a) {
          var on = a.dataset.cat === id; a.classList.toggle("on", on);
          if (on) { var tb = $("#tabs"); tb.scrollTo({ left: a.offsetLeft - tb.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" }); }
        });
      });
    }, { rootMargin: "-80px 0px -65% 0px" });
    $$(".cat").forEach(function (s) { io.observe(s); });
  }

  function reveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var r = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); r.unobserve(e.target); } }); }, { threshold: 0.15 });
    els.forEach(function (e) { r.observe(e); });
  }

  function toggle(id) {
    var prev = openId; openId = openId === id ? null : id;
    if (prev) { var p = document.getElementById("d-" + prev); if (p) { p.classList.remove("open"); p.firstChild.setAttribute("aria-expanded", "false"); } }
    if (openId) { var n = document.getElementById("d-" + openId); n.classList.add("open"); n.firstChild.setAttribute("aria-expanded", "true"); }
  }

  function addItem(id, el) {
    if (soldOut[id]) return;
    var first = !cart[id];
    cart[id] = (cart[id] || 0) + 1; buzz();
    var wasHidden = $("#bar").classList.contains("hidden");
    renderCart();
    if ($("#sheet").classList.contains("hidden")) { if (!wasHidden) fly(el); if (first) toast(t("added")); }
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-add]"), d = e.target.closest("[data-dec]"), lb = e.target.closest("[data-lang]");
    var tg = e.target.closest("[data-toggle]"), jp = e.target.closest("[data-jump]"), op = e.target.closest("[data-open]");
    if (a) { addItem(a.dataset.add, a); return; }
    if (d) { var id2 = d.dataset.dec; cart[id2] = (cart[id2] || 0) - 1; if (cart[id2] <= 0) delete cart[id2]; buzz(); renderCart(); return; }
    if (lb) { lang = lb.dataset.lang; store.set("lang", lang); renderAll(); return; }
    if (tg) { toggle(tg.dataset.toggle); return; }
    if (jp) { document.getElementById("c-" + jp.dataset.jump).scrollIntoView({ behavior: "smooth" }); return; }
    if (op && !e.target.closest(".row")) { var oid = op.dataset.open; if (openId !== oid) toggle(oid); document.getElementById("d-" + oid).scrollIntoView({ behavior: "smooth", block: "center" }); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") openSheet(false);
    var tg = e.target.closest && e.target.closest("[data-toggle]");
    if (tg && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(tg.dataset.toggle); }
  });
  $("#picks").addEventListener("scroll", function () {
    var c = $("#picks"), cards = c.children; if (!cards.length) return;
    var w = cards[0].offsetWidth + 14, i = Math.round(c.scrollLeft / w);
    $$("#picksDots i").forEach(function (dot, k) { dot.classList.toggle("on", k === Math.min(i, cards.length - 1)); });
  }, { passive: true });
  $("#openCart").addEventListener("click", function () { openSheet(true); });
  $("#closeCart").addEventListener("click", function () { openSheet(false); });
  $("#sheetBg").addEventListener("click", function () { openSheet(false); });
  $$('input[name="type"], input[name="pay"]').forEach(function (r) { r.addEventListener("change", renderForm); });
  $("#send").addEventListener("click", send);

  var c = store.get("customer", {});
  $("#name").value = c.name || ""; $("#phone").value = c.phone || ""; $("#addr").value = c.addr || "";
  if (mode) { var r = document.querySelector('input[name="type"][value="' + mode + '"]'); if (r) r.checked = true; }
  if (mode === "dine") $("#table").value = tableParam;

  function renderAll() { renderStatic(); renderPicks(); renderCrave(); renderMenu(); renderCart(); }
  renderAll(); reveal();

  /* ---------- Install as app (PWA) ---------- */
  var deferred = null;
  var standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function canInstall() { return !standalone && (deferred || isIOS); }
  function instText() { $("#instText").innerHTML = isIOS && !deferred ? t("instIos").replace("{s}", '<span class="ios-share"></span>') : t("instText"); $("#instYes").textContent = isIOS && !deferred ? t("instOk") : t("instBtn"); }
  function showInstall(force) {
    if (!canInstall()) return;
    var snooze = store.get("instSnooze", 0);
    if (!force && Date.now() < snooze) return;
    instText(); $("#install").classList.remove("hidden");
  }
  function hideInstall(snoozeDays) { $("#install").classList.add("hidden"); if (snoozeDays) store.set("instSnooze", Date.now() + snoozeDays * 864e5); }
  function refreshGetApp() { $("#getApp").classList.toggle("hidden", !canInstall()); }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; refreshGetApp(); });
  window.addEventListener("appinstalled", function () { deferred = null; hideInstall(0); refreshGetApp(); toast(t("instDone")); });
  $("#instYes").addEventListener("click", function () {
    if (deferred) { deferred.prompt(); deferred.userChoice.then(function (r) { if (r.outcome !== "accepted") hideInstall(3); deferred = null; refreshGetApp(); }); $("#install").classList.add("hidden"); }
    else hideInstall(7);
  });
  $("#instNo").addEventListener("click", function () { hideInstall(3); });
  $("#getApp").addEventListener("click", function () { showInstall(true); });
  // Offer it once the guest is engaged: after their first item, or after 20 seconds on the menu.
  var offered = false;
  function offer() { if (offered) return; offered = true; setTimeout(function () { if ($("#sheet").classList.contains("hidden")) showInstall(false); }, 900); }
  setTimeout(offer, 20000);
  document.addEventListener("click", function (e) { if (e.target.closest("[data-add]")) offer(); });
  refreshGetApp();
  if ("serviceWorker" in navigator) window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  var _rs = renderStatic; renderStatic = function () { _rs(); if (!$("#install").classList.contains("hidden")) instText(); };

  fetch("/api/stock", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || !Array.isArray(j.out)) return;
    soldOut = {}; j.out.forEach(function (id) { soldOut[id] = true; });
    renderMenu(); renderPicks(); renderCart();
  }).catch(function () {});
})();
