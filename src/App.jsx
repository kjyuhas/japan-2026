import { useState } from "react";
import {
  MapPin, Clock, ExternalLink, Plane, Train,
  AlertCircle, ChevronRight, Info,
} from "./icons.jsx";

const TRIP_START = new Date("2026-10-04");

const DAYS = [
  {
    date: "Sun 04.10", day: "Day 1", city: "Tokyo", theme: "Arrival. Ease in.",
    summary: "Land Narita 15:30. Narita Express to Shinjuku. Check in, shower, hit the street. Jet lag is your friend — you'll want to be out late.",
    blocks: [
      { time: "17:00", title: "Transfer to Shinjuku", body: "Narita Express (~90min, ¥3,250) or Airport Limousine Bus direct to hotel (~2hr).", icon: "train" },
      { time: "19:30", title: "Yakitori at Omoide Yokocho", body: "'Piss Alley' — smoky, narrow, chaotic. Stools at Nogataya or any place with a line. Beers and skewers. Cash.", tag: "No booking", map: "Omoide+Yokocho" },
      { time: "22:00", title: "Golden Gai crawl", body: "Two-bar minimum. Deathmatch in Hell (metal+horror, ¥666 drinks). Then Araku. Skip any bar with an aggressive cover charge sign.", tag: "Walk-in", map: "Shinjuku+Golden+Gai" },
    ],
  },
  {
    date: "Mon 05.10", day: "Day 2", city: "Tokyo", theme: "The big omakase.",
    summary: "Tourist-forward morning, real food at night. This is the day you booked months ago.",
    blocks: [
      { time: "09:00", title: "Tsukiji Outer Market", body: "Tamagoyaki, uni, A5 skewers, coffee. Skip the Toyosu auction — not worth the 3am.", map: "Tsukiji+Outer+Market" },
      { time: "11:30", title: "teamLab Planets (Toyosu)", body: "Timed entry, ~90 min. Book ~3–4 weeks out — weekend slots sell out.", tag: "Pre-book", link: "https://planets.teamlab.art/tokyo/" },
      { time: "15:00", title: "Coffee + wander Daikanyama", body: "Tsutaya Books flagship, Log Road, whiskey shopping. Lower energy for the group to regroup." },
      { time: "19:00", title: "Omakase — Sushi AKA (or alternates)", body: "Shinjuku, 8-seat counter, Michelin-listed. ¥30–45k. Backups: Hashida Tokyo (¥25–46k, English-speaking chef), Sushi Ryo Ginza (¥25k, young chef getting attention), Azabudai Yuuri (newer, near Tokyo Tower).", tag: "MUST BOOK", link: "https://omakase.in/en" },
      { time: "22:00", title: "Ginza cocktails — Bar High Five or La France", body: "World-class. No menus — tell the bartender a flavor or fruit. ¥3k+ per drink.", map: "Bar+High+Five+Ginza" },
    ],
  },
  {
    date: "Tue 06.10", day: "Day 3", city: "Tokyo", theme: "The dumb-fun day.",
    summary: "Batting cages, ramen, arcades, yakiniku. Leave the tasting menus alone.",
    blocks: [
      { time: "10:00", title: "Shinjuku Batting Center", body: "Rooftop cages in the middle of Kabukicho. ¥300 a round. Absurd, perfect.", map: "Shinjuku+Batting+Center" },
      { time: "12:30", title: "Ramen Hayashida", body: "Chicken & duck shio. 20–40 min queue. Ticket machine, cash-friendly.", map: "Ramen+Hayashida+Shinjuku" },
      { time: "14:30", title: "Akihabara", body: "Super Potato (retro games, 3 floors), Taito Station arcade, Yodobashi. Beer break at Hitachino Brewing Lab.", map: "Super+Potato+Akihabara" },
      { time: "19:30", title: "Yakiniku Jumbo Hanare", body: "Shirokane. Top-tier wagyu. Reservations open Sept 1, 11am JST — set an alarm.", tag: "OPENS SEPT 1", link: "https://yakiniku-jumbo.com/en/" },
      { time: "22:30", title: "Karaoke — Karaoke Kan Shibuya", body: "Private rooms, nomihoudai option. The Lost in Translation location. 2-hour minimum.", tag: "Walk-in", map: "Karaoke+Kan+Shibuya" },
    ],
  },
  {
    date: "Wed 07.10", day: "Day 4", city: "Tokyo", theme: "Local Tokyo.",
    summary: "Step away from Shinjuku-Shibuya. Find Tokyo you haven't seen.",
    blocks: [
      { time: "08:00", title: "Imperial Palace run (optional)", body: "5km flat loop, no lights. The jogging crowd is a whole scene." },
      { time: "11:00", title: "Tonkatsu Maisen (Aoyama)", body: "Converted bathhouse, hirekatsu set. Less touristy than the chain airports.", map: "Tonkatsu+Maisen+Aoyama" },
      { time: "13:30", title: "Nakameguro + Ebisu", body: "Walk the canal, Sidewalk Stand, browse menswear in Daikanyama. Yebisu beer garden if weather cooperates." },
      { time: "19:00", title: "Sukiyaki or teppanyaki", body: "Ningyocho Imahan for sukiyaki, or Ukai-tei for teppanyaki (Ginza or Omotesando).", tag: "Book ahead" },
      { time: "22:00", title: "Punch Room at Tokyo Edition Ginza", body: "Hotel bar, Victorian-punch revival. Less crowded than the rooftops. Closed Sun/Mon — Wed works.", link: "https://www.editionhotels.com/tokyo-ginza/" },
    ],
  },
  {
    date: "Thu 08.10", day: "Day 5", city: "Kyoto", theme: "Shinkansen to Kansai.",
    summary: "Morning in Tokyo, bullet train at lunch, Kyoto mid-afternoon. Quiet evening of kaiseki and Pontocho alleys.",
    blocks: [
      { time: "11:00", title: "Nozomi Shinkansen → Kyoto", body: "Tokyo → Kyoto, 2h15. Reserved Green Car (~¥18k). Window opens Sept 8 on SmartEX. Ekiben + beer.", tag: "BOOK SEPT 8", icon: "train", link: "https://smart-ex.jp/en/" },
      { time: "14:30", title: "Check in — Gion", body: "Drop bags. Walk Higashiyama, Kiyomizu-dera, Sannenzaka before closing (4–5pm)." },
      { time: "18:30", title: "Kaiseki — Gion Moriwaki (1-Michelin)", body: "9-course seasonal, counter, English menu. ¥25–30k. Reservations open early August.", tag: "BOOK JULY/AUG", map: "Gion+Moriwaki" },
      { time: "21:30", title: "Pontocho alley drinks", body: "Ishimaru Shoten (tiny, cozy) → Kaidan-no-sono-saki (4th floor, river view, open 'til 4am).", tag: "Walk-in", map: "Pontocho+Kyoto" },
    ],
  },
  {
    date: "Fri 09.10", day: "Day 6", city: "Osaka (day trip)", theme: "The food day.",
    summary: "15 min on the Shinkansen. Osaka: eat with your hands, drink at 2pm.",
    blocks: [
      { time: "10:30", title: "Shinkansen → Shin-Osaka", body: "15 min, ¥1,500. Or Special Rapid from Kyoto Station (25 min, ¥580).", icon: "train" },
      { time: "12:00", title: "Tendon at Ten Matsuyama", body: "Sennichimae. Wagyu, king prawn, crab claw over rice. Big portions, fast. Expect a queue.", map: "Tenmatsuyama+Sennichimae" },
      { time: "14:00", title: "Dotonbori + Shinsekai crawl", body: "Takoyaki, kushikatsu (Daruma), okonomiyaki, Glico photo. Standing bar under Tsutenkaku.", map: "Dotonbori+Osaka" },
      { time: "19:00", title: "Riverside Grill Wonder", body: "Right on the canal, good for groups, wood-fired steak + pizza, proper bar.", map: "Dotonbori+Riverside+Grill+Wonder" },
      { time: "22:30", title: "Back to Kyoto", body: "Last Shinkansen ~23:00. Or taxi (expensive) / early train.", icon: "train" },
    ],
  },
  {
    date: "Sat 10.10", day: "Day 7", city: "Kyoto", theme: "Go big, then go home.",
    summary: "Last full day. Iconic morning, chill afternoon, blow-out final dinner.",
    blocks: [
      { time: "07:00", title: "Fushimi Inari — early", body: "Be there by 7am. By 9 it's a cattle drive. Hike to Yotsutsuji viewpoint (30–40 min), turn around.", map: "Fushimi+Inari" },
      { time: "10:30", title: "Sake tasting — Fushimi", body: "Gekkeikan Okura Sake Museum + walk the brewery canal. Tastings ¥600.", map: "Gekkeikan+Okura+Sake+Museum" },
      { time: "13:30", title: "Arashiyama", body: "Bamboo grove (past the main entrance to escape crowds), Iwatayama Monkey Park (20 min hike, great), Togetsukyo Bridge.", map: "Arashiyama" },
      { time: "18:30", title: "Final dinner — Gion Matayoshi (2-Michelin)", body: "Seafood kaiseki, intimate counter, chef is warm and funny. ¥40k+. Book via concierge 2–3 months out.", tag: "BOOK JULY/AUG", map: "Gion+Matayoshi" },
      { time: "22:00", title: "Last drinks — Shishikura", body: "Small izakaya-style. Keep it low-key — flight tomorrow.", map: "Shishikura+Izakaya+Kyoto" },
    ],
  },
  {
    date: "Sun 11.10", day: "Day 8", city: "Departure", theme: "Home.",
    summary: "17:45 flight from Narita. Leave Kyoto no later than noon. Shinkansen return window opens Sept 11.",
    blocks: [
      { time: "11:00", title: "Shinkansen → Tokyo", body: "Nozomi Kyoto → Tokyo Station, 2h15. Booking opens Sept 11.", tag: "BOOK SEPT 11", icon: "train" },
      { time: "13:30", title: "Narita Express", body: "Tokyo Station → Narita, ~60 min. Or Skyliner from Ueno.", icon: "train" },
      { time: "15:00", title: "Narita Terminal", body: "JAL check-in, duty-free whisky run (Nikka From the Barrel, Hakushu if lucky).", icon: "plane" },
      { time: "17:45", title: "JL68 → Seattle", body: "Arrives SEA 10:35 same day. 8h50.", icon: "plane" },
    ],
  },
];

const TIERS = ["Budget", "Mid", "Splurge"];
const TIER_PRICE = {
  Budget: "$100–180",
  Mid: "$200–350",
  Splurge: "$400–700+",
};

const HOTELS = {
  tokyo: [
    {
      area: "Shinjuku", tag: "Nightlife HQ",
      picks: {
        Budget: { name: "Hotel Gracery Shinjuku", price: "~$120", body: "Godzilla on the roof. Steps from Golden Gai & Omoide Yokocho." },
        Mid: { name: "Kimpton Shinjuku", price: "~$280", body: "Stylish rooms, great rooftop bar. Walkable to everything." },
        Splurge: { name: "Park Hyatt Tokyo", price: "~$550", body: "Lost in Translation vibes. New York Bar, 52nd floor views." },
      },
    },
    {
      area: "Shibuya", tag: "Cool & central",
      picks: {
        Budget: { name: "Sequence Miyashita Park", price: "~$130", body: "Modern, on top of Miyashita Park. Good value for the location." },
        Mid: { name: "Trunk Hotel", price: "~$300", body: "Boutique & design-forward. Great lounge scene, near Ebisu." },
        Splurge: { name: "Cerulean Tower Tokyu", price: "~$420", body: "Jazz bar, panoramic views. Classic luxury near the crossing." },
      },
    },
    {
      area: "Roppongi", tag: "Upscale nightlife",
      picks: {
        Budget: { name: "Candeo Hotels Roppongi", price: "~$150", body: "Rooftop sky spa. Solid base near Roppongi Hills." },
        Mid: { name: "The b Roppongi", price: "~$200", body: "Clean, well-located. Walking distance to art museums & bars." },
        Splurge: { name: "The Ritz-Carlton Tokyo", price: "~$650", body: "Top-floor views of Mt. Fuji. Bar 45 is world-class." },
      },
    },
    {
      area: "Ginza", tag: "Refined & classy",
      picks: {
        Budget: { name: "Muji Hotel Ginza", price: "~$160", body: "Minimalist, clean. Best cocktail bars in Tokyo nearby." },
        Mid: { name: "Hyatt Centric Ginza", price: "~$320", body: "Modern, central. Rooftop terrace, walking to Tsukiji." },
        Splurge: { name: "Bvlgari Hotel Tokyo", price: "~$700", body: "Ultra-luxury, opened 2023. Italian elegance meets Tokyo polish." },
      },
    },
    {
      area: "Asakusa", tag: "Traditional Tokyo",
      picks: {
        Budget: { name: "Wired Hotel Asakusa", price: "~$100", body: "Hip hostel-hotel hybrid. Rooftop bar with Skytree views." },
        Mid: { name: "Gate Hotel Asakusa", price: "~$220", body: "Gorgeous lobby lounge overlooking Senso-ji. Great breakfast." },
        Splurge: { name: "Hoshinoya Tokyo", price: "~$600", body: "Ryokan-meets-luxury. Onsen, tatami, kaiseki — full experience." },
      },
    },
  ],
  kyoto: [
    {
      area: "Gion", tag: "Old Kyoto by night",
      picks: {
        Budget: { name: "Kyoto Granbell Hotel", price: "~$140", body: "Modern, in the thick of Gion. Walk to Pontocho, Yasaka Shrine, kaiseki." },
        Mid: { name: "Sowaka", price: "~$340", body: "1920s teahouse renovated into 23 rooms. Sister to Gion Loka restaurant." },
        Splurge: { name: "The Shinmonzen", price: "~$1,200", body: "Kengo Kuma, 9 suites, Jean-Georges restaurant. Quietly elite." },
      },
    },
    {
      area: "Higashiyama", tag: "Temples & gardens",
      picks: {
        Budget: { name: "Hotel Resol Kyoto Kawaramachi", price: "~$130", body: "Clean, mid-size, edge of the temple district. Easy walk to Kiyomizu." },
        Mid: { name: "The Celestine Gion", price: "~$280", body: "Quiet Gion Shimbashi address. Better-than-most hotel breakfast." },
        Splurge: { name: "Park Hyatt Kyoto", price: "~$900", body: "Hillside garden setting between Kiyomizu and Gion. The finest new luxury hotel in Kyoto." },
      },
    },
    {
      area: "Downtown / Kawaramachi", tag: "Eat & shop",
      picks: {
        Budget: { name: "Cross Hotel Kyoto", price: "~$160", body: "Solid mid-tier value, steps from Nishiki Market and Pontocho." },
        Mid: { name: "Kyoto Hotel Okura", price: "~$300", body: "Best-value luxury. Kamogawa-river breakfast view, in-house bakery." },
        Splurge: { name: "The Ritz-Carlton Kyoto", price: "~$1,400", body: "Riverside Kamogawa setting, 10 min walk to Gion. Top spa." },
      },
    },
    {
      area: "Karasuma / Nakagyo", tag: "Design-forward",
      picks: {
        Budget: { name: "Hotel Resol Trinity", price: "~$120", body: "Clean and central, near Karasuma-Oike. Good Shinkansen access." },
        Mid: { name: "Node Hotel", price: "~$250", body: "Art-forward boutique near Nishiki. Real bar downstairs." },
        Splurge: { name: "Ace Hotel Kyoto", price: "~$500", body: "Kengo Kuma + Commune Design in a 1926 telephone exchange. Best lobby in the city." },
      },
    },
    {
      area: "Kyoto Station", tag: "Transit hub",
      picks: {
        Budget: { name: "Sakura Terrace The Gallery", price: "~$110", body: "Cheap, modern, attached to the station. For early Shinkansen days." },
        Mid: { name: "Hotel Granvia Kyoto", price: "~$240", body: "Literally inside the station. Convenience trumps charm here." },
        Splurge: { name: "Six Senses Kyoto", price: "~$1,000", body: "South of the station near Sanjusangendo. Wellness-led, opened 2024." },
      },
    },
  ],
};

const RESERVATIONS = [
  { id: "r-hotel-tokyo", name: "Hotel — Tokyo (4 nights)", window: "Book now", group: "now", detail: "Trunk / Park Hyatt / Muji Ginza. Refundable rate." },
  { id: "r-hotel-kyoto", name: "Hotel — Kyoto (3 nights)", window: "Book now", group: "now", detail: "Sowaka / Shinmonzen / Node. Gion-area preferred." },
  { id: "r-platforms", name: "Booking platforms", window: "Book now", group: "now", detail: "Omakase.in, TableCheck, Pocket Concierge. Email verify + card on file." },
  { id: "r-kaiseki-1", name: "Kaiseki Day 5 — Gion Moriwaki", window: "July–August", group: "summer", detail: "Opens 2–3 months ahead. Book the moment the window opens." },
  { id: "r-kaiseki-2", name: "Kaiseki Day 7 — Gion Matayoshi", window: "July–August", group: "summer", detail: "2-Michelin. Usually via concierge or Omakase.in." },
  { id: "r-omakase", name: "Tokyo omakase Day 2", window: "July", group: "summer", detail: "Primary: Sushi AKA. Backups: Hashida, Sushi Ryo, Azabudai Yuuri." },
  { id: "r-jumbo", name: "Yakiniku Jumbo Hanare", window: "Sept 1, 11am JST", group: "fall", detail: "30-day window. Phone alarm. Sells out in minutes." },
  { id: "r-shink-out", name: "Shinkansen Tokyo→Kyoto", window: "Sept 8", group: "fall", detail: "Exactly 30 days ahead. SmartEX. Reserved Green Car." },
  { id: "r-shink-back", name: "Shinkansen Kyoto→Tokyo", window: "Sept 11", group: "fall", detail: "30 days ahead. Build buffer for Narita transfer." },
  { id: "r-teamlab", name: "teamLab Planets", window: "Mid-September", group: "fall", detail: "Sells out for weekends. ~3–4 weeks out is fine." },
  { id: "r-nex", name: "Narita Express", window: "Mid-September", group: "fall", detail: "Or pre-book Airport Limousine Bus." },
  { id: "r-confirm", name: "Reconfirm all reservations", window: "Sept 28", group: "final", detail: "Email/call every restaurant 3–5 days before." },
  { id: "r-typhoon", name: "Check JMA typhoon forecast", window: "Daily from Sept 28", group: "final", detail: "Early Oct can still catch late-season storms. Refundable Day 1–2 hotel = peace of mind." },
];

const RES_GROUPS = [
  { key: "now", label: "Book now", color: "#c8102e", urgent: true },
  { key: "summer", label: "Summer — July & August", color: "#1a1a1a" },
  { key: "fall", label: "September — 30 days out", color: "#1a1a1a" },
  { key: "final", label: "Final week — late Sept", color: "#1a1a1a" },
];

const PREP = [
  "Suica or Pasmo IC card on Apple Wallet — load ¥10k before arrival",
  "Pocket wifi or eSIM (Ubigi / Airalo) — ~$25 for the week",
  "Cash: ~¥30–50k per person, top up at 7-Eleven ATMs",
  "Google Maps offline areas downloaded for Tokyo + Kyoto + Osaka",
  "Visit Japan Web — customs QR code, do this 2 weeks before",
  "Reservation confirmations printed or screenshotted",
  "Luggage forwarding Tokyo → Kyoto (Yamato, ~¥2k/bag, next-day)",
  "Slip-on shoes — you'll remove them constantly",
  "Compact umbrella + waterproof shoes for Day 1–2 (typhoon tail-end possible)",
];

const INTEL = [
  { title: "Weather (early Oct 2026)", body: "Tokyo avg 22°C, drier than September, Kyoto similar. Typhoon season effectively over by mid-October, but the first week — your week — can still catch a late-season storm. Refundable Day 1–2 hotel. Check JMA daily from Sept 28. No fall foliage yet; that's mid-November." },
  { title: "Money", body: "Cards widely accepted now, but the best small bars/ramen/izakayas in Golden Gai, Omoide Yokocho, and Pontocho are cash-only. Keep ¥10k on you. 7-Eleven ATMs take foreign cards 24/7." },
  { title: "Etiquette for a loud group", body: "Volume on trains is the rule you'll violate without realizing. Phones silent, no calls. In small bars you're one of 6 people — read the vibe before going full bro. Tattoos still barred at many onsens." },
  { title: "Transit", body: "Suica/Pasmo on Apple Wallet covers everything. The JR Pass math no longer works for a week with one Shinkansen round trip — buy individual tickets via SmartEX. Booking window is exactly 30 days." },
  { title: "Omakase backups", body: "If Sushi AKA is full, don't panic. Hashida Tokyo, Sushi Ryo Ginza, Azabudai Yuuri are solid pivots. Sushidan in Hiroo is a great cheap lunch omakase to add a second sushi day." },
  { title: "The 'one thing' rule", body: "Five adults will never agree on everything. Each person picks one non-negotiable — a bar, shop, gear store, record store. Rest is consensus. Trip runs smoother." },
];

const ICONS = { train: Train, plane: Plane, clock: Clock };

export default function JapanTripGuide() {
  const [tab, setTab] = useState("itinerary");
  const [activeDay, setActiveDay] = useState(0);

  const daysOut = Math.max(0, Math.ceil((TRIP_START - new Date()) / 86400000));
  const TABS = [
    { id: "itinerary", label: "Itinerary" },
    { id: "hotels", label: "Hotels" },
    { id: "reservations", label: "Bookings" },
    { id: "prep", label: "Prep" },
    { id: "intel", label: "Intel" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f1e8] text-[#1a1a1a]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,800;1,9..144,400&family=Noto+Serif+JP:wght@400;700;900&family=JetBrains+Mono:wght@400;500&display=swap');
        .fd { font-family: 'Fraunces', serif; }
        .fj { font-family: 'Noto Serif JP', serif; }
        .fm { font-family: 'JetBrains Mono', monospace; }
        @keyframes sin { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .sin { animation: sin 0.35s ease forwards; }
      `}</style>

      <header className="border-b-2 border-[#1a1a1a] bg-[#f5f1e8] sticky top-0 z-20">
        <div className="px-5 py-4 flex items-baseline justify-between">
          <div>
            <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#6b5a3e]">04.10 — 11.10 · {daysOut} days out</div>
            <h1 className="fd font-extrabold text-2xl leading-none mt-1">Japan.<span className="fj text-[#c8102e] ml-1">日本</span></h1>
          </div>
          <div className="text-right">
            <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#6b5a3e]">The Crew</div>
            <div className="fd text-sm">Four dads, no kids</div>
          </div>
        </div>
        <nav className="flex border-t border-[#1a1a1a]/20">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 py-3 px-1 fd text-[13px] sm:text-sm transition-all ${tab === t.id ? "bg-[#1a1a1a] text-[#f5f1e8]" : "hover:bg-[#1a1a1a]/5"}`}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="max-w-3xl mx-auto">
        {tab === "itinerary" && <Itinerary activeDay={activeDay} setActiveDay={setActiveDay} />}
        {tab === "hotels" && <Hotels />}
        {tab === "reservations" && <Reservations daysOut={daysOut} />}
        {tab === "prep" && <Prep />}
        {tab === "intel" && <Intel />}
      </main>

      <footer className="border-t-2 border-[#1a1a1a] mt-8 px-5 py-6 text-center">
        <div className="fj text-lg text-[#c8102e]">行ってらっしゃい</div>
        <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#6b5a3e] mt-1">Itterasshai · Safe travels</div>
      </footer>
    </div>
  );
}

function Itinerary({ activeDay, setActiveDay }) {
  const d = DAYS[activeDay];
  return (
    <div className="sin">
      <div className="sticky top-[113px] z-10 bg-[#f5f1e8] border-b border-[#1a1a1a]/20">
        <div className="overflow-x-auto flex gap-0 px-2 py-2">
          {DAYS.map((dd, i) => (
            <button key={i} onClick={() => setActiveDay(i)}
              className={`flex-shrink-0 px-3 py-2 text-left border-r border-[#1a1a1a]/15 last:border-r-0 ${activeDay === i ? "bg-[#1a1a1a] text-[#f5f1e8]" : ""}`}>
              <div className="fm text-[9px] uppercase tracking-wider opacity-70">{dd.date.split(" ")[0]}</div>
              <div className="fd font-semibold text-sm whitespace-nowrap">{dd.day}</div>
            </button>
          ))}
        </div>
      </div>

      <article key={activeDay} className="sin px-5 py-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#c8102e]">{d.date} · {d.city}</div>
            <h2 className="fd font-extrabold text-3xl leading-[1.05] mt-2">{d.theme}</h2>
          </div>
          <div className="fj font-black text-5xl text-[#c8102e] leading-none opacity-90">{activeDay + 1}</div>
        </div>
        <p className="fd text-[15px] leading-relaxed text-[#3a3a3a] mt-3 mb-8 italic">{d.summary}</p>

        <div>
          {d.blocks.map((b, i) => {
            const Icon = ICONS[b.icon] || Clock;
            const isUrgent = b.tag && /BOOK|MUST|OPENS/i.test(b.tag);
            return (
              <div key={i} className="border-t border-[#1a1a1a]/20 py-5 first:border-t-2 first:border-[#1a1a1a] last:border-b-2 last:border-[#1a1a1a]">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14">
                    <div className="fm text-[11px] font-medium tracking-wider">{b.time}</div>
                    <Icon className="w-3.5 h-3.5 mt-1.5 text-[#6b5a3e]" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap mb-1.5">
                      <h3 className="fd font-semibold text-[17px] leading-tight">{b.title}</h3>
                      {b.tag && (
                        <span className={`fm text-[9px] uppercase tracking-wider px-1.5 py-0.5 ${isUrgent ? "bg-[#c8102e] text-white" : "bg-[#1a1a1a]/10 text-[#3a3a3a]"}`}>
                          {b.tag}
                        </span>
                      )}
                    </div>
                    <p className="fd text-[14px] leading-relaxed text-[#3a3a3a]">{b.body}</p>
                    {(b.link || b.map) && (
                      <div className="flex gap-3 mt-2.5">
                        {b.map && <LinkBtn href={`https://maps.google.com/?q=${b.map}`} icon={MapPin}>Maps</LinkBtn>}
                        {b.link && <LinkBtn href={b.link} icon={ExternalLink}>Link</LinkBtn>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-between mt-8">
          <button onClick={() => setActiveDay(Math.max(0, activeDay - 1))} disabled={activeDay === 0}
            className="fm text-[11px] uppercase tracking-wider disabled:opacity-20">← Prev</button>
          <button onClick={() => setActiveDay(Math.min(DAYS.length - 1, activeDay + 1))} disabled={activeDay === DAYS.length - 1}
            className="fm text-[11px] uppercase tracking-wider disabled:opacity-20 flex items-center gap-1">
            Next <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </article>
    </div>
  );
}

function Hotels() {
  const [city, setCity] = useState("tokyo");
  const [tierFilter, setTierFilter] = useState("All");
  const data = HOTELS[city];
  const cityMeta = {
    tokyo: { label: "Tokyo", kanji: "東京", nights: "4 nights · Oct 4–8" },
    kyoto: { label: "Kyoto", kanji: "京都", nights: "3 nights · Oct 8–11" },
  }[city];

  return (
    <div className="sin px-5 py-6">
      <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#c8102e] mb-2">Where to sleep</div>
      <h2 className="fd font-extrabold text-3xl leading-[1.05] mb-3">By neighborhood.</h2>
      <p className="fd text-[15px] leading-relaxed text-[#3a3a3a] mb-5">
        Pick a vibe first, then a price tier. Five neighborhoods per city, three tiers each.
        Prices are rough nightly averages — October is peak season, so book early.
      </p>

      <div className="flex border-2 border-[#1a1a1a] mb-4">
        {["tokyo", "kyoto"].map((c) => (
          <button key={c} onClick={() => setCity(c)}
            className={`flex-1 py-2.5 fd font-semibold text-sm transition-all ${city === c ? "bg-[#1a1a1a] text-[#f5f1e8]" : "hover:bg-[#1a1a1a]/5"}`}>
            {c === "tokyo" ? "Tokyo 東京" : "Kyoto 京都"}
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto">
        {["All", ...TIERS].map((t) => (
          <button key={t} onClick={() => setTierFilter(t)}
            className={`fm text-[10px] uppercase tracking-wider px-2.5 py-1.5 border whitespace-nowrap transition-all ${
              tierFilter === t
                ? "bg-[#1a1a1a] text-[#f5f1e8] border-[#1a1a1a]"
                : "border-[#1a1a1a]/30 text-[#3a3a3a] hover:border-[#1a1a1a]"
            }`}>
            {t}{t !== "All" && <span className="opacity-50 ml-1">{TIER_PRICE[t].split("–")[0]}+</span>}
          </button>
        ))}
      </div>

      <div className="fm text-[10px] uppercase tracking-[0.18em] text-[#6b5a3e] mb-4">
        {cityMeta.label} · {cityMeta.nights}
      </div>

      {data.map((nbhd) => {
        const tiersToShow = tierFilter === "All" ? TIERS : [tierFilter];
        return (
          <div key={nbhd.area} className="mb-8">
            <div className="border-b-2 border-[#1a1a1a] pb-2 mb-3">
              <h3 className="fd font-extrabold text-xl leading-tight">{nbhd.area}</h3>
              <div className="fm text-[10px] uppercase tracking-[0.18em] text-[#c8102e] mt-0.5">{nbhd.tag}</div>
            </div>

            {tiersToShow.map((tier) => {
              const pick = nbhd.picks[tier];
              if (!pick) return null;
              const isSplurge = tier === "Splurge";
              const isBudget = tier === "Budget";
              return (
                <div key={tier} className="border-b border-[#1a1a1a]/15 py-4 last:border-b-0">
                  <div className="flex items-baseline justify-between gap-2 mb-1.5 flex-wrap">
                    <div className="flex items-baseline gap-2">
                      <span className={`fm text-[9px] uppercase tracking-[0.18em] font-semibold ${
                        isSplurge ? "text-[#c8102e]" : isBudget ? "text-[#6b5a3e]" : "text-[#1a1a1a]"
                      }`}>
                        {tier}
                      </span>
                      <span className="fm text-[9px] uppercase tracking-wider text-[#6b5a3e] opacity-60">
                        {TIER_PRICE[tier]}/n
                      </span>
                    </div>
                    <span className="fd font-semibold text-[14px] text-[#1a1a1a]">{pick.price}/n</span>
                  </div>
                  <h4 className="fd font-bold text-[17px] leading-tight mb-1">{pick.name}</h4>
                  <p className="fd text-[13.5px] leading-relaxed text-[#3a3a3a]">{pick.body}</p>
                </div>
              );
            })}
          </div>
        );
      })}

      <div className="border-t-2 border-[#1a1a1a] pt-4">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
          <p className="fm text-[11px] leading-relaxed text-[#6b5a3e]">
            Prices are rough averages and shift with season and day-of-week. Always book Day 1–2 on a refundable rate — early Oct can still catch typhoon weather.
          </p>
        </div>
      </div>
    </div>
  );
}

function Reservations({ daysOut }) {
  return (
    <div className="sin px-5 py-6">
      <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#c8102e] mb-2">Booking timeline · {daysOut} days out</div>
      <h2 className="fd font-extrabold text-3xl leading-[1.05] mb-3">Don't book everything <span className="italic">today</span>.</h2>
      <p className="fd text-[15px] leading-relaxed text-[#3a3a3a] mb-6">
        Most Japan reservations have a fixed window. Too early = impossible. Too late = full.
      </p>

      {RES_GROUPS.map((g) => (
        <div key={g.key} className="mb-7">
          <div className="flex items-baseline gap-3 pb-2 mb-1 border-b-2" style={{ borderColor: g.color }}>
            <div className="fm text-[10px] uppercase tracking-[0.18em] font-medium" style={{ color: g.color }}>{g.label}</div>
            {g.urgent && <div className="fm text-[9px] uppercase tracking-wider text-[#c8102e] flex items-center gap-1"><AlertCircle className="w-2.5 h-2.5" /> actionable now</div>}
          </div>
          {RESERVATIONS.filter((r) => r.group === g.key).map((r) => (
            <div key={r.id} className="flex items-start gap-3 py-4 border-b border-[#1a1a1a]/15">
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-3 mb-1">
                  <div className="fd font-semibold text-[15px] leading-snug">{r.name}</div>
                  <div className="fm text-[9px] uppercase tracking-wider text-[#6b5a3e] whitespace-nowrap flex-shrink-0">{r.window}</div>
                </div>
                <p className="fd text-[13px] leading-relaxed text-[#3a3a3a]">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>
      ))}

      <div className="border-t-2 border-[#1a1a1a] pt-4 mt-2">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
          <p className="fm text-[11px] leading-relaxed text-[#6b5a3e]">If a top-tier restaurant isn't taking bookings yet, that's normal — windows open 1–3 months out.</p>
        </div>
      </div>
    </div>
  );
}

function Prep() {
  return (
    <div className="sin px-5 py-6">
      <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#c8102e] mb-2">Pre-flight checklist</div>
      <h2 className="fd font-extrabold text-3xl leading-[1.05] mb-3">Before you fly.</h2>
      <p className="fd text-[15px] leading-relaxed text-[#3a3a3a] mb-6">
        The admin layer. Boring, skippable — except in Japan, getting these right is the difference between a great trip and standing in a 7-Eleven at 11pm explaining your debit card.
      </p>
      <div className="border-t-2 border-[#1a1a1a]">
        {PREP.map((text, i) => (
          <div key={i} className="flex items-start gap-3 py-4 border-b border-[#1a1a1a]/20">
            <div className="fm text-[10px] text-[#6b5a3e] flex-shrink-0 mt-1 w-5">{String(i + 1).padStart(2, "0")}</div>
            <div className="flex-1 fd text-[15px] leading-snug">{text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Intel() {
  return (
    <div className="sin px-5 py-6 space-y-6">
      <div>
        <div className="fm text-[10px] uppercase tracking-[0.2em] text-[#c8102e] mb-2">Field notes</div>
        <h2 className="fd font-extrabold text-3xl leading-[1.05]">Things nobody tells you.</h2>
      </div>
      {INTEL.map((item, i) => (
        <div key={i} className={i === 0 ? "border-t-2 border-[#1a1a1a] pt-5" : "border-t border-[#1a1a1a]/30 pt-5"}>
          <h3 className="fd font-bold text-lg mb-2">{item.title}</h3>
          <p className="fd text-[14px] leading-relaxed text-[#3a3a3a]">{item.body}</p>
        </div>
      ))}
      <div className="border-t-2 border-[#1a1a1a] pt-5 pb-4">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
          <p className="fm text-[11px] leading-relaxed text-[#6b5a3e]">
            Restaurant info, hours, and prices change. Confirm reservations 3–5 days before. Starting point, not a fence.
          </p>
        </div>
      </div>
    </div>
  );
}

function LinkBtn({ href, icon: Icon, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 fm text-[10px] uppercase tracking-wider border-b border-[#1a1a1a] pb-0.5 hover:text-[#c8102e] hover:border-[#c8102e] transition-colors ${className}`}>
      <Icon className="w-3 h-3" strokeWidth={2} /> {children}
    </a>
  );
}
