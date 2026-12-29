/**
 * V-TRIP — Structured Data Source
 * 6-Day Vietnam Anniversary Trip · Bangalore (BLR) ↔ Vietnam
 * Mon Feb 22 (night) → Sun Feb 28 (night), 2027 · Anniversary: Fri Feb 26, 2027
 *
 * Edit values below to customize times, prices, hotels, or notes.
 * Reference exchange rates (Dec 29, 2026):
 *   1 INR ≈ 277 VND  |  100,000 VND ≈ ₹361  |  1 USD ≈ ₹92.43  |  1 USD ≈ 26,300 VND
 */

window.VTRIP_DATA = {
  meta: {
    title: "Vietnam Anniversary Escape",
    subtitle: "Hanoi · Lan Ha Bay · Hoi An · Da Nang",
    datesLabel: "Feb 23 – Feb 28, 2027",
    flightWindowLabel: "Departs Mon Feb 22, 23:40 IST · Returns Sun Feb 28, 22:25 IST",
    departureIso: "2027-02-22T23:40:00+05:30",
    anniversaryDate: "Friday, February 26, 2027",
    leaveDays: "Only 4 weekday leaves (Tue–Fri)",
    timeDiff: "Vietnam is +1 hr 30 min ahead of IST",
    rates: {
      inrToVnd: 277,
      usdToInr: 92.43,
      usdToVnd: 26300,
      asOf: "Dec 29, 2026"
    },
    quickFacts: [
      { label: "Duration", value: "6 Full Days / 5 Nights" },
      { label: "Celebration", value: "Fri, Feb 26 · Hoi An" },
      { label: "Direct Flights", value: "BLR ↔ HAN Daily" },
      { label: "Ground Target", value: "₹35k – ₹65k / person" },
      { label: "Tết 2027", value: "Feb 6 (trip is post-Tết)" }
    ]
  },

  days: [
    {
      id: "day-0",
      dayNum: "Eve",
      date: "Mon, Feb 22",
      region: "hanoi",
      regionLabel: "Departure",
      title: "Overnight Flight: Bengaluru to Hanoi",
      summary: "Board the direct late-night flight after work — wake up fresh in Hanoi at dawn.",
      weather: "BLR 22°C → HAN 16°C on arrival",
      stay: "Overnight onboard flight",
      image: null,
      isAnniversary: false,
      highlights: ["Direct BLR → HAN", "No weekday leave needed Mon"],
      schedule: [
        {
          time: "20:40 IST",
          title: "Arrive at BLR Terminal 2",
          detail: "International check-in opens ~3 hrs prior. Carry printed e-visa, hotel/cruise confirmations, passport (>6 months validity), and return ticket.",
          tag: "Logistics"
        },
        {
          time: "23:40 IST",
          title: "Depart BLR → HAN (VN 982)",
          detail: "Vietnam Airlines direct Airbus A321 (4h 35m, full-service with meal & baggage). Budget alternative: IndiGo 6E 1635 departing 23:30 → arriving 05:55.",
          tag: "Flight"
        }
      ],
      tip: "Pack a light jacket, scarf, socks, and eye mask in your cabin bag — Hanoi mornings in late February feel crisp (~15–17°C)."
    },
    {
      id: "day-1",
      dayNum: "Day 1",
      date: "Tue, Feb 23",
      region: "hanoi",
      regionLabel: "Hanoi",
      title: "Old Quarter Charm, Egg Coffee & Train Street",
      summary: "Ease into northern Vietnam with steaming phở, 1,000-year-old temples, lake strolls, and a glowing Old Quarter evening food crawl.",
      weather: "15°C – 21°C · Cool, light mist",
      stay: "3★ Old Quarter Hotel, Hanoi (Night 1)",
      image: "assets/hanoi_train_street.jpg",
      imageAlt: "Cozy lantern-lit cafe lane along vintage railway tracks in Hanoi Old Quarter with egg coffee",
      isAnniversary: false,
      highlights: ["Egg Coffee", "Temple of Literature", "Train Street", "Street Food Crawl"],
      schedule: [
        {
          time: "05:45",
          title: "Land at Noi Bai (HAN T2) & Transfer",
          detail: "Clear immigration, activate eSIM / pick up Viettel SIM, withdraw ~2M VND cash at ATM (skip airport forex counters for better rates), and take Grab to Old Quarter (~35–45 min, ~300k VND / ₹1,080).",
          tag: "Arrival"
        },
        {
          time: "08:30",
          title: "First Phở & Egg Coffee",
          detail: "Warm up with classic Phở Bò at Phở Gia Truyền Bát Đàn or Phở Thìn, followed by velvety cà phê trứng (egg coffee) at Cafe Giảng (39 Nguyễn Hữu Huân).",
          tag: "Food"
        },
        {
          time: "10:30",
          title: "Temple of Literature (Văn Miếu)",
          detail: "Stroll Hanoi's serene 11th-century courtyard temple, lotus ponds, and ancient scholar steles. Modest attire covering shoulders and knees recommended.",
          tag: "Culture"
        },
        {
          time: "12:45",
          title: "Lunch: Bún Chả & Bánh Mì 25",
          detail: "Charcoal-grilled pork vermicelli at Bún Chả Hương Liên or Đắc Kim, then grab a crisp afternoon snack at Bánh Mì 25.",
          tag: "Food"
        },
        {
          time: "14:00",
          title: "Check-in & Power Nap",
          detail: "Rest and freshen up at your central 3★ hotel. Tip: pre-request early check-in (~50% extra night) or drop bags free at 07:30 and nap right at 14:00.",
          tag: "Rest"
        },
        {
          time: "16:00",
          title: "Hoàn Kiếm Lake, Ngọc Sơn Temple & St. Joseph's",
          detail: "Cross the iconic red Húc Bridge onto Jade Island, then wander French-colonial lanes around St. Joseph's Cathedral.",
          tag: "Explore"
        },
        {
          time: "17:30",
          title: "Hanoi Train Street (Phùng Hưng Section)",
          detail: "Arrive 20–30 min early and order a trackside café drink (30k–80k VND / ₹110–₹290, cash only) — staff escort you past barriers and confirm that evening's pass (~18:15–19:50 window). Follow whistle safety rules!",
          tag: "Iconic"
        },
        {
          time: "20:00",
          title: "Evening Old Quarter Food Crawl",
          detail: "Join a small-group walking food tour or DIY crawl: fried spring rolls (nem rán), sticky rice (xôi), chè sweet soup, and Tạ Hiện corner. Indian backup nearby: AMY / Ram Krishna / Southern Delights.",
          tag: "Food"
        }
      ],
      tip: "Train schedules through Phùng Hưng can shift ±20 min after Hanoi's 2026 rail adjustments — always double-check live pass times with café staff."
    },
    {
      id: "day-2",
      dayNum: "Day 2",
      date: "Wed, Feb 24",
      region: "lanha",
      regionLabel: "Lan Ha Bay",
      title: "Misty Karsts & Overnight Balcony Cruise",
      summary: "Sail into the quieter, jade-green sister bay of Ha Long for cave kayaking, sunset spring-roll cooking, and a balcony night on the water.",
      weather: "15°C – 20°C · Misty morning, calm bay",
      stay: "4★–5★ Lan Ha Bay Balcony Cruise (Night 2)",
      image: "assets/lan_ha_bay.jpg",
      imageAlt: "Misty emerald waters of Lan Ha Bay with towering limestone karsts and a boutique overnight cruise ship",
      isAnniversary: false,
      highlights: ["Private Balcony Cabin", "Kayaking", "Dark & Bright Cave", "Sunset Deck"],
      schedule: [
        {
          time: "08:30",
          title: "Limousine Pickup from Old Quarter",
          detail: "Shared luxury limousine van drives via highway to Tuan Chau / Cai Beo Pier (~2.5–3 hrs). Luggage rides comfortably with you for direct airport drop-off tomorrow!",
          tag: "Transfer"
        },
        {
          time: "12:00",
          title: "Embark Lan Ha Bay Cruise",
          detail: "Welcome drink, cabin check-in (choose private balcony!), and multi-course Vietnamese lunch as limestone karst towers drift past in late-February mist.",
          tag: "Cruise"
        },
        {
          time: "15:30",
          title: "Kayak or Bamboo Boat: Dark & Bright Cave",
          detail: "Paddle through a quiet arched sea cave into an enclosed emerald lagoon framed by vertical jungle cliffs. Water temp is ~19°C in Feb — scenic paddling beats swimming.",
          tag: "Nature"
        },
        {
          time: "17:30",
          title: "Sunset Happy Hour & Cooking Demo",
          detail: "Watch dusk settle over the karsts from the top deck, then roll fresh Vietnamese spring rolls with the onboard chef.",
          tag: "Experience"
        },
        {
          time: "19:30",
          title: "Seafood Dinner & Balcony Stargazing",
          detail: "All-inclusive set/buffet seafood dinner followed by casual squid fishing off the stern. Note: mention your anniversary week when booking — most cruises add complimentary roses or cake!",
          tag: "Romantic"
        }
      ],
      tip: "Lan Ha Bay feels dramatically quieter than main Ha Long Bay while offering the same jaw-dropping karst scenery. Confirm with the cruise that they can drop you straight at Noi Bai Airport (HAN) on Day 3."
    },
    {
      id: "day-3",
      dayNum: "Day 3",
      date: "Thu, Feb 25",
      region: "hoian",
      regionLabel: "Bay → Hoi An",
      title: "Morning Tai Chi, Flight South & Lantern Welcome",
      summary: "Wake up surrounded by limestone cliffs, hop a quick 1h 20m flight south to Central Vietnam, and step into glowing Hoi An by nightfall.",
      weather: "20°C – 25°C · Warmer, pleasant breeze",
      stay: "3★ Central Hotel, Hoi An (Night 3)",
      image: null,
      isAnniversary: false,
      highlights: ["Sunrise Tai Chi", "Flight HAN → DAD", "Evening Hoi An Lanterns"],
      schedule: [
        {
          time: "06:30",
          title: "Sunrise Tai Chi & Light Breakfast",
          detail: "Enjoy hot ginger tea and pastries on the quiet sundeck as fog lifts between the islands.",
          tag: "Relax"
        },
        {
          time: "07:30",
          title: "Morning Lagoon / Tra Bau Excursion",
          detail: "Gentle boat ride or kayaking past floating fishing houses, followed by check-out and brunch buffet while cruising back to port.",
          tag: "Nature"
        },
        {
          time: "11:30",
          title: "Disembark → Direct Transfer to HAN Airport",
          detail: "Take the cruise limousine straight to Noi Bai Airport (~2.5–3 hrs, arriving ~14:30–15:00), skipping Old Quarter traffic completely.",
          tag: "Transfer"
        },
        {
          time: "17:30",
          title: "Domestic Flight: HAN → DAD (~1h 20m)",
          detail: "Recommended: Vietnam Airlines (baggage included, stronger punctuality). Buffer from 14:30 gives ~3 comfortable hours before takeoff.",
          tag: "Flight"
        },
        {
          time: "18:50",
          title: "Transfer Da Nang Airport → Hoi An",
          detail: "Grab or pre-booked private car direct to Hoi An (~45–50 min, ~350k–450k VND / ₹1,260–₹1,620). Going to Hoi An first puts you right there for Friday's Anniversary!",
          tag: "Transfer"
        },
        {
          time: "20:00",
          title: "First Lantern Stroll & Cao Lầu Dinner",
          detail: "Check in, walk along the glowing yellow shophouses & Thu Bồn River, and share bowls of Hoi An's signature Cao Lầu noodles and White Rose dumplings.",
          tag: "Food"
        }
      ],
      tip: "Interested in a custom-tailored linen dress or shirt? Drop into a tailor briefly tonight or early tomorrow morning for measurements so pickup/delivery works smoothly on Saturday."
    },
    {
      id: "day-4",
      dayNum: "Day 4",
      date: "Fri, Feb 26",
      region: "hoian",
      regionLabel: "Hoi An · Anniversary",
      title: "Anniversary Day: Coconut Boats, Heritage & Candlelit Lantern Dinner",
      summary: "Slow, magical, and completely unhurried — bamboo basket boats, rooftop coffee, couples spa bliss, wishing lanterns on the river, and an unforgettable riverside dinner.",
      weather: "21°C – 26°C · Mild, sunny & lovely evening",
      stay: "3★ Central Hotel, Hoi An (Night 4)",
      image: "assets/hero_hoi_an.jpg",
      imageAlt: "Hoi An Ancient Town riverside lit with glowing yellow shophouses and amber lanterns reflecting on calm water at twilight",
      isAnniversary: true,
      highlights: ["Anniversary Dinner", "Wishing Lantern Boat", "Coconut Basket Boats", "Optional Couples Spa"],
      schedule: [
        {
          time: "08:30",
          title: "Slow Morning Breakfast (+ Optional Tailor Stop)",
          detail: "Sleep in slightly! If ordering custom clothing, complete your morning fabric selection & measurements (~45 min) for Saturday afternoon pickup or Da Nang hotel delivery.",
          tag: "Relax"
        },
        {
          time: "10:00",
          title: "Cam Thanh Coconut Forest Basket Boat",
          detail: "Just 15 min from town — glide through tranquil nipa palm canals in round bamboo coracles (with optional playful spinning demo for laughs and photos!).",
          tag: "Adventure"
        },
        {
          time: "12:30",
          title: "Bánh Mì Icon & Faifo Rooftop Coffee",
          detail: "Split the legendary sandwiches at Bánh Mì Phượng or Madam Khanh, then sip iced coconut coffee overlooking Hoi An's terracotta rooftops at Faifo Coffee.",
          tag: "Food"
        },
        {
          time: "14:00",
          title: "Couples Spa & Mid-Afternoon Downtime",
          detail: "Optional 90-minute Vietnamese herbal or aromatherapy massage (~400k–550k VND / ₹1,450–₹1,985 pp), followed by freshening up and dressing up for your evening.",
          tag: "Romantic"
        },
        {
          time: "16:00",
          title: "UNESCO Ancient Town Heritage Walk",
          detail: "Buy the 120,000 VND (₹435) heritage ticket covering 5 sites: Japanese Covered Bridge, Fujian Assembly Hall, Tan Ky Old House, and heritage museums as golden hour hits the mustard walls.",
          tag: "Culture"
        },
        {
          time: "17:45",
          title: "Sunset Wooden Sampan & Floating Wishing Lanterns",
          detail: "Board a traditional wooden boat along An Hội Bridge (~150k–200k VND total for 2 + paper lanterns ~20k VND each). Light and release lanterns together on the Thu Bồn River as town lamps flicker on.",
          tag: "Romantic"
        },
        {
          time: "19:15",
          title: "Candlelit Anniversary Riverside Dinner",
          detail: "Book 2–3 weeks ahead, requesting a river-facing lantern table and anniversary dessert note. Top picks: The Hoianian (88 Bạch Đằng), Morning Glory Signature (41 Nguyễn Phúc Chu), or Mango Mango. Browse Hoi An Night Market afterward!",
          tag: "Anniversary"
        }
      ],
      tip: "Dragon Bridge in Da Nang breathes fire Fri/Sat/Sun at 9 PM — we intentionally saved it for Saturday night when you're staying right in Da Nang, so tonight stays 100% relaxed and romantic in Hoi An!"
    },
    {
      id: "day-5",
      dayNum: "Day 5",
      date: "Sat, Feb 27",
      region: "danang",
      regionLabel: "Da Nang",
      title: "Golden Bridge Above the Clouds & Dragon Bridge Fire Show",
      summary: "Beat the tour buses to the giant stone hands at Ba Na Hills, relax at sunset along My Khe Beach, and cap the night watching Da Nang's dragon breathe fire.",
      weather: "21°C – 26°C · Cool (~15–18°C) up at Ba Na Hills",
      stay: "3★ My Khe Beach Hotel, Da Nang (Night 5)",
      image: "assets/golden_bridge.jpg",
      imageAlt: "Golden Bridge at Ba Na Hills held by giant weathered stone hands emerging from morning mountain mist",
      isAnniversary: false,
      highlights: ["Golden Bridge", "French Village & Coaster", "My Khe Beach Sunset", "Dragon Bridge 9 PM Fire Show"],
      schedule: [
        {
          time: "07:30",
          title: "Private Car: Hoi An → Ba Na Hills",
          detail: "Early start (~65 min drive) beats tour-bus crowds onto the world-record cable car. Keep luggage in the private car trunk for the whole day — super seamless!",
          tag: "Transfer"
        },
        {
          time: "08:45",
          title: "Sun World Ba Na Hills & Golden Bridge",
          detail: "Walk the Golden Bridge held by giant stone hands in soft morning mist, wander Le Jardin D'Amour gardens, explore the hilltop French Village, ride the Alpine Coaster, and enjoy the optional lunch buffet (~1.0M–1.35M VND / ₹3,610–₹4,875 pp).",
          tag: "Iconic"
        },
        {
          time: "14:30",
          title: "Drive Down to Da Nang & Check-in",
          detail: "45-minute drive to your My Khe Beach / An Thượng 3★ hotel. Optional quick cave detour at Marble Mountains en route if you still have high energy!",
          tag: "Transfer"
        },
        {
          time: "16:30",
          title: "My Khe Beach Sunset Stroll",
          detail: "Barefoot shoreline walk, sea breeze coffee, and golden-hour photos along Vietnam's widest urban beach.",
          tag: "Beach"
        },
        {
          time: "19:00",
          title: "Coastal Seafood Feast or Riverfront Indian",
          detail: "Fresh grilled clams, squid, and prawns along Võ Nguyên Giáp — or Indian dinner at Rang (Michelin-recognized) / MAAZI Da Nang (river-view right near Dragon Bridge).",
          tag: "Food"
        },
        {
          time: "20:45",
          title: "Dragon Bridge Fire & Water Show (FREE · 21:00)",
          detail: "Grab a spot on the East Bank (Trần Hưng Đạo St) or near Love Bridge before 9 PM sharp — 15 minutes of massive flame bursts followed by water sprays! Bonus: Han River Bridge rotates at 23:00 on Sat/Sun.",
          tag: "Iconic"
        }
      ],
      tip: "Ba Na Hills sits at 1,487m elevation and is noticeably cooler and breezier than Da Nang — carry your light jacket and comfy walking shoes!"
    },
    {
      id: "day-6",
      dayNum: "Day 6",
      date: "Sun, Feb 28",
      region: "hanoi",
      regionLabel: "Da Nang → Hanoi → Home",
      title: "Morning Shore, Farewell Hanoi Afternoon & Evening Flight Home",
      summary: "Catch one last beach sunrise, fly north with a stress-free 8-hour buffer, grab souvenirs and egg coffee in Hanoi, and land back in Bengaluru Sunday night.",
      weather: "DAD 23°C → HAN 17°C – 21°C",
      stay: "Home in Bengaluru (lands 22:25 IST)",
      image: null,
      isAnniversary: false,
      highlights: ["Stress-free flight buffer", "Coffee & souvenir run", "Direct VN 983 evening flight"],
      schedule: [
        {
          time: "07:00",
          title: "Sunrise Coffee & Check-out",
          detail: "Early stroll along My Khe Beach, quick breakfast, and 15-minute Grab straight to Da Nang Airport (DAD).",
          tag: "Relax"
        },
        {
          time: "09:30",
          title: "Domestic Flight: DAD → HAN (~1h 20m)",
          detail: "Lands ~10:50 AM — leaving ~8 hours of buffer before your international flight, protecting you completely against domestic delays!",
          tag: "Flight"
        },
        {
          time: "11:30",
          title: "Left Luggage at HAN Terminal 2 → Old Quarter",
          detail: "Store big suitcases at Noi Bai T2 Left Luggage so you travel completely hands-free into town for 3.5 relaxed hours.",
          tag: "Logistics"
        },
        {
          time: "12:30",
          title: "Farewell Lunch & Souvenir Run",
          detail: "Final bowl of bún chả or phở cuốn (or South Indian comfort at Southern Delights). Pick up roasted Vietnamese coffee beans, metal phin filters, dried lotus/cashews & silk scarves around Hàng Đào / Đồng Xuân Market.",
          tag: "Shopping"
        },
        {
          time: "14:30",
          title: "Last Salted / Egg Coffee by Hoàn Kiếm",
          detail: "Soak in one final lakeside coffee moment before calling your airport Grab around 15:30.",
          tag: "Relax"
        },
        {
          time: "18:50",
          title: "Depart HAN → BLR (VN 983)",
          detail: "Direct 5h 05m evening flight arriving Bengaluru Terminal 2 at 22:25 IST Sunday night — fresh for Monday!",
          tag: "Flight"
        }
      ],
      tip: "Never trust tight <3 hr connections on separate domestic + international tickets in Vietnam. This morning hop turns buffer time into a bonus afternoon in Hanoi!"
    }
  ],

  flights: {
    international: [
      {
        label: "Recommended · Full-Service",
        airline: "Vietnam Airlines",
        code: "VN 982 / VN 983",
        route: "BLR ↔ HAN (Daily non-stop)",
        outbound: "Mon Feb 22 · 23:40 → 05:45 (+1) · 4h 35m",
        inbound: "Sun Feb 28 · 18:50 → 22:25 · 5h 05m",
        note: "Checked bag & meal included. Evening return gives you the entire final day in Hanoi before flying home.",
        estInr: "₹28,000 – ₹38,000 pp (check live fares)"
      },
      {
        label: "Budget Alternative (Outbound)",
        airline: "IndiGo",
        code: "6E 1635 / 6E 1636",
        route: "BLR ↔ HAN (Daily non-stop, launched Dec 2026)",
        outbound: "Mon Feb 22 · 23:30 → 05:55 (+1) · 4h 55m",
        inbound: "Sun Feb 28 · 06:55 → 10:30 · 5h 05m",
        note: "Great outbound value, but return flight 6E 1636 departs at 06:55 AM — losing Day 6 completely. Mix 6E outbound + VN return if cheaper.",
        estInr: "₹22,000 – ₹32,000 pp (check live fares)"
      }
    ],
    domestic: {
      route: "HAN → DAD (Thu Feb 25, ~17:30) · DAD → HAN (Sun Feb 28, ~09:30)",
      duration: "~1h 20m each way",
      tip: "Book Vietnam Airlines (checked bag included + far fewer delays than VietJet). Keep ~8 hrs buffer on Sunday before VN 983.",
      estInr: "₹5,000 – ₹8,500 pp round-trip"
    }
  },

  stays: [
    {
      city: "Hanoi · Night 1",
      tier: "3★ Central Value",
      area: "Hoàn Kiếm / Old Quarter",
      priceRange: "₹3,200 – ₹4,200 / room / night",
      picks: ["Hanoi Esplendor Hotel & Spa (walkable Old Quarter)", "Oriental Suites Hotel & Spa", "Check recent 3★ rated options near Hàng Bạc / Hàng Gà"],
      tip: "Ask about early check-in (~50% extra night) since VN 982 lands at 05:45 AM — or drop bags free at reception while grabbing breakfast."
    },
    {
      city: "Lan Ha Bay · Night 2",
      tier: "4★–5★ Balcony Cruise (Highlight Splurge)",
      area: "Tuan Chau / Cai Beo → Lan Ha Bay",
      priceRange: "₹24,000 – ₹32,400 / cabin (for 2, all meals + activities)",
      picks: ["Sena Cruise (boutique, 16 cabins)", "La Pandora Cruise (strong mid-range value)", "Peony or Mon Chéri Cruises (5★ upgrade option)"],
      tip: "Saving on 3★ city hotels funds this balcony cabin! Email the operator that it's your anniversary week and confirm direct drop-off to HAN Airport on Day 3."
    },
    {
      city: "Hoi An · Nights 3 & 4",
      tier: "3★ Central Value",
      area: "Minh An / Riverside / Near Ancient Town",
      priceRange: "₹2,800 – ₹4,000 / room / night",
      picks: ["Hoi An Central Hotel (walkable, free bikes)", "Riverside White House Hotel", "Check quiet 3★ stays 5–10 min walk from An Hội Bridge"],
      tip: "Stay within walking distance of the lantern streets so you can stroll home hand-in-hand after your Friday anniversary dinner."
    },
    {
      city: "Da Nang · Night 5",
      tier: "3★ Beach / Central Value",
      area: "My Khe Beach (An Thượng) or Han River",
      priceRange: "₹2,600 – ₹3,800 / room / night",
      picks: ["Sana Danang Beach Hotel (near My Khe)", "Cozy Danang Boutique Hotel", "AVORA Boutique Hotel (closer to Han River & Dragon Bridge)"],
      tip: "My Khe Beach area has vibrant cafés and sunset walks, with just a 10–15 min Grab to Dragon Bridge and DAD Airport."
    }
  ],

  dining: [
    { name: "Cafe Giảng", city: "Hanoi", category: "cafe", note: "Original 1946 birthplace of creamy Vietnamese egg coffee (39 Nguyễn Hữu Huân).", price: "₹120–₹200 pp" },
    { name: "Phở Gia Truyền Bát Đàn", city: "Hanoi", category: "street", note: "Rich, aromatic northern beef phở — iconic breakfast queue.", price: "₹220–₹300 pp" },
    { name: "Bún Chả Hương Liên", city: "Hanoi", category: "street", note: "Famous smoky charcoal-grilled pork vermicelli & crab spring rolls.", price: "₹220–₹350 pp" },
    { name: "Bánh Mì 25", city: "Hanoi", category: "street", note: "Crisp baguettes with classic fillings (plus solid vegetarian choices).", price: "₹130–₹220 pp" },
    { name: "Ram Krishna Vegetarian", city: "Hanoi", category: "indian", note: "Pure veg, vegan & Jain Indian (4–6 hr notice for strict no-onion/garlic). Cash only · 26 Hàng Buồm.", price: "₹450–₹750 pp" },
    { name: "Southern Delights", city: "Hanoi", category: "indian", note: "Pure vegetarian South Indian — dosas, idlis & thalis (12 Hàng Gà).", price: "₹400–₹700 pp" },
    { name: "AMY Indian Restaurant", city: "Hanoi", category: "indian", note: "Pure vegetarian & Jain-friendly late-night option (10 Hàng Thiếc).", price: "₹450–₹750 pp" },

    { name: "The Hoianian Wine Bar & Restaurant", city: "Hoi An", category: "romantic", note: "Top anniversary pick — riverfront view, refined Vietnamese dishes & wine (88 Bạch Đằng).", price: "₹2,000–₹3,400 pp" },
    { name: "Morning Glory Signature", city: "Hoi An", category: "romantic", note: "Elevated Hoi An heritage recipes with glowing lantern-lit balcony views (41 Nguyễn Phúc Chu).", price: "₹1,600–₹2,800 pp" },
    { name: "Mango Mango", city: "Hoi An", category: "romantic", note: "Colorful waterfront tasting menus & craft cocktails overlooking An Hội.", price: "₹1,800–₹3,000 pp" },
    { name: "Bánh Mì Phượng / Madam Khanh", city: "Hoi An", category: "street", note: "Two legendary rivals for Hoi An's crispiest, sauciest bánh mì.", price: "₹130–₹220 pp" },
    { name: "Faifo Coffee", city: "Hoi An", category: "cafe", note: "Dreamy rooftop terrace overlooking yellow-walled Ancient Town roofs.", price: "₹180–₹320 pp" },
    { name: "MAAZI Hoi An", city: "Hoi An", category: "indian", note: "Great North Indian backup right in Old Town, open till late (132A Nguyễn Thái Học).", price: "₹550–₹900 pp" },
    { name: "Rasoi (Veg / Vegan / Jain)", city: "Hoi An", category: "indian", note: "Dedicated vegetarian, vegan & Jain-friendly Indian kitchen (Minh An).", price: "₹450–₹800 pp" },

    { name: "Võ Nguyên Giáp Seafood Strip", city: "Da Nang", category: "street", note: "Fresh coastal tanks — grilled prawns, lemongrass clams, squid & garlic butter crab.", price: "₹700–₹1,400 pp" },
    { name: "Sky36 Rooftop / Bạch Đằng Cafés", city: "Da Nang", category: "cafe", note: "Sweeping Han River skyline view before or after Dragon Bridge.", price: "₹400–₹1,200 pp" },
    { name: "Rang Restaurant", city: "Da Nang", category: "romantic", note: "Michelin-recognized fine Indian dining near My Khe Beach (384 Võ Nguyên Giáp).", price: "₹1,200–₹2,200 pp" },
    { name: "MAAZI Da Nang", city: "Da Nang", category: "indian", note: "River-view Indian dining right next to Dragon Bridge (264 Trần Phú).", price: "₹600–₹1,000 pp" },
    { name: "MANVAR Rasoi", city: "Da Nang", category: "indian", note: "Pure vegetarian, Jain & vegan Indian (37 Chế Lan Viên).", price: "₹450–₹750 pp" }
  ],

  /**
   * Core budget line items per person (INR).
   * Tiers: value | balanced | splurge
   */
  budgetItems: [
    { id: "hotels", label: "3★ Central Hotels (4 nights, shared by 2)", category: "Stay", value: 5700, balanced: 7000, splurge: 9000 },
    { id: "cruise", label: "Lan Ha Bay 2D1N Balcony Cruise + Shuttle", category: "Cruise", value: 14500, balanced: 16800, splurge: 19400 },
    { id: "domestic", label: "Domestic Flight HAN ↔ DAD (with 20kg bag)", category: "Flights", value: 5000, balanced: 6800, splurge: 8500 },
    { id: "tickets", label: "Sightseeing Tickets & Boats (Ba Na, Hoi An, Coconut)", category: "Activities", value: 5300, balanced: 6200, splurge: 7100 },
    { id: "food", label: "Daily Street Food, Cafés & Lunches (5 days off cruise)", category: "Food", value: 7000, balanced: 9000, splurge: 11000 },
    { id: "anniv", label: "Feb 26 Anniversary Riverside Dinner & Drinks", category: "Food", value: 1800, balanced: 2600, splurge: 3800 },
    { id: "transport", label: "Airport Grabs, Car (Hoi An–Ba Na–Da Nang) & City Rides", category: "Transport", value: 4200, balanced: 4900, splurge: 5500 },
    { id: "visa", label: "Official Vietnam E-Visa ($25 USD)", category: "Admin", value: 2310, balanced: 2310, splurge: 2310 },
    { id: "esim", label: "6-Day Vietnam eSIM / Viettel SIM", category: "Admin", value: 450, balanced: 600, splurge: 750 },
    { id: "misc", label: "Souvenirs, Coffee Beans, Tips & Buffer", category: "Extras", value: 2000, balanced: 3000, splurge: 4500 }
  ],

  optionalAddons: [
    { id: "earlyCheckin", label: "Day 1 Hanoi Early Check-in (~50% extra night)", perPerson: 900, defaultOn: false },
    { id: "spa", label: "Feb 26 Couples Herbal Spa (90 min, Hoi An)", perPerson: 1650, defaultOn: true },
    { id: "banaBuffet", label: "Ba Na Hills Lunch Buffet Upgrade", perPerson: 1100, defaultOn: false },
    { id: "tailor", label: "Custom Hoi An Outfit (1 shirt / linen dress)", perPerson: 3000, defaultOn: false },
    { id: "intlFlight", label: "International Flights BLR ↔ HAN (est. non-stop)", perPerson: 30000, defaultOn: false, isExternal: true }
  ],

  checklist: [
    {
      group: "Critical Deadlines (Pre-Tết Warning)",
      items: [
        { id: "c-pass", text: "Verify both passports have 6+ months validity past Feb 28, 2027 & 2 blank pages", when: "Now" },
        { id: "c-flights", text: "Book BLR ↔ HAN non-stop flights (VN 982 / VN 983 recommended)", when: "Early Jan 2027" },
        { id: "c-dom", text: "Book domestic HAN ↔ DAD round-trip (Thu ~17:30, Sun ~09:30, 20kg bag)", when: "Early Jan 2027" },
        { id: "c-visa", text: "Apply official E-Visa at evisa.gov.vn ($25 USD single-entry) — BEFORE Tết shutdown (Feb 4–10)!", when: "Jan 15–28, 2027" },
        { id: "c-cruise", text: "Book Lan Ha Bay 2D1N balcony cruise + request anniversary decor & HAN Airport drop-off", when: "Mid Jan 2027" },
        { id: "c-hotels", text: "Book 3★ hotels: Hanoi (1N), Hoi An (2N), Da Nang (1N) with free cancellation", when: "Mid Jan 2027" },
        { id: "c-dinner", text: "Reserve Fri Feb 26 riverside lantern table (The Hoianian / Morning Glory Signature)", when: "Early Feb 2027" }
      ]
    },
    {
      group: "Apps, Money & Tech",
      items: [
        { id: "c-print", text: "Print 2 hard copies each of E-Visa, return flights, hotel & cruise vouchers", when: "1 week before" },
        { id: "c-grab", text: "Install Grab app & link zero-forex card (enable international usage + OTP)", when: "1 week before" },
        { id: "c-esim", text: "Buy Vietnam eSIM (Viettel/Vinaphone) or plan arrival SIM counter at HAN T2", when: "3 days before" },
        { id: "c-cash", text: "Carry crisp USD notes ($100–$200 buffer) or withdraw VND via zero-forex debit card in Hanoi", when: "3 days before" },
        { id: "c-ins", text: "Purchase travel medical insurance covering trip delay & kayaking", when: "1 week before" }
      ]
    },
    {
      group: "Packing for Late February (15°C – 26°C)",
      items: [
        { id: "c-jacket", text: "Light windbreaker / denim jacket & thin scarf (Hanoi, Lan Ha Bay & Ba Na Hills)", when: "Packing" },
        { id: "c-temple", text: "Modest clothes covering shoulders & knees (Temple of Literature & Hoi An halls)", when: "Packing" },
        { id: "c-shoes", text: "Broken-in walking shoes + sandals for My Khe Beach & basket boats", when: "Packing" },
        { id: "c-anniv", text: "Anniversary dinner outfits for Friday evening in Hoi An!", when: "Packing" },
        { id: "c-plug", text: "Universal power adapter (Vietnam uses Type A/C/G, 220V) + power bank", when: "Packing" }
      ]
    }
  ]
};
