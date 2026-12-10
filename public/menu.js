// Maleda menu data. Prices in KSh. Edit names/prices here.
// Each item: id (never change once live), price, img (optional), name/desc in en / sw / am.
window.MALEDA = {
  phone: "254182148997",          // WhatsApp + M-Pesa number (no + or spaces)
  phoneDisplay: "0182 148 997",
  categories: [
    { id: "breakfast", name: { en: "Breakfast", sw: "Kifungua kinywa", am: "ቁርስ" }, items: [
      { id: "egg-firfir-meat", price: 750, name: { en: "Egg Firfir with Meat", sw: "Firfir ya Mayai na Nyama", am: "እንቁላል ፍርፍር በስጋ" },
        desc: { en: "Shredded injera tossed with scrambled egg, meat and berbere.", sw: "Injera iliyokatwa na mayai, nyama na berbere.", am: "በእንቁላል፣ በስጋ እና በበርበሬ የተለወሰ ፍርፍር።" } },
      { id: "egg-firfir", price: 500, name: { en: "Egg Firfir", sw: "Firfir ya Mayai", am: "እንቁላል ፍርፍር" },
        desc: { en: "Shredded injera tossed with scrambled egg and berbere.", sw: "Injera iliyokatwa na mayai na berbere.", am: "በእንቁላል እና በበርበሬ የተለወሰ ፍርፍር።" } },
      { id: "egg-sandwich", price: 500, name: { en: "Egg Sandwich", sw: "Sandwichi ya Mayai", am: "እንቁላል ሳንድዊች" },
        desc: { en: "Fresh bread with seasoned egg.", sw: "Mkate mpya na mayai yaliyokolezwa.", am: "ትኩስ ዳቦ ከእንቁላል ጋር።" } },
      { id: "tuna-sandwich", price: 700, name: { en: "Tuna Sandwich", sw: "Sandwichi ya Tuna", am: "ቱና ሳንድዊች" },
        desc: { en: "Fresh bread with tuna and vegetables.", sw: "Mkate mpya na tuna na mboga.", am: "ትኩስ ዳቦ ከቱና እና ከአትክልት ጋር።" } },
      { id: "ful", price: 600, img: "img/ful.webp", name: { en: "Ful", sw: "Ful", am: "ፉል" },
        desc: { en: "Slow-cooked fava beans with egg, cheese, tomato, chilli and fresh bread.", sw: "Maharage ya fava yaliyopikwa polepole, na yai, jibini, nyanya, pilipili na mkate.", am: "በእንቁላል፣ በአይብ፣ በቲማቲም እና በቃሪያ የቀረበ ፉል ከዳቦ ጋር።" } },
      { id: "fatta", price: 600, img: "img/fatta.webp", name: { en: "Fatta", sw: "Fatta", am: "ፋታ" },
        desc: { en: "Torn bread soaked in spiced tomato sauce, with yoghurt on the side.", sw: "Mkate uliokatwa na mchuzi wa nyanya wenye viungo, na mtindi.", am: "በቅመም ቲማቲም የራሰ ዳቦ ከእርጎ ጋር።" } },
      { id: "dulet", price: 800, name: { en: "Dulet", sw: "Dulet", am: "ዱለት" },
        desc: { en: "Finely minced tripe, liver and beef with mitmita and butter.", sw: "Utumbo, maini na nyama ya ng'ombe iliyosagwa, na mitmita na siagi.", am: "በሚጥሚጣ እና በቅቤ የተዘጋጀ ዱለት።" } },
      { id: "quanta-firfir", price: 900, name: { en: "Quanta Firfir", sw: "Firfir ya Quanta", am: "ቋንጣ ፍርፍር" },
        desc: { en: "Shredded injera with Ethiopian dried beef in berbere sauce.", sw: "Injera iliyokatwa na nyama kavu ya Kiethiopia katika mchuzi wa berbere.", am: "በቋንጣ እና በበርበሬ ወጥ የተለወሰ ፍርፍር።" } },
      { id: "veg-salad", price: 600, name: { en: "Vegetable Salad", sw: "Saladi ya Mboga", am: "የአትክልት ሰላጣ" },
        desc: { en: "Fresh mixed vegetables with a light dressing.", sw: "Mboga mbichi mchanganyiko.", am: "ትኩስ የተቀላቀለ አትክልት።" } },
      { id: "kita-firfir", price: 600, name: { en: "Kita Firfir", sw: "Firfir ya Kita", am: "ቂጣ ፍርፍር" },
        desc: { en: "Torn flatbread tossed in spiced butter and berbere.", sw: "Mkate bapa uliokatwa na siagi yenye viungo na berbere.", am: "በቅቤ እና በበርበሬ የተለወሰ ቂጣ።" } },
      { id: "genfo", price: 800, name: { en: "Genfo", sw: "Genfo", am: "ገንፎ" },
        desc: { en: "Thick barley porridge with spiced butter and berbere.", sw: "Uji mzito wa shayiri na siagi yenye viungo na berbere.", am: "በቅቤ እና በበርበሬ የሚቀርብ የገብስ ገንፎ።" } }
    ]},
    { id: "lunch", name: { en: "Lunch", sw: "Chakula cha mchana", am: "ምሳ" }, items: [
      { id: "doro-wot", price: 1200, img: "img/doro-wet.webp", name: { en: "Doro Wot", sw: "Doro Wot", am: "ዶሮ ወጥ" },
        desc: { en: "Slow-simmered chicken stew in berbere with a boiled egg, served with injera.", sw: "Mchuzi wa kuku uliopikwa polepole kwa berbere na yai, pamoja na injera.", am: "በበርበሬ የተሰራ የዶሮ ወጥ ከእንቁላል እና ከእንጀራ ጋር።" } },
      { id: "kikil", price: 900, name: { en: "Kikil", sw: "Kikil", am: "ቅቅል" },
        desc: { en: "Mild, hearty lamb or beef broth with tender meat.", sw: "Supu nzito ya nyama laini.", am: "ለስላሳ ስጋ ያለው ቅቅል።" } },
      { id: "shekla-tibs", price: 1000, img: "img/shekla-tibs.webp", name: { en: "Shekla Tibs", sw: "Shekla Tibs", am: "ሸክላ ጥብስ" },
        desc: { en: "Sizzling beef tibs served in a hot clay pot with onion, pepper and rosemary.", sw: "Nyama ya kukaanga ikitolewa kwenye chungu cha udongo cha moto.", am: "በጋለ ሸክላ የሚቀርብ ጥብስ ከሽንኩርት እና ከቃሪያ ጋር።" } },
      { id: "keywot", price: 1200, img: "img/keywot.webp", name: { en: "Key Wot", sw: "Key Wot", am: "ቀይ ወጥ" },
        desc: { en: "Rich beef stew in red berbere sauce, served with injera.", sw: "Mchuzi mzito wa nyama ya ng'ombe kwa berbere nyekundu, pamoja na injera.", am: "በበርበሬ የተሰራ የበሬ ቀይ ወጥ ከእንጀራ ጋር።" } },
      { id: "gomen-besiga", price: 1000, name: { en: "Gomen be Siga", sw: "Sukuma na Nyama", am: "ጎመን በስጋ" },
        desc: { en: "Collard greens cooked with beef.", sw: "Sukuma wiki iliyopikwa na nyama.", am: "በስጋ የተሰራ ጎመን።" } },
      { id: "tibs", price: 1000, name: { en: "Tibs", sw: "Tibs", am: "ጥብስ" },
        desc: { en: "Pan-fried beef with onion, tomato and green pepper.", sw: "Nyama ya kukaanga na kitunguu, nyanya na pilipili.", am: "በሽንኩርት እና በቃሪያ የተጠበሰ ስጋ።" } },
      { id: "pasta-besiga", price: 1000, name: { en: "Pasta with Meat", sw: "Pasta na Nyama", am: "ፓስታ በስጋ" },
        desc: { en: "Ethiopian-style pasta in a spiced meat sauce.", sw: "Pasta ya Kiethiopia na mchuzi wa nyama wenye viungo.", am: "በስጋ መረቅ የተሰራ ፓስታ።" } },
      { id: "ruz-besiga", price: 1000, name: { en: "Rice with Meat", sw: "Wali na Nyama", am: "ሩዝ በስጋ" },
        desc: { en: "Rice with a spiced meat sauce.", sw: "Wali na mchuzi wa nyama wenye viungo.", am: "በስጋ መረቅ የቀረበ ሩዝ።" } },
      { id: "kitfo", price: 1500, name: { en: "Kitfo", sw: "Kitfo", am: "ክትፎ" },
        desc: { en: "Minced beef with mitmita and spiced butter, served with ayib and gomen. Ask for raw, rare or well done.", sw: "Nyama iliyosagwa na mitmita na siagi yenye viungo. Omba mbichi, nusu au iliyoiva.", am: "በሚጥሚጣ እና በቅቤ የተዘጋጀ ክትፎ ከአይብ እና ከጎመን ጋር።" } }
    ]},
    { id: "fasting", name: { en: "Fasting (Vegan)", sw: "Mfungo (Bila nyama)", am: "የፆም" }, items: [
      { id: "shiro", price: 700, name: { en: "Shiro", sw: "Shiro", am: "ሽሮ" },
        desc: { en: "Smooth, spiced chickpea stew served with injera.", sw: "Mchuzi laini wa dengu wenye viungo, pamoja na injera.", am: "ከእንጀራ ጋር የሚቀርብ ሽሮ ወጥ።" } },
      { id: "yetsom-beyaynetu", price: 1000, name: { en: "Yetsom Beyaynetu", sw: "Mchanganyiko wa Mfungo", am: "የፆም በየአይነቱ" },
        desc: { en: "A colourful platter of vegan stews and vegetables on injera.", sw: "Sahani ya michuzi na mboga mbalimbali bila nyama juu ya injera.", am: "በእንጀራ ላይ የሚቀርብ የተለያዩ የፆም ወጦች።" } },
      { id: "fasting-pasta", price: 700, name: { en: "Fasting Pasta", sw: "Pasta ya Mfungo", am: "የፆም ፓስታ" },
        desc: { en: "Pasta in a spiced vegan tomato sauce.", sw: "Pasta kwa mchuzi wa nyanya wenye viungo, bila nyama.", am: "በቅመም የቲማቲም መረቅ የተሰራ የፆም ፓስታ።" } }
    ]},
    { id: "drinks", name: { en: "Drinks", sw: "Vinywaji", am: "መጠጦች" }, items: [
      { id: "tea", price: 100, name: { en: "Tea", sw: "Chai", am: "ሻይ" } },
      { id: "coffee", price: 100, name: { en: "Ethiopian Coffee", sw: "Kahawa ya Kiethiopia", am: "ቡና" } },
      { id: "macchiato", price: 250, name: { en: "Macchiato", sw: "Macchiato", am: "ማኪያቶ" } },
      { id: "milk-tea", price: 250, name: { en: "Milk Tea", sw: "Chai ya Maziwa", am: "የወተት ሻይ" } },
      { id: "juice-mango", price: 200, name: { en: "Mango Juice", sw: "Juisi ya Embe", am: "የማንጎ ጭማቂ" } },
      { id: "juice-avocado", price: 200, name: { en: "Avocado Juice", sw: "Juisi ya Parachichi", am: "የአቮካዶ ጭማቂ" } },
      { id: "juice-mixed", price: 300, name: { en: "Mixed Fruit Juice", sw: "Juisi ya Matunda Mchanganyiko", am: "የተቀላቀለ ጭማቂ" } },
      { id: "water-1l", price: 100, name: { en: "Water 1 L", sw: "Maji lita 1", am: "ውሃ 1 ሊትር" } },
      { id: "water-half", price: 100, name: { en: "Water ½ L", sw: "Maji nusu lita", am: "ውሃ ግማሽ ሊትር" } },
      { id: "soda", price: 100, name: { en: "Soda", sw: "Soda", am: "ለስላሳ" } }
    ]}
  ]
};
