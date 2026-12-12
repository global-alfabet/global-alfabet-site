// The Global Alfabet Studio library (/studio/library): our work, to show the range of what we make for clients.
// Order here = order on the site. Each item gets its own page at /studio/library/<slug>, in the sitemap.
//
// Honesty (brand rules): every item today is concept work for a fictional brand. Each item page says so ("label"
// below, or the default), and items made with AI-assisted tools (ai: true) also say "Made with AI-assisted tools."
// Never name a real client, and never claim results, figures or reviews.
//
// An item:
//   slug       address: /studio/library/<slug>; pictures in public/library/<slug>/
//   brand      the (fictional) brand's name, the page's heading
//   business   what the business is, in a few words ("Boxing and strength gym")
//   industry   an id from `industries` below (the library's industry filter)
//   kind       "app" | "website" | "logo" | "render" (the library's tabs, see `kinds`)
//   summary    what we made, one sentence
//   choices    the design choices, 2 or 3 short lines
//   mobile     phone screens, shown in a phone frame:   [{ src, alt, width, height, small }]
//   desktop    desktop pages, shown in a browser frame: [{ src, alt, width, height, small }]
//   images     everything else (logos, renders, mock-ups), shown as a gallery, below the screens when there are any:
//              [{ src, alt, width, height, small, caption }]. The card cover is the desktop page when there is one.
//   compare    optional: two pictures of the same view, compared with a slider:
//              { before: { src, alt, label }, after: { src, alt, label }, width, height, caption }
//   tools      what it was made with
//   made       "YYYY-MM": the month we made it, shown on the page
//   updated    optional "YYYY-MM-DD": the day the item's page last changed on the live site (the day its pull request
//              merged). The sitemap's lastmod. Without it, the first day of `made`. Change it when you change the item.
//   ai         true if any picture was made with AI-assisted tools
//   label      optional: replaces "Concept work for a fictional brand." when that isn't the right words
//   share      optional: a 1200x630 JPG for link previews (WhatsApp, LinkedIn…); without it the site's own picture
//
// Pictures: WebP, as small as they can be. `width` and `height` are the file's own size (they stop the page jumping
// while it loads). `small` is the same picture at half the width ("-sm.webp"), used on cards and on phones.
// Phone screens: 2x (600x1280 for a 300x640 design). Desktop pages: 1600x1000. Logo boards: 1600x1200.
// A new item with a Google Stitch design: export each screen as PNG, convert to WebP (full and -sm), add it here,
// and set `ai: true`. Stitch designs are made with AI, so their pages must say "Made with AI-assisted tools.".

export const kinds = [
  { id: "app", type: "apps", tab: "Apps & UI", label: "App", one: "app", plural: "apps", service: "ui-ux", blurb: "App screens and user journeys." },
  {
    id: "website",
    type: "websites",
    tab: "Websites",
    label: "Website",
    one: "website",
    plural: "websites",
    service: "website-development",
    blurb: "Websites, on a phone and on a desktop.",
  },
  {
    id: "logo",
    type: "logos",
    tab: "Logos",
    label: "Logo",
    one: "logo",
    plural: "logos",
    service: "logo-design",
    blurb: "Logo directions, and how they look in use.",
  },
  { id: "render", type: "3d", tab: "3D", label: "3D render", one: "3D render", plural: "3D renders", service: "3d-renders", blurb: "Houses in 3D, inside and out." },
];
export const kindById = Object.fromEntries(kinds.map((k) => [k.id, k]));
export const kindByType = Object.fromEntries(kinds.map((k) => [k.type, k]));

/** "4 apps", "One logo", "One 3D render". */
export const countOf = (kind, n) => (n === 1 ? `One ${kind.one}` : `${n} ${kind.plural}`);

export const industries = [
  { id: "events", label: "Events" },
  { id: "agriculture", label: "Agriculture" },
  { id: "automotive", label: "Automotive" },
  { id: "architecture", label: "Architecture" },
  { id: "beauty", label: "Beauty" },
  { id: "construction", label: "Construction" },
  { id: "education", label: "Education" },
  { id: "energy", label: "Energy" },
  { id: "engineering", label: "Engineering" },
  { id: "fashion", label: "Fashion" },
  { id: "finance", label: "Finance" },
  { id: "fitness", label: "Fitness" },
  { id: "food-drink", label: "Food and drink" },
  { id: "health", label: "Health" },
  { id: "hospitality", label: "Hotels and travel" },
  { id: "legal", label: "Legal" },
  { id: "nonprofit", label: "Charities and nonprofits" },
  { id: "logistics", label: "Logistics" },
  { id: "property", label: "Property" },
  { id: "retail", label: "Retail" },
];
export const industryById = Object.fromEntries(industries.map((i) => [i.id, i]));

export const CONCEPT_LABEL = "Concept work for a fictional brand.";
export const AI_LABEL = "Made with AI-assisted tools.";

// Picture helpers: public/library/<slug>/<name>.webp and <name>-sm.webp, with the full size's width and height.
const pic = (slug, name, width, height, alt, caption) => ({
  src: `/library/${slug}/${name}.webp`,
  small: `/library/${slug}/${name}-sm.webp`,
  width,
  height,
  alt,
  ...(caption ? { caption } : {}),
});
const phone = (slug, name, alt) => pic(slug, name, 600, 1280, alt);
const appScreen = (slug, name, alt) => pic(slug, name, 660, 1428, alt);
const page = (slug, alt) => pic(slug, "desktop", 1600, 1000, alt);

// The week-47 concept work (designed 15 Nov 2026): drawn in HTML, CSS and SVG with free (SIL Open Font Licence)
// fonts; the house is a three.js model. No photos, stock or AI.
const DRAWN = ["HTML and CSS", "SVG"];

export const library = [
  // Brands 13 and 15 (designed 12 Dec 2026), the last two of the planned 24. Kept together at the top of the list, like
  // Kernaby and Kettlow (PR #52).
  // Garvell Barbers: drawn in HTML, CSS and SVG with SIL OFL fonts (Alfa Slab One, Pacifico, Libre Franklin); logo,
  // hanging sign, window decal, chairs, shop front, barber pole, appointment card and service list drawn in code. No
  // photos, stock or AI (the brief's optional stock photos were not needed). No prices and no offers: the brief's
  // example prices and its loyalty line were left out until Julius decides (safe choice, 12 Dec 2026). Times, hours,
  // bookings and visits are labelled as examples. No faces: barbers are first names with initials.
  {
    slug: "garvell",
    share: "/library/garvell/share.jpg",
    brand: "Garvell Barbers",
    business: "Barber shop",
    industry: "beauty",
    kind: "website",
    summary: "A website and booking screens for a four-chair barber shop, with its badge logo, a hanging sign, a window decal and an appointment card.",
    choices: [
      "Cream and paper with barber black and a clean pole red, used in stripes, buttons and small badges, never as a full red page.",
      "The logo is a round badge: GARVELL in Alfa Slab One around a black ring, Barbers in Pacifico and a short band of pole stripes.",
      "Screens show what's free now and book a chair in three taps; times, bookings and hours are labelled as examples, and there are no prices.",
    ],
    mobile: [
      appScreen("garvell", "today", "Garvell's Today screen on cream: the badge, Open today 09:00 to 19:00, a black card reading Chairs free now: 1 with a red Walk in button (sample), and a Book a chair list of five services with their times."),
      appScreen("garvell", "book", "Garvell's booking screen for Skin fade, 40 min: four barber choices shown as initials (Sam, Nico, Jo, Any barber) with Nico picked, a day strip with Tue 12 picked, five times with 13:40 in red, and a Book 13:40 with Nico button. Example times."),
      appScreen("garvell", "booked", "Garvell's booked screen on barber black: a red tick, \"See you Tuesday, Dan.\", a paper ticket for a skin fade with Nico on Tue 12 Jan at 13:40, Add to calendar and Change or cancel buttons, and a pole-stripe band. Example booking."),
      appScreen("garvell", "visits", "Garvell's Your cuts screen: two past visits with Book again buttons, a card asking \"Same again in four weeks?\", a drawn shop front with the address and opening hours, and Get directions and Get in touch buttons. Example visits and hours."),
    ],
    desktop: [
      page("garvell", 'Garvell\'s home page: a cream hero with a pole-stripe edge, "Sharp cuts. Easy booking." in black and red slab capitals, Book a chair and See services buttons, and the badge sign hanging from a black iron bracket.'),
      pic(
        "garvell",
        "desktop-sections",
        1600,
        2244,
        "The rest of Garvell's home page: four drawn chairs, three busy and one free to walk in (a sample), six services with their times on paper cards, a black band reading \"Walk-ins welcome when a chair is free. Bookings come first.\", a pole-stripe rule and a black footer with example hours.",
      ),
      pic(
        "garvell",
        "desktop-services",
        1600,
        2296,
        "Garvell's Services page: a black menu board hanging from a hook, listing six services with a short line and a time each, then three barber cards for Sam, Nico and Jo with initials and Book buttons. Example times.",
      ),
    ],
    images: [
      pic(
        "garvell",
        "logo-board",
        1600,
        1200,
        "The Garvell Barbers logo board: the round badge with GARVELL on a black ring and Barbers in red script, a cream G on a red circle, the wordmark in cream on black, palette and type.",
        "The logo, its alternates, palette and type.",
      ),
      pic(
        "garvell",
        "sign",
        1600,
        1200,
        "Flat artwork for Garvell's double-sided hanging sign, the badge on one face and the wordmark on black on the other, beside a window decal in pole red with Walk-ins welcome and the opening hours.",
        "The hanging sign and the window decal. Example hours.",
      ),
      pic(
        "garvell",
        "mockup-sign",
        1600,
        1200,
        "An illustration of the Garvell shop front on a cream brick wall: a black fascia with the wordmark, the window decal, a red and cream barber pole, a door marked No. 7, and the badge sign hanging from a bracket.",
        "The shop on the street. An illustration, drawn in code.",
      ),
      pic(
        "garvell",
        "mockup-phone",
        1600,
        1200,
        "An illustration of a phone showing Garvell's Today screen on a pale counter, with scissors, a comb and a folded towel with red stripes.",
        "The Today screen on the counter. An illustration, drawn in code.",
      ),
      pic(
        "garvell",
        "mockup-card",
        1600,
        1200,
        "An illustration of a printed Garvell service list with times, the black back of an appointment card with the wordmark, and its cream front reading Your next cut with Nico, Tue 12 Jan, 13:40.",
        "Service list and appointment card. An illustration, drawn in code. Example times.",
      ),
    ],
    tools: DRAWN,
    made: "2026-12",
    updated: "2026-12-12",
    ai: false,
  },
  // Ollibo: drawn in HTML, CSS and SVG with SIL OFL fonts (Baloo 2, Lexend); logo, shapes, notebook, worksheet, folder,
  // session card and door sticker drawn in code. Drawn only, by choice (12 Dec 2026): no photos at all, so no children
  // or children's hands (the brief's optional stock photos, 1288566609 included, were not used). No prices and no
  // offers: the brief's example prices and its free first session were left out until Julius decides. No marks, scores,
  // exams, school years or tutor qualifications. Sessions, notes, dates, the timetable and hours are labelled as examples.
  {
    slug: "ollibo",
    share: "/library/ollibo/share.jpg",
    brand: "Ollibo",
    business: "Tutoring centre",
    industry: "education",
    kind: "website",
    summary: "A website and parent screens for an after-school tutoring centre for ages 9 to 16, with its logo, a worksheet and folder, and a door sticker.",
    choices: [
      "White with big flat circles and rounded blocks in sunflower, ultramarine and periwinkle, calm ink type, and one small poppy dot.",
      "The logo is ollibo in lowercase Baloo 2, starting with a sunflower circle and ending with an ultramarine one, with a poppy dot on the i.",
      "Session notes say what was practised, what went well and what to try at home, never marks; sessions, dates and the timetable are labelled as examples, and there are no prices.",
    ],
    mobile: [
      appScreen("ollibo", "week", "Ollibo's This week screen: a big sunflower circle at the top right, \"Hi, Rumi\", a chip for Leo, age 11, two session cards (Maths on Tuesday with Ada, Reading and writing on Thursday with Ben) and a periwinkle card for the homework room. Example sessions."),
      appScreen("ollibo", "note", "Ollibo's session note, \"Maths with Ada, Tue 12 Jan\": what we practised, what went well and a ten-minute task to try at home, each with a small poppy dot, a butter card for next time and a Reply to Ada button. Example note."),
      appScreen("ollibo", "book", "Ollibo's Meet a tutor first screen: subject chips with Maths picked, age chips with 9 to 11 picked, three example dates with Wed 20 Jan picked, and a Book Wed 20 Jan, 16:00 button in ultramarine."),
      appScreen("ollibo", "plans", "Ollibo's Plans screen: Once a week, Twice a week and Homework room only on rounded cards with a coloured circle each, a note to ask about prices at the first session, and a drawn map tile for the centre with its hours. Example hours."),
    ],
    desktop: [
      page("ollibo", 'Ollibo\'s home page: "Homework feels easier with someone beside you." in large ink Baloo 2, Book a first session and See the timetable buttons, and a sunflower circle, an ultramarine block and a periwinkle circle behind a drawn open notebook and pencil.'),
      pic(
        "ollibo",
        "desktop-sections",
        1600,
        1911,
        "The rest of Ollibo's home page: three subject cards with a big circle each, How it works in three numbered steps on butter, a periwinkle band reading \"Groups of up to six, so everyone gets time with the tutor.\" and an ultramarine footer with example hours.",
      ),
      pic(
        "ollibo",
        "desktop-timetable",
        1600,
        1228,
        "Ollibo's Timetable page: day tabs with Tuesday picked, five sessions with a coloured circle for each subject, tutor, ages and places left, one full with a waiting list, and a sunflower card reading \"New here?\" Example timetable.",
      ),
    ],
    images: [
      pic(
        "ollibo",
        "logo-board",
        1600,
        1200,
        "The Ollibo logo board: ollibo in ink with a sunflower first o, an ultramarine last o and a poppy dot, the same in white on ultramarine, the two overlapping circles as an icon, palette and type.",
        "The logo, its alternates, palette and type.",
      ),
      pic(
        "ollibo",
        "mockup-devices",
        1600,
        1200,
        "An illustration of a laptop showing Ollibo's Timetable page and a phone showing a session note, on a pale table with a sunflower mug.",
        "The Timetable page and a session note. An illustration, drawn in code.",
      ),
      pic(
        "ollibo",
        "mockup-folder",
        1600,
        1200,
        "An illustration of an ultramarine Ollibo folder, a Fractions practice worksheet with three sums to try at home, a pencil, and a session card reading Tue 16:00, Maths with Ada.",
        "Worksheet, folder and session card. An illustration, drawn in code. Example session.",
      ),
      pic(
        "ollibo",
        "mockup-door",
        1600,
        1200,
        "An illustration of a glass door with the Ollibo icon sticker, the wordmark and the opening hours, beside a white wall sign pointing up the stairs to the first floor.",
        "The door sticker. An illustration, drawn in code. Example hours.",
      ),
    ],
    tools: DRAWN,
    made: "2026-12",
    updated: "2026-12-12",
    ai: false,
  },
  // Brands 23 and 24 (designed 28 Nov 2026). Kept together at the top of the list, like Ivrosa and Holtrig (PR #49).
  // Kernaby Farm Supply: drawn in HTML, CSS and SVG with SIL OFL fonts (Vollkorn, Lato); logo, woodcut prints, sacks,
  // fence diagram, price board and seed bag drawn in code; free Adobe Stock photos licensed under the Standard licence
  // (Adobe backup LOG, 27 Nov 2026), marketing's keep/crop picks only: 1039036751 (home page hero and share picture,
  // a faint print and a small tag blurred, cropped above the pallets), 154650087 (fencing band, cropped clear of the
  // tape and a bottle), 269772433 (Fencing page photo and phone mockup background, cropped to the post and wire,
  // blurred in the mockup). 858630641, 92525026 and 531518019 were kept by marketing but not used (the sacks and
  // category tiles are drawn); 304397228 dropped by marketing. No prices anywhere: stock and times are labelled as examples. Every stock photo is
  // captioned as stock. No AI.
  {
    slug: "kernaby",
    share: "/library/kernaby/share.jpg",
    brand: "Kernaby Farm Supply",
    business: "Farm supply store",
    industry: "agriculture",
    kind: "website",
    summary: "A website and reserve-and-collect screens for a farm supply store, with its logo, woodcut prints and two own-label feed sacks.",
    choices: [
      "Kraft, soil brown and a soft maize, with heavy Vollkorn headings and woodcut-style prints drawn in SVG for each part of the yard.",
      "The logo is a single maize kernel with three cut lines above Kernaby, with FARM SUPPLY under a rough-edged rule.",
      "Screens say what's in stock and when to collect it; stock, times and the yard ticket are labelled as examples, and there are no prices.",
    ],
    mobile: [
      appScreen("kernaby", "stock", "Kernaby's Stock screen: a soil-brown header with the logo and a search field, five woodcut category tiles (seed, feed, fencing, tools, water), and a list of layer feed, barbed wire, a water tank and vegetable seed packets, marked In stock or Order in. Example stock."),
      appScreen("kernaby", "item", "Kernaby's item screen for Layer feed, 50 kg: a large woodcut print of a hen on kraft, a quantity stepper set to 10 sacks, the line \"Pellets for laying hens. Feed as the label says.\" and a Reserve for collection button."),
      appScreen("kernaby", "reserve", "Kernaby's Your reservation screen: 10 sacks of layer feed and 2 rolls of barbed wire, three collection times with Tomorrow 07:00 to 12:00 picked in maize, \"Pay at the yard when you collect.\" and a Reserve button. Example times."),
      appScreen("kernaby", "ticket", "Kernaby's yard ticket on soil brown: a kraft ticket reading Ticket 0427, Ready to collect, Bay 3, a drawn square pattern (not a real code) and the items, with \"Show this at the yard gate.\""),
    ],
    desktop: [
      page("kernaby", 'Kernaby\'s home page: a wide stock photo of kraft sacks stacked in a warehouse, with a frosted card reading "Seed, feed and fencing, ready when you are." and Check stock and Ask for a delivery quote buttons.'),
      pic(
        "kernaby",
        "desktop-sections",
        1600,
        2894,
        "The rest of Kernaby's home page: five kraft cards with woodcut prints for what's in the yard, three numbered steps on kraft, the two own-label sacks on soil brown, a fencing band with a stock photo of timber posts, and a soil footer with example hours.",
      ),
      pic(
        "kernaby",
        "desktop-fencing",
        1600,
        2636,
        "Kernaby's Fencing page: a stock photo of a fence post and wire, a table of wire, posts and droppers with sizes, units and example stock (no prices), a woodcut diagram of a fence line with five labels, and a delivery quote form.",
      ),
    ],
    images: [
      pic(
        "kernaby",
        "logo-board",
        1600,
        1200,
        "The Kernaby logo board: a maize kernel with three cut lines above Kernaby in soil-brown Vollkorn and FARM SUPPLY under a rough rule, the kernel in a soil circle, the wordmark in kraft on soil, palette and type.",
        "The logo, its alternates, palette and type.",
      ),
      pic(
        "kernaby",
        "packaging",
        1600,
        1200,
        "Flat artwork for two Kernaby own-label 50 kg feed sacks, front and back: a soil band with the logo, a woodcut hen or young bird, the product name, a maize 50 kg box, storage lines and a blank batch box.",
        "Own-label feed sacks, front and back. Fictional product, example weights.",
      ),
      pic(
        "kernaby",
        "mockup-sacks",
        1600,
        1200,
        "An illustration of the two Kernaby feed sacks standing on a wooden pallet against a kraft wall, with the logo sign above.",
        "The sacks in the yard. An illustration, drawn in code.",
      ),
      pic(
        "kernaby",
        "mockup-phone",
        1600,
        1200,
        "A phone showing Kernaby's yard ticket in front of a blurred stock photo of a fence post and wire, with a frosted card reading \"Show your ticket at the yard gate.\"",
        "The yard ticket on a phone. Stock photo, blurred, with our screen added.",
      ),
      pic(
        "kernaby",
        "mockup-board",
        1600,
        1200,
        "An illustration of a chalk-style board headed In the yard today with the Kernaby logo, listing feed, wire, posts, tanks and seed as in stock or order in, beside a kraft seed bag with the kernel stamp.",
        "Stock board and seed bag. An illustration, drawn in code. Example stock.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    updated: "2026-11-28",
    ai: false,
  },
  // Kettlow: drawn in HTML, CSS and SVG with SIL OFL fonts (Gabarito, Rethink Sans); logo, badge and leaflet drawn in
  // code; free Adobe Stock photos licensed under the Standard licence (Adobe backup LOG, 25 and 27 Nov 2026),
  // marketing's keep/crop picks only: 238888239 (home page hero, share picture, home screen and phone mockup; the
  // right fifth cropped off, faces cut above the mouth), 1575040101 (tea and a chat, cropped above the phone on the
  // table), 471326793 (help with a phone, passers-by trimmed), 980775284 (a lift to the shops, the shop sign and the
  // trolley cropped out), 544856345 (Volunteer page, hands only), 488728476 (cork board behind the leaflet).
  // 678307715 and 265749079 not used; 532673979 dropped by marketing. Not a
  // real charity or cause: no amounts, figures, impact claims or registration wording. Every stock photo is captioned
  // as stock; the three home page cards with recognisable people (1575040101, 471326793, 980775284) also say "People
  // shown are models." (Adobe Stock's sensitive-use terms; reviewer, 29 Nov 2026). Kettlow coral (#F2787A, pink-salmon) is kept for shapes only and is not Alfa Homes' coral. No AI.
  {
    slug: "kettlow",
    share: "/library/kettlow/share.jpg",
    brand: "Kettlow",
    business: "Charity",
    industry: "nonprofit",
    kind: "website",
    summary: "A website and screens for a neighbourhood charity whose volunteers visit for tea and a chat, with its logo, a volunteer badge and a leaflet.",
    choices: [
      "White and warm paper with warm photos, blue-black ink for type and buttons, and a pink-salmon coral only in shapes, never in text.",
      "The logo is kettlow in lowercase Gabarito, with the o drawn as a small coral cup with one curl of steam.",
      "Every screen says what happens on a visit, not what it achieves: no amounts, figures or claims, and the Give screen has no preset amounts.",
    ],
    mobile: [
      appScreen("kettlow", "home", "Kettlow's Home screen: the logo, a rounded stock photo of tea being poured, \"A cup of tea, and someone to share it with.\" with a coral highlight behind someone, and three cards: Ask for a visit, Volunteer and Give."),
      appScreen("kettlow", "ask", "Kettlow's Ask for a visit screen: \"Who would like a visit?\" with Someone I know picked, first name and area fields, best-day chips with Mon and Fri picked, what-would-help chips, and an Ask for a visit button. Example form."),
      appScreen("kettlow", "volunteer", "Kettlow's Volunteer screen, \"Give an hour a week\": three numbered steps in coral-ringed circles, chips for when you're free, a Volunteer with us button and a note about references."),
      appScreen("kettlow", "give", "Kettlow's Give screen: the cup icon, Once and Monthly, one empty Amount field with no preset amounts, \"Gifts pay for volunteer training, travel and tea.\" and a Continue button. Example screen; nothing is taken."),
    ],
    desktop: [
      page("kettlow", 'Kettlow\'s home page: a wide stock photo of tea being poured at a table, with a frosted card reading "A cup of tea, and someone to share it with." and Ask for a visit and Volunteer with us buttons.'),
      pic(
        "kettlow",
        "desktop-sections",
        1600,
        2220,
        "The rest of Kettlow's home page: How a visit works in three steps on warm paper, three stock photo cards for tea and a chat, help with a phone and a lift to the shops, each tagged \"Stock photo. People shown are models.\", a coral wash band asking \"Have an hour a week?\", and an ink footer.",
      ),
      pic(
        "kettlow",
        "desktop-volunteer",
        1600,
        1386,
        "Kettlow's Volunteer page: \"Volunteer with Kettlow\" beside a stock photo of hands on a phone, three cards (what you'd do, what we ask, what we give you, labelled example terms), two short questions and a Volunteer with us button.",
      ),
    ],
    images: [
      pic(
        "kettlow",
        "logo-board",
        1600,
        1200,
        "The Kettlow logo board: kettlow in ink Gabarito with the o as a coral cup and a curl of steam, the cup on a coral wash square, the logo in white on ink, palette and type.",
        "The logo, its alternates, palette and type.",
      ),
      pic(
        "kettlow",
        "mockup-phone",
        1600,
        1200,
        "A phone showing Kettlow's Ask for a visit screen in front of a blurred stock photo of a teacup and teapot, with a frosted card reading \"Ask for a visit, in a minute.\"",
        "The Ask for a visit screen. Stock photo, blurred, with our screen added.",
      ),
      pic(
        "kettlow",
        "mockup-badge",
        1600,
        1200,
        "An illustration of a white Kettlow volunteer badge on an ink lanyard, with the cup icon, a blank name line and the logo on warm paper.",
        "Volunteer badge. An illustration, drawn in code.",
      ),
      pic(
        "kettlow",
        "mockup-leaflet",
        1600,
        1200,
        "A Kettlow leaflet pinned to a stock photo of a cork board: the logo, a stock photo of tea, tagged as stock, the hero line, three numbered steps and hello@kettlow.example.",
        "Example leaflet. Stock photos of a cork board and of tea, with our leaflet added.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    updated: "2026-11-28",
    ai: false,
  },
  // Brands 21 and 22 (designed 27 Nov 2026). Kept together at the top of the list, like Ostrak and Arbekk (PR #44)
  // and Skarvo and Penrayo (PR #47).
  // Ivrosa Flowers: drawn in HTML, CSS and SVG with SIL OFL fonts (Gloock, Albert Sans); logo, wrap print, care card,
  // tag and flat lay drawn in code; free Adobe Stock photos licensed under the Standard licence (Adobe backup LOG,
  // 24 Nov 2026): 531281427 (home page hero and share picture, cropped to the bouquet below the florist's face),
  // 108963532 (bouquet cards and screens, workroom photos), 644240402 (bouquet cards, events photo, phone mockup
  // background, blurred), 1192572328 (wrap mockup, cropped clear of the card reader, with our wrap print added).
  // 1894114060 not used; 164676436 dropped by marketing. Every stock photo is captioned as stock. No AI.
  {
    slug: "ivrosa",
    share: "/library/ivrosa/share.jpg",
    brand: "Ivrosa Flowers",
    business: "Florist",
    industry: "retail",
    kind: "website",
    summary: "A photo-led website and ordering screens for a florist, with its logo, a bouquet wrap and a care card.",
    choices: [
      "White first and photo-led, with Gloock headings, one leaf green for buttons and peony pink only in the petal, the wrap and small markers.",
      "The logo is ivrosa in lowercase Gloock, with the dot of the i a single peony petal on a thin green stem.",
      "Every bouquet names its flowers and comes with a care card; prices, dates and orders are labelled as examples.",
    ],
    mobile: [
      phone("ivrosa", "week", "Ivrosa's This week's flowers screen: a stock photo card for The market bunch, $38 (example price), with chips for ranunculus, eucalyptus and waxflower, the next card cut off at the edge as the row scrolls, and a petal-pink subscription card."),
      phone("ivrosa", "bouquet", "Ivrosa's bouquet screen for The market bunch, $38: a stock photo of ranunculus, four flower names with peony ticks, Small, Medium and Large chips with Medium picked, a card message field and a green Add to basket button."),
      phone("ivrosa", "delivery", 'Ivrosa\'s delivery screen, "When should it arrive?": Thu 4, Fri 5 and Sat 6 Feb with Friday picked, collect or delivery, delivery address and recipient\'s phone fields, and Continue to payment. Example dates.'),
      phone("ivrosa", "care", 'Ivrosa\'s care card screen, "Keep them going": four steps with thin green line icons (trim, vase, water, place) and a green card for The market bunch, delivered Fri 5 Feb. Example order.'),
    ],
    desktop: [
      page("ivrosa", 'Ivrosa\'s home page: "Flowers, named and wrapped by hand." in large Gloock type on white beside a tall stock photo of a pink bouquet, with a frosted card naming its flowers and saying it is a stock photo.'),
      pic(
        "ivrosa",
        "desktop-sections",
        1600,
        2976,
        "The rest of Ivrosa's home page: three bouquet cards with example prices, a petal-pink subscription band, a flowers for small events section with a stock photo, the wrap mockup, and a leaf-green footer.",
      ),
      pic(
        "ivrosa",
        "desktop-care",
        1600,
        1830,
        "Ivrosa's flower care page: How to keep your flowers going, four green cards with line drawings (trim, vase, water, place), one line on each flower this month beside a stock photo, and two short questions.",
      ),
    ],
    images: [
      pic(
        "ivrosa",
        "logo-board",
        1600,
        1200,
        "The Ivrosa logo board: ivrosa in black Gloock with a peony petal over the i and flowers below, the petal and stem in a pink circle, the logo in white on leaf green, palette and type.",
        "The logo, its alternates, palette and type.",
      ),
      pic(
        "ivrosa",
        "wrap",
        1600,
        1200,
        "Flat artwork for the Ivrosa bouquet wrap: white paper with a repeat of small peony petals and green stems, pink tissue, a round seal, a green ribbon and tag, and an A6 care card front and back.",
        "The bouquet wrap, flat artwork.",
      ),
      pic(
        "ivrosa",
        "mockup-wrap",
        1600,
        1200,
        "A stock photo of hands wrapping a small bouquet in pink paper, with the Ivrosa petal print added to the paper.",
        "The wrap in use. Stock photo with our print added.",
      ),
      pic(
        "ivrosa",
        "mockup-phone",
        1600,
        1200,
        "A phone showing Ivrosa's bouquet screen in front of a blurred stock photo of wrapped flowers in buckets, with a frosted card reading \"Every flower, named.\"",
        "The bouquet screen at the shop. Stock photo, blurred, with our screen added.",
      ),
      pic(
        "ivrosa",
        "mockup-flatlay",
        1600,
        1200,
        "An illustration of the Ivrosa care card front and back and the green swing tag on a ribbon, with two eucalyptus sprigs and a few loose peony petals on white.",
        "Care card and tag. An illustration, drawn in code.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    updated: "2026-11-27",
    ai: false,
  },
  // Holtrig Auto Repairs: drawn in HTML, CSS and SVG with SIL OFL fonts (Zilla Slab, Rubik); logo, sign, brake
  // diagram, workshop front, job card and key tag drawn in code; free Adobe Stock photos licensed under the Standard
  // licence (Adobe backup LOG, 24 Nov 2026): 479178273 (home page hero and share picture, a small mark on the engine
  // cover blurred), 401102578 (prices photo and the Found something screen), 223406218 (How it works photo, cropped
  // above the lift's labels and stripes, an exhibition sign blurred, colour toned down), 168473828 (phone mockup
  // background, blurred so no maker marks can be read). 517164845 not used; 435242134 dropped by marketing. Every
  // stock photo is captioned as stock. Kept clear of JetWash (a real client): no navy, emerald, pale blue or washing. No AI.
  {
    slug: "holtrig",
    share: "/library/holtrig/share.jpg",
    brand: "Holtrig Auto Repairs",
    business: "Auto repair workshop",
    industry: "automotive",
    kind: "website",
    summary: "A website and booking screens for a car repair workshop, with its logo, a written quote, a brake diagram and the workshop sign.",
    choices: [
      "Grey steel blue on white and concrete, with gunmetal for the header, footer and sign; Zilla Slab headings and squarer 8 px corners.",
      "The logo is HOLTRIG in slab capitals on a steel bar like a workshop lintel, with the crossbar of the H drawn as a hex-bolt head.",
      "Each screen says what the job is, what was found and what it costs, in that order; prices, times and findings are labelled as examples.",
    ],
    mobile: [
      phone("holtrig", "book", 'Holtrig\'s booking screen, "What does your car need?": chips for service, brakes, tyres, battery, warning light and something else with Brakes picked, a registration field reading PLATE 001, three example times and a Book a repair button.'),
      phone("holtrig", "quote", "Holtrig's Your quote screen for PLATE 001: front brake pads fitted $120, brake fluid change 45, labour included, total $165, \"Nothing is done until you approve it.\", and Approve and Ask a question buttons. Example prices."),
      phone("holtrig", "found", 'Holtrig\'s "We found something else" screen: a stock photo of tyres, a note that the rear tyres are close to the wear marks, $140 for two, and Add to this job and Not now buttons. Example finding and prices.'),
      phone("holtrig", "ready", "Holtrig's status screen: a steel blue timeline from booked in at 08:00 to ready to collect at 14:30, a gunmetal card reading Ready to collect at Bay 2, and a Message the workshop button. Example times."),
    ],
    desktop: [
      page("holtrig", 'Holtrig\'s home page: a gunmetal header and a wide stock photo of gloved hands working in an engine bay, with a frosted card reading "Car repairs, explained before we start." and Book a repair and How it works buttons.'),
      pic(
        "holtrig",
        "desktop-sections",
        1600,
        2664,
        "The rest of Holtrig's home page: eight cards with thin steel blue icons for what the workshop fixes, four numbered steps on concrete beside a stock photo of a car on a lift, an example price table beside a stock photo of tyres, and a gunmetal footer with example hours.",
      ),
      pic(
        "holtrig",
        "desktop-brakes",
        1600,
        1548,
        "Holtrig's Brakes page: three signs to watch for, a drawn diagram of a disc, pad and calliper with a plain line on each, three numbered steps and an example price table.",
      ),
    ],
    images: [
      pic(
        "holtrig",
        "logo-board",
        1600,
        1200,
        "The Holtrig logo board: HOLTRIG in gunmetal slab capitals on a steel blue bar with AUTO REPAIRS below, the H with its hex-bolt crossbar on a steel blue square, the logo in white on gunmetal, palette and type.",
        "The logo, its alternates, palette and type.",
      ),
      pic(
        "holtrig",
        "sign",
        1600,
        1200,
        "Flat artwork for the Holtrig sign set: a long gunmetal fascia with the white logo, steel blue bay number plates 1 to 4, an opening-hours plate with example hours, and an A-board reading Book a repair.",
        "Fascia, bay numbers, hours plate and A-board, flat artwork.",
      ),
      pic(
        "holtrig",
        "mockup-front",
        1600,
        1200,
        "An illustration of a two-bay workshop front with the Holtrig fascia over two roller doors, bay numbers 1 and 2, and the A-board on the pavement.",
        "The workshop front. An illustration, drawn in code.",
      ),
      pic(
        "holtrig",
        "mockup-phone",
        1600,
        1200,
        "A phone showing Holtrig's Your quote screen on a workbench in front of a blurred stock photo of a tool wall, with a frosted card reading \"Approve each job from your phone.\"",
        "The quote on a phone. Stock photo, blurred, with our screen added.",
      ),
      pic(
        "holtrig",
        "mockup-jobcard",
        1600,
        1200,
        "An illustration of a printed Holtrig job card for PLATE 001 with the quote lines and a total of $165, beside a steel blue key tag for Bay 2 on a concrete surface.",
        "Example job card and key tag. An illustration, drawn in code.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    updated: "2026-11-27",
    ai: false,
  },
  // Brands 19 and 20 (designed 26 Nov 2026). Kept together at the top of the list, like Ostrak and Arbekk (PR #44).
  // Skarvo: drawn in HTML, CSS and SVG with SIL OFL fonts (Exo 2, Instrument Sans); logo, van and map drawn in code;
  // free Adobe Stock photos licensed under the Standard licence (Adobe backup LOG, 23 Nov 2026): 980807027 (home page
  // hero, captioned as stock), 1095431492 (business band, captioned; and blurred behind the phone mockup), 450469085
  // (label mockup, cropped above the numbers on the glass). 301642815 and 425912788 not used; 374737303 dropped by marketing. No AI.
  {
    slug: "skarvo",
    share: "/library/skarvo/share.jpg",
    brand: "Skarvo",
    business: "Courier",
    industry: "logistics",
    kind: "app",
    summary: "A booking and tracking app and website for a same-day courier, with its logo, a drawn map, the van livery and a shipping label.",
    choices: [
      "White and fog first, with night navy for text and one signal orange for the parcel, slashes, route and buttons, never for text on white.",
      "The logo is SKARVO in heavy italic capitals, with the last O a tilted orange parcel and one white tape line across it.",
      "Times, sizes and prices in plain numbers, every one labelled as an example, with no promises about speed or cover.",
    ],
    mobile: [
      phone("skarvo", "send", 'Skarvo\'s Send a parcel screen: collect from and deliver to fields, Small, Medium and Large size chips with Medium picked, Today $9.50 and Tomorrow $6.00 (example prices) and an orange Book collection button.'),
      phone("skarvo", "track", "Skarvo's Track screen for SK 4821 7730: a drawn map of unnamed streets with an orange route and a navy van, arriving between 14:00 and 15:00, a timeline at Out for delivery and Sam, the driver."),
      phone("skarvo", "delivered", 'Skarvo\'s Delivered screen: a navy tick, "Delivered at 14:36.", left with reception, signed by Ana, and a drawn delivery photo of a parcel at a door, marked as an example.'),
      phone("skarvo", "business", "Skarvo's Business account screen for an example shop: 18 sent this week and 2 out now (example figures), a regular pickup switch for Mon, Wed and Fri at 15:00, and four recent parcels with status chips."),
    ],
    desktop: [
      page("skarvo", 'Skarvo\'s home page: "Parcels across town, picked up when you\'re ready." in large white italic type on night navy under three orange slashes, beside a stock photo of a courier wheeling a parcel from a white van.'),
      pic(
        "skarvo",
        "desktop-sections",
        1600,
        1792,
        "The rest of Skarvo's home page: three steps with big orange italic numbers, sizes and example prices for today and tomorrow, a navy business band with a stock photo, and the footer.",
      ),
      pic(
        "skarvo",
        "desktop-business",
        1600,
        1883,
        "Skarvo's For business page: four feature cards (regular pickups, upload a list, returns labels, monthly invoice), the business account on a laptop, and a per-parcel price table marked as examples.",
      ),
    ],
    images: [
      pic(
        "skarvo",
        "logo-board",
        1600,
        1200,
        "The Skarvo logo board: SKARVO in navy italic capitals with an orange parcel O, the parcel on a navy square, the logo on navy, the wide version with three slashes, palette and type.",
        "The logo, its alternates, the wide version, palette and type.",
      ),
      pic(
        "skarvo",
        "van",
        1600,
        1200,
        "Flat livery artwork for a generic white van from the side, back and front: a navy lower band with the white logo, three orange slashes behind the cab door, and the parcel on both rear doors.",
        "Van livery, side, back and front. Flat artwork on a drawn, generic van.",
      ),
      pic(
        "skarvo",
        "mockup-van",
        1600,
        1200,
        "An illustration of the Skarvo van in its livery parked at a plain grey kerb.",
        "The van at the kerb. An illustration, drawn in code.",
      ),
      pic(
        "skarvo",
        "mockup-phone",
        1600,
        1200,
        "A blurred stock photo of a courier at an open van, with a phone showing Skarvo's Track screen and a frosted card reading \"Follow the van on the map.\" added.",
        "Tracking on a phone. Stock photo with our screen added.",
      ),
      pic(
        "skarvo",
        "mockup-label",
        1600,
        1200,
        "A stock photo of a parcel passed between two pairs of hands, with orange Skarvo tape and a white example shipping label with a drawn barcode added.",
        "Label and tape. Stock photo with our label added; the barcode scans to nothing.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    updated: "2026-11-26",
    ai: false,
  },
  // Penrayo Solar: drawn in HTML, CSS and SVG with SIL OFL fonts (Sora, Red Hat Text); logo, roof drawings, report and
  // laptop drawn in code; free Adobe Stock photos licensed under the Standard licence (Adobe backup LOG, 23 Nov 2026):
  // 562625176 (home page hero and share picture, both captioned as stock), 483730131 (photo band, no safety wording near it),
  // 171324126 (phone mockup background, blurred). 496152691 not used; 1747659131 and 614656764 dropped by marketing.
  // Palette changed from the brief: a lighter cell blue instead of a deep panel blue, so it stays apart from Skarvo's
  // night navy, and sun yellow only as the sun disk and a few small markers (marketing confirmed, 26 Nov). No AI.
  {
    slug: "penrayo",
    share: "/library/penrayo/share.jpg",
    brand: "Penrayo Solar",
    business: "Solar installer",
    industry: "energy",
    kind: "app",
    summary: "A website and customer app for a solar installer, with its logo, drawn roof plans, a daily energy chart and a survey report.",
    choices: [
      "White and sky first, with one clear cell blue for headings, buttons and charts; sun yellow appears only as the sun disk and a few small markers.",
      "The logo is a sun disk rising behind a tilted panel with two white cell lines, beside penrayo in a lowercase geometric sans.",
      "Units are explained in plain words, every figure is labelled as an example, and there are no savings, payback or environmental claims.",
    ],
    mobile: [
      phone("penrayo", "today", 'Penrayo\'s Today screen: a thin sun arc at 14:00 over "12.4 kWh made so far today", 2.1 kW right now, 326 kWh this month, an hourly chart and a line explaining kWh and kW. Example figures.'),
      phone("penrayo", "history", 'Penrayo\'s History screen: Week, Month and Year with Month picked, daily bars for March with the most in a day, 3 Mar, 21.8 kWh, marked in blue, and "Cloudy days make less. That\'s normal."'),
      phone("penrayo", "install", "Penrayo's Your install screen: a timeline with the roof survey, panel layout, install day and switch-on done and the app marked now with a sun dot, a drawn roof plan with 10 panels on the back roof, and a Message your installer button."),
      phone("penrayo", "survey", 'Penrayo\'s Book a roof survey form: "Tell us about your roof.", chips for roof type, which way it faces and shade, a street field, three example visit dates and a blue button.'),
    ],
    desktop: [
      page("penrayo", 'Penrayo\'s home page: a stock photo of an installer fixing panels on a flat roof, with a frosted card reading "Solar panels, planned around your roof." in blue and a yellow sun disk in the top corner.'),
      pic(
        "penrayo",
        "desktop-sections",
        1600,
        2247,
        "The rest of Penrayo's home page: four steps on sky blue, the app on a phone beside three short lines, a stock photo band of two installers lifting a panel with a frosted card, and the footer.",
      ),
      pic(
        "penrayo",
        "desktop-install",
        1600,
        1812,
        "Penrayo's How an install works page: four cards with drawn diagrams (the survey, the panel layout from above, install day, switch-on with the app) and three plain questions and answers.",
      ),
    ],
    images: [
      pic(
        "penrayo",
        "logo-board",
        1600,
        1200,
        "The Penrayo Solar logo board: a yellow sun behind a tilted blue panel beside penrayo in blue, the mark on a sky square, the logo in white on blue, app icon sizes, palette and type.",
        "The logo, its alternates, the app icon, palette and type.",
      ),
      pic(
        "penrayo",
        "mockup-phone",
        1600,
        1200,
        "A phone showing Penrayo's Today screen in front of a blurred stock photo of solar cells against a blue sky.",
        "The app over panels. Stock photo, blurred, with our screen added.",
      ),
      pic(
        "penrayo",
        "mockup-report",
        1600,
        1200,
        "An illustration of an A4 Penrayo roof survey report on a table, with the mark, a drawn roof plan with ten panels and a short list of roof type, direction, shade and panels, beside a pen.",
        "The survey report, marked as an example. An illustration, drawn in code.",
      ),
      pic(
        "penrayo",
        "mockup-laptop",
        1600,
        1200,
        "An illustration of a laptop on a kitchen table in morning light, showing Penrayo's home page.",
        "The website on a laptop. An illustration, drawn in code.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    updated: "2026-11-26",
    ai: false,
  },
  // Brands 17 and 18 (designed 25 Nov 2026). Kept together at the top of the list so they rebase cleanly.
  // Ostrak Build: drawn in HTML, CSS and SVG with SIL OFL fonts (Anybody, Public Sans); the extension is a three.js
  // model; free Adobe Stock photos licensed under the Standard licence (Adobe backup LOG, 23 Nov 2026): 446725602
  // (phone mockup, Extensions card), 268328877 (folder mockup), 404836328 (Renovations card), 359371422 (New builds
  // card). The photos only show the kind of work and carry no safety wording. 277383537 not used. No AI.
  {
    slug: "ostrak",
    share: "/library/ostrak/share.jpg",
    brand: "Ostrak Build",
    business: "Building contractor",
    industry: "construction",
    kind: "app",
    summary: "A client app and website for a building contractor, with its logo, 3D build stages, a site board and a quote folder.",
    choices: [
      "Concrete and white first, with charcoal for text and one deep plant amber for bars, blocks and buttons, never for text on white.",
      "The logo is OSTRAK in wide, heavy capitals over an amber lintel bar, with BUILD set small inside the bar.",
      "Every build is shown in stages and weeks, in plain building words, with example timelines and no promises about dates or prices.",
    ],
    mobile: [
      phone("ostrak", "build", 'Ostrak\'s Your build screen: a rear extension, 14 weeks (example), a stage bar at Roof, week 6 of 14, "Roof trusses arrive Tuesday." and a 3D illustration at week 6.'),
      phone("ostrak", "plan", "Ostrak's Plan screen for the week of Mon 18 Jan: five day rows from wall plates to no work at the weekend, a side-gate note and the site lead, Tomas."),
      phone("ostrak", "choices", 'Ostrak\'s Choices screen: "Two choices due Fri 22 Jan", window frames in charcoal or white, one large or two small roof lights (+$420), and an agreed $85 socket. Example prices.'),
      phone("ostrak", "request", 'Ostrak\'s Request a site visit form: "Tell us about your project.", five project chips, rough size, start date, street and drawings, and an amber button.'),
    ],
    desktop: [
      page("ostrak", 'Ostrak\'s home page: "Extensions and renovations, built week by week." in wide heavy type on concrete, beside a 3D illustration of a finished rear extension.'),
      pic(
        "ostrak",
        "desktop-sections",
        1600,
        1964,
        "The rest of Ostrak's home page: three cards with stock photos (extensions, renovations, new builds), four steps with big amber numbers, a charcoal band and the footer.",
      ),
      pic(
        "ostrak",
        "desktop-extensions",
        1600,
        2058,
        "Ostrak's Rear extensions page: three 3D illustrations (walls up, roof on, finished), what a typical build includes, and an amber 14-week example timeline.",
      ),
    ],
    images: [
      pic(
        "ostrak",
        "logo-board",
        1600,
        1200,
        "The Ostrak Build logo board: OSTRAK over an amber lintel bar with BUILD, the charcoal lintel mark with a wide O, the logo on charcoal, palette and type.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "ostrak",
        "render-stages",
        1600,
        1200,
        "Three 3D illustrations of the same rear extension from one camera: block walls up, the flat roof on, and finished with sliding doors and a table inside.",
        "Walls up, roof on, finished. 3D illustration of a fictional project.",
      ),
      pic(
        "ostrak",
        "render-corner",
        1600,
        1200,
        "A high corner 3D illustration of the finished single-storey rear extension, with its roof light and sliding doors, on a plain two-storey house.",
        "The finished extension from above. 3D illustration of a fictional project.",
      ),
      pic(
        "ostrak",
        "mockup-board",
        1600,
        1200,
        'An illustration of a charcoal Ostrak site board on a timber fence: the lintel mark, the logo, "Rear extension in progress." and hello@ostrak.example.',
        "The site board. An illustration, drawn in code.",
      ),
      pic(
        "ostrak",
        "mockup-phone",
        1600,
        1200,
        "A stock photo of a hard hat, plans and a tape measure on a desk, with a phone showing Ostrak's Your build screen added.",
        "The build on a phone. Stock photo with our screen added.",
      ),
      pic(
        "ostrak",
        "mockup-folder",
        1600,
        1200,
        "A stock photo of hard hats, gloves and a tape measure on a concrete floor, with a charcoal Ostrak quote folder and a printed example weekly plan added.",
        "Quote folder and weekly plan. Stock photo with our folder added.",
      ),
    ],
    tools: [...DRAWN, "three.js", "Adobe Stock photos"],
    made: "2026-11",
    ai: false,
  },
  // Arbekk Studio ("Studio", never "Architects": a protected title in many countries): drawn in HTML, CSS and SVG with
  // SIL OFL fonts (Schibsted Grotesk, JetBrains Mono); the white models are three.js; free Adobe Stock photos licensed
  // under the Standard licence (Adobe backup LOG, 23 Nov 2026): 637609417 (mood image on the home page, captioned as
  // stock) and 182347520 (phone mockup, turned black and white). Stock is never shown on a project. No AI.
  {
    slug: "arbekk",
    share: "/library/arbekk/share.jpg",
    brand: "Arbekk Studio",
    business: "Architecture studio",
    industry: "architecture",
    kind: "website",
    summary: "A website and project app for an architecture studio, with its logo, white 3D models, a drawing sheet and stationery.",
    choices: [
      "Black, white and grey, with square corners and square buttons; the only colour is a small red square, never a button or a band.",
      "The logo is arbekk in a tight lowercase grotesque, with a small red square above the last k, like a marker on a site plan.",
      "Projects are white card-style 3D models, numbered and named by type, with facts in small monospace labels and no claims about awards or energy.",
    ],
    mobile: [
      phone("arbekk", "projects", "Arbekk's Projects screen: filter chips with ALL marked by a red square, and five fictional projects with white model thumbnails, from 014 Courtyard house to 006 Village hall extension."),
      phone("arbekk", "project", "Arbekk's 014 Courtyard house screen: a white 3D model, a facts table (house, 186 m², sloping garden plot, five rooms around a courtyard, planning drawings) and a Turn the model button."),
      phone("arbekk", "viewer", "Arbekk's model viewer: the courtyard house cut at ground level, with a red dot at the entrance, and CUT AT and SUN controls set to GROUND and 17:00."),
      phone("arbekk", "start", 'Arbekk\'s Start a project form: "Tell us what you\'re planning.", five monospace chips, three fields with underlines and a square black Send button.'),
    ],
    desktop: [
      page("arbekk", 'Arbekk\'s home page: "Houses and small buildings, drawn from the site up." in very large black type, with a white 3D model of the courtyard house casting long shadows.'),
      pic(
        "arbekk",
        "desktop-sections",
        1600,
        2360,
        "The rest of Arbekk's home page: three square white model stills, four process steps under hairlines, a black and white stock mood image and a paper footer.",
      ),
      pic(
        "arbekk",
        "desktop-courtyard",
        1600,
        3112,
        "Arbekk's 014 Courtyard house page: a wide model still, the facts table, an aerial view, a section, a drawn ground floor plan and the model viewer panel.",
      ),
    ],
    images: [
      pic(
        "arbekk",
        "logo-board",
        1600,
        1200,
        "The Arbekk Studio logo board: arbekk in black with a small red square, the black tile with a white a, the logo on black, the mono ARBEKK STUDIO lockup, palette and type.",
        "The logo, its alternates, the mono lockup, palette and type.",
      ),
      pic(
        "arbekk",
        "render-hero",
        1600,
        1200,
        "A 3D illustration of the white massing model of 014 Courtyard house, stepping down a slope, with long low-sun shadows and white lollipop trees.",
        "014 Courtyard house in low sun. 3D illustration of a fictional project.",
      ),
      pic(
        "arbekk",
        "render-section",
        1600,
        1200,
        "A 3D illustration of the courtyard house model cut through the courtyard, with the cut walls and roofs in solid black.",
        "Section through the courtyard. 3D illustration of a fictional project.",
      ),
      pic(
        "arbekk",
        "render-sun",
        1600,
        1200,
        "Three 3D illustrations of the courtyard house model from one camera, with the sun at 09:00, 12:00 and 17:00.",
        "Sun study. 3D illustration of a fictional project; sun positions are illustrative.",
      ),
      pic(
        "arbekk",
        "mockup-sheet",
        1600,
        1200,
        "An illustration of an A2 drawing sheet pinned to a pale wall: the ground floor plan, a section, and a title block reading ARBEKK, 014 COURTYARD HOUSE, FICTIONAL PROJECT.",
        "The drawing sheet. An illustration, drawn in code.",
      ),
      pic(
        "arbekk",
        "mockup-phone",
        1600,
        1200,
        "A black and white stock photo of hands at a desk with a white card model and drawings, with a phone showing Arbekk's model viewer added.",
        "The model viewer on a phone. Stock photo with our screen added.",
      ),
      pic(
        "arbekk",
        "mockup-stationery",
        1600,
        1200,
        "An illustration of Arbekk's stationery: a letterhead with the mono lockup, a business card front and back, and a compliments slip.",
        "Letterhead, business card and compliments slip. An illustration, drawn in code.",
      ),
    ],
    tools: [...DRAWN, "three.js", "Adobe Stock photos"],
    made: "2026-11",
    ai: false,
  },
  // Designed 24 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Bricolage Grotesque, Figtree), and free Adobe Stock
  // photos licensed under the Standard licence: 434630477, 863445216, 231737628, 454201040 (its phone screen showed
  // a real place name: blurred on the home page, covered by our screen in the mockup). The Old harbour walk picture
  // is drawn. The photos only show the kind of trip; no real places are named. No AI.
  {
    slug: "tavendi",
    share: "/library/tavendi/share.jpg",
    brand: "Tavendi Tours",
    business: "Tour operator",
    industry: "hospitality",
    kind: "website",
    summary: "A website and booking app for a small tour operator, with its logo, a luggage tag and a trip confirmation card.",
    choices: [
      "Big sunset photos lead, on warm sand, with deep dusk teal for headings and the footer, and one sunset apricot for buttons and the sun.",
      "The logo is tavendi in a bold lowercase grotesque, with the dot of the i replaced by a half-sun sitting on a thin horizon line.",
      "Every tour says what you'll do, how long it takes and what to bring. Dates are requests, confirmed by email, with no promises about wildlife.",
    ],
    mobile: [
      phone("tavendi", "tours", 'Tavendi\'s Tours screen: "Stay out for the sunset." over a photo of an empty road at sunset, and three tours from $30 to $420. Example prices.'),
      phone("tavendi", "tour", "Tavendi's Sunset plains drive screen: 4 hours, up to 8 people, a timed plan from 15:30 to 19:30, what to bring, from $65 a person. Example prices."),
      phone("tavendi", "request", "Tavendi's Request a date screen: a January calendar with three example dates and Sat 23 Jan chosen, 2 adults, and a Send request button."),
      phone("tavendi", "trips", "Tavendi's Your trips screen: one trip waiting for confirmation, one confirmed for 09:00 at Ombrey Quay, and the fictional office's hours."),
    ],
    desktop: [
      page("tavendi", 'Tavendi\'s home page: "Stay out for the sunset." in huge sand letters over a photo of a long road at sunset, with a frosted card and two buttons.'),
      pic(
        "tavendi",
        "desktop-sections",
        1600,
        2654,
        "The rest of Tavendi's home page: three tour cards with photos and example prices, How it works in three steps, a photo band and a dusk teal footer.",
      ),
      pic(
        "tavendi",
        "desktop-coast",
        1600,
        1933,
        "Tavendi's Coast and hills page: a sunset photo header, from $420 a person, three day cards, what's included and a drawn route map with invented names. Example prices.",
      ),
    ],
    images: [
      pic(
        "tavendi",
        "logo-board",
        1600,
        1200,
        "The Tavendi logo board: tavendi in dusk teal with a sunset half-sun for the dot of the i, the app icon, the logo in sand over a photo, palette and type.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "tavendi",
        "mockup-phone",
        1600,
        1200,
        "A stock photo of a walker holding a phone above a hillside, with Tavendi's Sunset plains drive screen placed on the phone.",
        "The tour on a phone. Stock photo with our screen added.",
      ),
      pic(
        "tavendi",
        "mockup-laptop",
        1600,
        1200,
        "An illustration of a laptop showing Tavendi's home page on a sand table, with a drawn map and a cup of coffee.",
        "The home page on a laptop. An illustration, drawn in code.",
      ),
      pic(
        "tavendi",
        "mockup-tag",
        1600,
        1200,
        "An illustration of a dusk teal Tavendi luggage tag with the half-sun icon, beside a printed trip confirmation for the Old harbour walk.",
        "Luggage tag and trip confirmation. An illustration, drawn in code.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    ai: false,
  },
  // Designed 24 Nov 2026 in HTML, CSS and SVG, with an SIL OFL font (Plus Jakarta Sans), and free Adobe Stock photos
  // licensed under the Standard licence: 444488016, 89255843, 456006072, 420286868, 480974676 (cropped clear of its
  // price sign). The photos only show the kind of food. The bag artwork, table scene and sticker are drawn; the
  // door mockup is Stock 420286868 with its plain paper bag recoloured basil and our logo added. No AI.
  {
    slug: "lettavo",
    share: "/library/lettavo/share.jpg",
    brand: "Lettavo",
    business: "Grocery delivery",
    industry: "food-drink",
    kind: "app",
    summary: "A shopping app and website for a grocery delivery service, with its logo, paper bags and a bag seal sticker.",
    choices: [
      "White first, with basil green for the header, logo and bags, and tomato red for price tags and big shapes; red buttons use a deeper tomato so white text stays readable.",
      "The logo is lettavo in a bold lowercase sans, with the final o drawn as a tomato with a small leaf crown.",
      "Big food photos, and every item shows its weight and price. Delivery slots are picked by the customer and labelled as examples, with no speed promises.",
    ],
    mobile: [
      phone("lettavo", "shop", "Lettavo's Shop screen: a search field, a Fruit and veg bag at $18, five aisles and Your usual list with tomatoes, lettuce and a baguette. Example prices."),
      phone("lettavo", "item", "Lettavo's Tomatoes, 500 g screen: a photo of tomatoes in a paper bag, a $2.40 price tag, a quantity of 2 and an Add 2 to basket, $4.80 button. Example prices."),
      phone("lettavo", "slot", 'Lettavo\'s "When should we come?" screen: a street field, Thursday chosen and four delivery slots, one full and 17:00 to 19:00 picked. Example slots.'),
      phone("lettavo", "placed", 'Lettavo\'s confirmation: "All set for Thursday.", 14 items for $46.20 with delivery, and a timeline from Order placed to Delivered. Example order.'),
    ],
    desktop: [
      page("lettavo", 'Lettavo\'s home page: "Groceries, delivered when it suits you." on a white frosted card over a top-view photo of vegetables in paper bags.'),
      pic(
        "lettavo",
        "desktop-sections",
        1600,
        2454,
        "The rest of Lettavo's home page: six aisle tiles, How it works in three steps on lettuce green, a paper bag at a front door, and a basil footer.",
      ),
      pic(
        "lettavo",
        "desktop-aisle",
        1600,
        1800,
        "Lettavo's Fruit and veg page: filter chips, twelve items with photos, weights and prices, and a blush basket panel with a Checkout button. Example prices.",
      ),
    ],
    images: [
      pic(
        "lettavo",
        "logo-board",
        1600,
        1200,
        "The Lettavo logo board: lettavo in basil with a tomato for the final o, the tomato app icon, the logo in white on basil, palette and type.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "lettavo",
        "bags",
        1600,
        1200,
        "Lettavo's packaging laid flat: a basil grocery bag with the white logo and a tomato circle on one corner, a kraft produce bag with a label, and a round seal sticker.",
        "Grocery bag, produce bag and seal sticker. Flat artwork.",
      ),
      pic(
        "lettavo",
        "mockup-door",
        1600,
        1200,
        "A stock photo of a full paper grocery bag at a green front door, coloured basil with the white Lettavo logo added.",
        "A bag at the door. Stock photo with our logo added.",
      ),
      pic(
        "lettavo",
        "mockup-phone",
        1600,
        1200,
        "A phone showing Lettavo's Shop screen, in front of a blurred photo of vegetables in paper bags.",
        "The Shop screen on a phone. Illustration over a stock photo.",
      ),
      pic(
        "lettavo",
        "mockup-table",
        1600,
        1200,
        "An illustration from above of a Lettavo grocery bag, two produce bags and the seal sticker on a white table, with photos of tomatoes, an apple and cucumbers.",
        "Bags and produce, from above. An illustration with stock photos.",
      ),
    ],
    tools: [...DRAWN, "Adobe Stock photos"],
    made: "2026-11",
    ai: false,
  },
  // Designed 23 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Libre Caslon Display, Libre Caslon Text, Karla);
  // stationery, folder and door drawn as flat shapes; no photos, stock or AI.
  {
    slug: "merrowen",
    share: "/library/merrowen/share.jpg",
    brand: "Merrowen Law",
    business: "Law firm",
    industry: "legal",
    kind: "website",
    summary: "A website and client app for a small law firm, with its logo, letterhead, business cards, envelope and a document folder.",
    choices: [
      "Oxblood on white and stone, with near-square corners like paper: the colour marks the logo, rules, buttons and footer, never the page background.",
      "The logo is MERROWEN in widely spaced Caslon capitals, under a capital M on two stacked sheets of paper, with LAW below a thin rule.",
      "Plain words and fees stated up front, with every service page marked as general information, not legal advice.",
    ],
    mobile: [
      phone("merrowen", "home", 'Merrowen\'s app home: "How can we help?", four ruled rows from making a will to a lease, and a Book a first meeting button.'),
      phone("merrowen", "will", 'Merrowen\'s "Make or update a will" screen: what we do, what you\'ll need, two to three weeks, and fixed fees of $350 and $550. Example prices.'),
      phone("merrowen", "book", "Merrowen's Book a first meeting screen: four numbered steps, a ruled list of times with 15:00 on Wednesday 13 January chosen."),
      phone("merrowen", "booked", 'Merrowen\'s confirmation, set as a short letter: "See you on Wednesday", a first meeting with Elena at 15:00, and four ruled links.'),
    ],
    desktop: [
      page("merrowen", 'Merrowen\'s home page: "Legal help, explained in plain words." in large Caslon, with a drawn letterhead, envelope, seal and pen.'),
      pic(
        "merrowen",
        "desktop-sections",
        1600,
        1497,
        "The rest of Merrowen's home page: three stone cards with fixed fees from $300 (example prices), How it works in three steps, and an oxblood footer.",
      ),
      pic(
        "merrowen",
        "desktop-fees",
        1600,
        1403,
        "Merrowen's Fees page: a ruled table of fixed fees for wills, property and business work, and a $120 first meeting. Example prices.",
      ),
    ],
    images: [
      pic(
        "merrowen",
        "logo-board",
        1600,
        1200,
        "The Merrowen Law logo board: the stacked-sheet M over MERROWEN and LAW in oxblood, the mark alone, the logo on oxblood, palette and type.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "merrowen",
        "stationery",
        1600,
        1200,
        "Merrowen's stationery laid flat: an A4 letterhead with a sample letter, a business card front and back, a compliments slip and a window envelope with its seal.",
        "Letterhead, business card, compliments slip and envelope. Flat artwork.",
      ),
      pic(
        "merrowen",
        "mockup-stationery",
        1600,
        1200,
        "An illustration of Merrowen's letterhead, business cards, compliments slip, sealed envelope and a pen on a stone surface.",
        "The stationery set. An illustration, drawn in code.",
      ),
      pic(
        "merrowen",
        "mockup-folder",
        1600,
        1200,
        'An illustration of an oxblood Merrowen folder labelled "Your will: draft for checking", beside a phone showing the will screen.',
        "Folder and phone. An illustration, drawn in code.",
      ),
      pic(
        "merrowen",
        "mockup-door",
        1600,
        1200,
        "An illustration of an oxblood Merrowen door plate with the white wordmark, beside a stone-grey door.",
        "The door plate. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 23 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Hanken Grotesk, DM Mono); the bottles are drawn
  // in SVG and modelled in three.js for the 3D stills; no photos, stock or AI.
  {
    slug: "saunelle",
    share: "/library/saunelle/share.jpg",
    brand: "Saunelle",
    business: "Skincare brand",
    industry: "beauty",
    kind: "website",
    summary: "An online shop and app for a skincare brand with four products, with its logo, bottle labels and 3D renders of the bottles.",
    choices: [
      "White first, with blush only behind the products and clay for caps, lids and the big step numbers.",
      "The logo is saunelle in a light, lowercase sans, with one clay half-circle over the u, like the top of a jar lid.",
      "Each product is a big, light step number and a plain name, with volumes and prices in a small monospace; the words say how to use it, never what it will do.",
    ],
    mobile: [
      phone("saunelle", "shop", 'Saunelle\'s shop screen: "Four steps." and four blush tiles, 01 Cleanser $24, 02 Serum $34, 03 Cream $30, 04 Face oil $28. Example prices.'),
      phone("saunelle", "serum", "Saunelle's 02 Serum screen: a drawn dropper bottle on a blush podium, 30 ml, use 2 to 3 drops after 01 Cleanser, and $34. Example price."),
      phone("saunelle", "routine", 'Saunelle\'s routine screen: "Morning and evening", with steps 01, 02 and 03 in the morning and 01, 02 and 04 in the evening.'),
      phone("saunelle", "order", 'Saunelle\'s order screen: "Thank you, Ana.", order SN-1042 for the routine of four at $116, sent in a recyclable box. Example order.'),
    ],
    desktop: [
      page("saunelle", 'Saunelle\'s home page: "A short routine for every day." in light type, beside a 3D render of the four bottles on a blush podium.'),
      pic(
        "saunelle",
        "desktop-sections",
        1600,
        1933,
        "The rest of Saunelle's home page: four blush cards with big clay step numbers and example prices, three plain product facts, and a deep clay footer.",
      ),
      pic(
        "saunelle",
        "desktop-serum",
        1600,
        1883,
        "Saunelle's 02 Serum page: a 3D render of the bottle, 30 ml at $34, how to use it and a fictional ingredient list. Example prices.",
      ),
    ],
    images: [
      pic(
        "saunelle",
        "logo-board",
        1600,
        1200,
        "The Saunelle logo board: saunelle in umber with a clay half-circle over the u, the round seal, the logo on deep clay, palette and type.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "saunelle",
        "render-hero",
        1600,
        1200,
        "A 3D render of Saunelle's four bottles, a blush pump bottle, a dropper, a jar with a clay lid and a small bottle, on a blush podium with a clay edge.",
        "The four steps. 3D render, fictional product.",
      ),
      pic(
        "saunelle",
        "render-serum",
        1600,
        1200,
        "A 3D render close up of the 02 Serum dropper bottle with its clay cap, and the 03 Cream jar behind it, on a blush podium.",
        "02 Serum, close up. 3D render, fictional product.",
      ),
      pic(
        "saunelle",
        "render-box",
        1600,
        1200,
        "A 3D render from above of Saunelle's open gift box: deep clay inside, the four bottles in a blush tray, the lid beside it and the round seal sticker.",
        "The open box. 3D render, fictional product.",
      ),
      pic(
        "saunelle",
        "render-stone",
        1600,
        1200,
        "A 3D render of Saunelle's four bottles in a row on a pale ledge, lit from the side.",
        "Bottles on a ledge. 3D render, fictional product.",
      ),
      pic(
        "saunelle",
        "labels",
        1600,
        1200,
        "Saunelle's four front labels laid flat, 01 Cleanser, 02 Serum, 03 Cream and 04 Face oil, with drawings of the four bottles below.",
        "Label artwork for the four bottles. Flat artwork.",
      ),
      pic(
        "saunelle",
        "mockup-phone",
        1600,
        1200,
        'An illustration of a phone showing Saunelle\'s "Morning and evening" routine screen, in front of a blurred 3D render of the bottles.',
        "The routine on a phone. An illustration, drawn in code.",
      ),
    ],
    tools: [...DRAWN, "three.js"],
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 22 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Big Shoulders Display, Barlow, Barlow Semi
  // Condensed); barbell, plates, floor plan and kit drawn as flat shapes; no photos, stock or AI.
  {
    slug: "grivvo",
    share: "/library/grivvo/share.jpg",
    brand: "Grivvo",
    business: "Gym",
    industry: "fitness",
    kind: "website",
    summary: "A website and members' app for a strength and conditioning gym, with its logo, a wall mark, a membership card and a key tag.",
    choices: [
      "Carbon black with one electric lime, used as a fill or on black, never as text on a light background.",
      "The logo is GRIVVO in tall, condensed capitals, with the two Vs side by side, chalk then lime, like lane arrows on turf.",
      "Thick lane stripes, plain facts about times and spaces, and no weight-loss or before-and-after claims.",
    ],
    mobile: [
      phone("grivvo", "today", "Grivvo's Today screen: open 05:30 to 22:00, a How busy bar and three classes, one full with a waitlist."),
      phone("grivvo", "class", 'Grivvo\'s class screen: "Strength, 50 min" on Thu 7 Jan at 18:15, coach Dee, 2 spaces left and a Book button.'),
      phone("grivvo", "plan", "Grivvo's My plan screen: this week's three sessions as lane stripes, and the next lift, back squat 3 sets of 5."),
      phone("grivvo", "join", "Two memberships and a ten-visit pass ($29, $45 and $90, example prices), and the gym's fictional address with a floor plan."),
    ],
    desktop: [
      page("grivvo", 'Grivvo\'s home page: "Stronger by Thursday." in huge capitals, a drawn barbell, four classes on today and a lime band.'),
      pic(
        "grivvo",
        "desktop-timetable",
        1600,
        1346,
        "Grivvo's timetable: Tuesday's five classes and open gym, with time, length, coach and spaces, and a free first session card.",
      ),
    ],
    images: [
      pic(
        "grivvo",
        "logo-board",
        1600,
        1200,
        "The Grivvo logo board: GRIVVO with its second V in lime on black, the two-V app icon, the logo on lime, palette and type.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "grivvo",
        "mockup-plate",
        1600,
        1200,
        "An illustration of a phone showing Grivvo's Today screen, lying on a black weight plate on a gym floor.",
        "Phone on a plate. An illustration, drawn in code.",
      ),
      pic(
        "grivvo",
        "mockup-wall",
        1600,
        1200,
        "An illustration of Grivvo's double V painted large in chalk and lime on a concrete wall, above three barbell racks.",
        "The mark on the wall. An illustration, drawn in code.",
      ),
      pic(
        "grivvo",
        "mockup-card",
        1600,
        1200,
        "An illustration of a black Grivvo membership card and a lime key tag with the double V, lying on a gym bench.",
        "Membership card and key tag. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 22 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Source Serif 4, Source Sans 3); ledger card,
  // letter and desk drawn as flat shapes; no photos, stock or AI.
  {
    slug: "halvery",
    share: "/library/halvery/share.jpg",
    brand: "Halvery Accounting",
    business: "Accounting firm",
    industry: "finance",
    kind: "website",
    summary: "A website and client app for a small accounting firm, with its logo, letterhead and envelope.",
    choices: [
      "Navy on warm paper and nothing else: emphasis comes from weight and size, and what's owed is said in words, not colour.",
      "The logo is Halvery in a calm serif beside a small ledger square, a 3 x 3 grid with one heavier total line.",
      "Fine ledger rules and tabular figures, so every amount and date lines up.",
    ],
    mobile: [
      phone("halvery", "books", "Halvery's client app home: October books done, 4 receipts to send and three dates coming up. Example client."),
      phone("halvery", "receipts", "Halvery's Send receipts screen: a Take a photo button and three sent receipts, one with a question to follow."),
      phone("halvery", "call", "Halvery's Book a call screen: what you need, what your business does, and a free call on Tue 5 Jan at 09:30."),
      phone("halvery", "booked", 'Halvery\'s confirmation: "See you Tuesday", a free call with Jonah, and the fictional office on a drawn map.'),
    ],
    desktop: [
      page("halvery", 'Halvery\'s home page: "Books done every month. No shoebox in April." with a drawn ledger card and four services.'),
      pic(
        "halvery",
        "desktop-fees",
        1600,
        1594,
        "Halvery's Fees page: three plans from $90, $220 and $320 a month (example prices), with what each includes in words.",
      ),
    ],
    images: [
      pic(
        "halvery",
        "logo-board",
        1600,
        1200,
        "The Halvery logo board: ledger square and serif wordmark in navy, the square alone, the logo on navy, palette and type.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "halvery",
        "mockup-desk",
        1600,
        1200,
        "An illustration of a phone with Halvery's client app beside a navy folder, ruled paper and a pencil.",
        "Phone, folder and paper. An illustration, drawn in code.",
      ),
      pic(
        "halvery",
        "mockup-letter",
        1600,
        1200,
        'An illustration of a Halvery letter, "Your year-end accounts are ready", and a window envelope. Fictional client.',
        "Letterhead and envelope. An illustration, drawn in code.",
      ),
      pic(
        "halvery",
        "mockup-laptop",
        1600,
        1200,
        "An illustration of a laptop showing Halvery's Fees page on a desk, with a cup and a navy notebook.",
        "The Fees page on a laptop. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 21 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Syne, Archivo); garments drawn as flat shapes; no
  // photos, stock or AI.
  {
    slug: "jaskel",
    share: "/library/jaskel/share.jpg",
    brand: "Jaskel",
    business: "Fashion boutique",
    industry: "fashion",
    kind: "website",
    summary: "A website and shopping app for a fashion boutique with its own small label, with its logo, bags and swing tags.",
    choices: [
      "Black and white with hard, square edges, and one saffron mark per view: the drop number, a tag, the inside of the bag.",
      "The logo is JASKEL in a wide geometric face, with a cut through the K like a tag's string slot and a saffron square as the full stop.",
      "Short lines that state facts (\"40 made\"), and try-on bookings next to every piece, with no countdowns.",
    ],
    mobile: [
      appScreen(
        "jaskel",
        "new",
        "Jaskel's New in screen on a phone: a black top half with DROP 04 in saffron, Out now. 6 pieces., and a grid of four drawn pieces on pale grey: a wool overcoat at $320, a boxy cotton shirt at $85, a pleated trouser at $140 and a heavy tee three pack at $70, with a tab bar for New, Shop, Try-on and Bag. Example prices.",
      ),
      appScreen(
        "jaskel",
        "product",
        "Jaskel's Wool overcoat screen: a drawn black coat on pale grey with a saffron DROP 04 label, wool and recycled wool, made in a small run of 40, dry clean, colours Black and Stone, sizes XS to XL with L struck through (Sold out in L), $320, and Add to bag and Try it on in the shop buttons. Example prices. Fictional brand.",
      ),
      appScreen(
        "jaskel",
        "tryon",
        "Jaskel's Try it on first screen: the wool overcoat in M and L, days Tue 15 to Sat 19 Dec with Thu 17 chosen, times 11:00, 13:30 (chosen), 14:30 (Taken) and 16:00, a box asking Anything we should know?, a Book try-on button and the line We'll have your sizes ready. 30 minutes, no need to buy. Sample times.",
      ),
      appScreen(
        "jaskel",
        "booked",
        "Jaskel's confirmation screen: \"See you Thursday\", a black card for a try-on on Thu 17 Dec at 13:30 of the wool overcoat in M and L, Add to calendar and Change buttons, and The shop with a drawn map of fictional streets, 14 Corvell Arcade and the opening hours. Fictional brand. Example booking.",
      ),
    ],
    desktop: [
      page(
        "jaskel",
        "Jaskel's home page on a desktop: a black left half with DROP 04 in saffron and \"Drop 04: the wool coat.\" in large white letters, 40 made. Try it on in the shop or order online., Shop drop 04 and Book a try-on buttons, a drawn black coat on pale grey on the right, and the start of In this drop with six drawn pieces and their prices. Example prices.",
      ),
      pic(
        "jaskel",
        "desktop-drop",
        1600,
        1437,
        "Jaskel's Drop 04 page on a desktop: DROP 04 in very large black letters with a saffron square, filters for All, Outerwear, Shirts, Trousers and Basics, a grid of six drawn pieces from a wool overcoat at $320 to a wool scarf at $45, each with colour squares and Try on in the shop, and a black side panel: How drops work. Example prices. Fictional brand.",
      ),
    ],
    images: [
      pic(
        "jaskel",
        "logo-board",
        1600,
        1200,
        "The Jaskel logo board: JASKEL in wide black capitals with a cut through the K and a saffron square full stop; a white J with the saffron square in a black square; the wordmark in white on black; the app icon at three sizes; the six colours and the two typefaces.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "jaskel",
        "bags-tags",
        1600,
        1200,
        "An illustration of Jaskel's packaging: a black paper shopping bag, open to show saffron inside, with the white wordmark and the J square on its side; a saffron swing tag with the wordmark and a large 04, and its white back with the piece, colour, size, $320 and Made in a run of 40; white tissue with small saffron squares and a round black J sticker; and the bag's front face, flat.",
        "Bag, swing tag, tissue and sticker. An illustration, drawn in code.",
      ),
      pic(
        "jaskel",
        "mockup-bag",
        1600,
        1200,
        "An illustration of an open black Jaskel bag, saffron inside, standing on a pale concrete step in hard light with a long shadow, beside the line Fewer clothes. Better ones.",
        "The bag on a step. An illustration, drawn in code.",
      ),
      pic(
        "jaskel",
        "mockup-tag",
        1600,
        1200,
        "An illustration of a saffron Jaskel swing tag with a large 04, hanging by a black string from the button on the cuff of a black wool sleeve, beside the line Made once. 40 of them.",
        "The swing tag on a coat sleeve. An illustration, drawn in code.",
      ),
      pic(
        "jaskel",
        "mockup-phone",
        1600,
        1200,
        "An illustration of a hand in a black sleeve holding a phone with Jaskel's Wool overcoat screen, in front of a clothes rail with three coats out of focus, and the line See it on the rail. Or on your phone. Example prices.",
        "Phone and rail. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 21 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Marcellus, Pinyon Script, Mulish); no photos, stock
  // or AI.
  {
    slug: "nellowyn",
    share: "/library/nellowyn/share.jpg",
    brand: "Nellowyn Events",
    business: "Event planner",
    industry: "events",
    kind: "website",
    summary: "A website and planning app for a two-person event planner, with its logo, an invitation suite and a table card.",
    choices: [
      "Powder blue and apricot cream on porcelain, with mulberry for every word and button: soft, and still easy to read.",
      "The logo is NELLOWYN in calm classical capitals, with one thin ribbon line that loops under the W and ends in a knot, and events in script.",
      "Script on one or two words a view only. Everything people need to read quickly is in a plain sans serif.",
    ],
    mobile: [
      appScreen(
        "nellowyn",
        "home",
        "Nellowyn's home screen on a phone: \"Plan it together.\" with together in script, the line Weddings and celebrations for 20 to 150 guests, three soft cards for Full planning, Part planning and On the day, a Tell us about your day button and a tab bar for Home, Plan, Ideas and Contact.",
      ),
      appScreen(
        "nellowyn",
        "plan",
        "Nellowyn's plan screen for an example couple: Sam and Ruth, 12 June, 28 weeks to go, and a powder-blue timeline: Venue booked: Wrensby Barn (ticked), Caterer tasting, Sat 9 Jan (next), Send invitations by 13 Mar, Final guest numbers by 15 May, then a card: Next from us: three florist quotes by Friday. Example plan. Fictional couple and venue.",
      ),
      appScreen(
        "nellowyn",
        "enquire",
        "Nellowyn's Tell us about your day screen: event chips with Wedding chosen, a date or season box, a guest slider set at 80 between 20 and 150, help chips with Venue and Flowers chosen, an Anything else? box, a Send to Nellowyn button and the line We reply within two working days. Example enquiry.",
      ),
      appScreen(
        "nellowyn",
        "thanks",
        "Nellowyn's confirmation screen: \"Thank you, Sam.\", an apricot card: We'll reply by Tue 15 Dec, a card offering a free 20-minute call on Mon 14 Dec at 10:00, 12:30 or 17:00 with a Book a call button, and The studio at 6 Pellory Mews with a drawn map, visits by appointment. Fictional studio. Example enquiry.",
      ),
    ],
    desktop: [
      page(
        "nellowyn",
        "Nellowyn's home page on a desktop: \"Plan it together, then let us take it from here.\" with together in script, Tell us about your day and How we plan buttons, and an apricot panel with an illustration of a long dressed table with a powder-blue runner, apricot napkins and thin mulberry candles, above the start of three planning cards.",
      ),
      pic(
        "nellowyn",
        "desktop-prices",
        1600,
        1121,
        "Nellowyn's Planning and prices page on a desktop: three rounded cards for On the day from $900, Part planning from $2,200 and Full planning from $4,500, each with what's included, an apricot card: Not sure which one? Book a free 20-minute call, and the note that venue, food and suppliers are paid separately. Example prices. Fictional studio.",
      ),
    ],
    images: [
      pic(
        "nellowyn",
        "logo-board",
        1600,
        1200,
        "The Nellowyn Events logo board: NELLOWYN in mulberry classical capitals with a thin ribbon line looping under the W and ending in a knot, and events in script beneath; an N monogram in a ribbon loop on apricot; the wordmark in porcelain on mulberry; the app icon at three sizes; the five colours and the three typefaces.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "nellowyn",
        "mockup-invite",
        1600,
        1200,
        "An illustration of an invitation suite on linen: an apricot invitation with Sam and Ruth in script, Saturday 12 June at Wrensby Barn, a powder-blue reply card, an envelope sealed with the N monogram, and a length of mulberry ribbon. Fictional couple and venue.",
        "Invitation, reply card and seal. An illustration, drawn in code.",
      ),
      pic(
        "nellowyn",
        "mockup-folder",
        1600,
        1200,
        "An illustration of a phone showing Nellowyn's plan screen for Sam and Ruth, lying on a mulberry planning folder with the porcelain wordmark, beside the line Your whole plan, together. Example plan.",
        "Phone on the planning folder. An illustration, drawn in code.",
      ),
      pic(
        "nellowyn",
        "mockup-table",
        1600,
        1200,
        "An illustration of a folded porcelain table card reading Table four, with the ribbon line and Sam and Ruth, 12 June, on a powder-blue runner beside a plate with an apricot napkin and three thin mulberry candles.",
        "The table card. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 20 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Bagel Fat One, Outfit); no photos, stock or AI.
  {
    slug: "frumbo",
    share: "/library/frumbo/share.jpg",
    brand: "Frumbo",
    business: "Neighbourhood bakery",
    industry: "food-drink",
    kind: "website",
    summary: "A website and ordering app for a neighbourhood bakery, with its logo, boxes and bags, and a shop front.",
    choices: [
      "Pastel colour blocks, round chunky letters and flat shapes with thick outlines: cheerful, and always clear.",
      "The logo's last letter is a bun seen from above, with a jam-coloured sprinkle over the u. The bun alone seals every box.",
      "One dark ink for all text; jam pink-red only for buttons and prices, never a background.",
    ],
    mobile: [
      appScreen(
        "frumbo",
        "today",
        "Frumbo's Fresh today screen on a phone: out of the oven at 7:00, 11:00 and 15:00 (sample times), four round cards for a cinnamon swirl bun at $3.50 (Still warm), a strawberry cream bun at $4, a brown butter cookie at $2.50 and a lemon slice at $3, a Build a box button and a tab bar with Today, Cakes, Box and Visit. Example prices.",
      ),
      appScreen(
        "frumbo",
        "box",
        "Frumbo's Box of six screen: a drawn box seen from above with six bakes in it, the list of picks with minus and plus buttons (two cinnamon swirl buns, one strawberry cream bun, two cookies, one lemon slice) and an Add box, $19 button. Example prices. Fictional bakery.",
      ),
      appScreen(
        "frumbo",
        "cake",
        "Frumbo's Order a cake screen: size chips for 6, 12 (chosen) and 20 slices, three flavours with Chocolate fudge chosen, a message box reading Happy birthday, Sam (up to 30 letters), pick-up on Sat 19 Dec, the line Cakes need 3 days' notice and a Send cake order button.",
      ),
      appScreen(
        "frumbo",
        "received",
        "Frumbo's confirmation screen: \"We've got your order\", a chocolate fudge cake for 12 with Happy birthday, Sam, to pick up on Sat 19 Dec after 10:00, Add to calendar and Change order buttons, and Visit us with a drawn map of fictional streets, 3 Quillow Lane and the opening hours. Fictional bakery. Example order.",
      ),
    ],
    desktop: [
      page(
        "frumbo",
        "Frumbo's home page on a desktop: \"Soft buns, big cakes, still warm.\" in large round letters beside a drawn stack of three boxes in strawberry, butter and striped blueberry, with buns peeking out of the top one, and Order a cake and See today's bakes buttons.",
      ),
      pic(
        "frumbo",
        "desktop-cakes",
        1600,
        1236,
        "Frumbo's Celebration cakes page on a desktop: made to order with 3 days' notice, six drawn cakes from vanilla and strawberry at $28 to a number cake from $40, a sizes card with 6, 12 and 20 slices, and a butter-yellow card: Need it sooner? Get in touch. Example prices. Fictional bakery.",
      ),
    ],
    images: [
      pic(
        "frumbo",
        "logo-board",
        1600,
        1200,
        "The Frumbo logo board: \"frumbo\" in round dark letters with the o drawn as a pink bun with an icing swirl and a sprinkle over the u; the bun alone on a butter-yellow rounded square; the wordmark in dark ink on strawberry pink; the app icon at three sizes; the seven colours and the two typefaces.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "frumbo",
        "packaging",
        1600,
        1200,
        "An illustration of Frumbo's packaging on a counter: a box of six with a strawberry lid printed with the dark wordmark, a window showing six buns and striped sides, sealed with a round bun sticker; a tall butter-yellow cake box with a blue handle, the frumbo wordmark on the front, the bun mark on the side and a Flavour, Size, For label; and a small paper bun bag reading Still warm? Eat it now.",
        "Box of six, cake box and bun bag. An illustration, drawn in code.",
      ),
      pic(
        "frumbo",
        "mockup-boxes",
        1600,
        1200,
        "An illustration of three Frumbo boxes stacked on a pale counter, with buns peeking out of the top one, beside an open box of six full of buns, and the line Baked this morning. Gone by tonight.",
        "Stacked boxes. An illustration, drawn in code.",
      ),
      pic(
        "frumbo",
        "mockup-phone",
        1600,
        1200,
        "An illustration of a hand holding a phone with Frumbo's Box of six screen, beside a box of six seen from above, and the line Pick six. We'll box them. Example prices.",
        "Phone and box. An illustration, drawn in code.",
      ),
      pic(
        "frumbo",
        "mockup-shop",
        1600,
        1200,
        "An illustration of the Frumbo shop front: a strawberry and white striped awning with the dark wordmark, a window of buns, cakes and boxes, a blue door at 3 Quillow Lane, and a dark A-board reading Out of the oven at 11:00.",
        "The shop front. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 20 Nov 2026 in HTML, CSS, SVG and three.js, with SIL OFL fonts (Cormorant Garamond, Jost); no photos,
  // stock or AI.
  {
    slug: "ilvane",
    share: "/library/ilvane/share.jpg",
    brand: "Ilvane",
    business: "Boutique hotel",
    industry: "hospitality",
    kind: "website",
    summary: "A website and booking app for an 18-room hotel on a quay, with its logo, a key card, a door hanger and a 3D room.",
    choices: [
      "Linen and sand with blue-black ink, and a lot of white space: quiet, with facts instead of adjectives.",
      "The logo is ILVANE in light, widely spaced capitals, with a thin beige line under the V, like the waterline on a quay wall.",
      "No bright accent at all: buttons are ink with linen text, and the 3D room shows the stay before anyone books.",
    ],
    mobile: [
      appScreen(
        "ilvane",
        "welcome",
        "Ilvane's welcome screen on a phone: \"Stay a little slower.\" over a drawn tall arched window looking out to water, Arrive Fri 18 Dec and Leave Sun 20 Dec fields, 2 guests, a Check dates button and the line Book direct: breakfast is included. Fictional offer.",
      ),
      appScreen(
        "ilvane",
        "rooms",
        "Ilvane's Rooms for your dates screen: Fri 18 to Sun 20 Dec, 2 guests, and three rooms with line drawings: Quay Room, window over the water, from $240 a night; Loft Room, under the old roof beams, from $280; Reading Suite, a sofa, a desk and two windows, from $360. Example prices. Fictional hotel.",
      ),
      appScreen(
        "ilvane",
        "room",
        "Ilvane's Quay Room screen: a 3D illustration of the room, its facts (22 m², king bed with linen sheets, rain shower, window over the water), a Look around in 3D button, $480 for 2 nights, a Book this room button and the line Free cancellation until 48 hours before. Example prices and policy.",
      ),
      appScreen(
        "ilvane",
        "stay",
        "Ilvane's confirmation screen: \"See you on Friday\", the Quay Room from Fri 18 to Sun 20 Dec for 2 guests, check in from 15:00, breakfast 7:30 to 10:30, a box asking Anything for your room?, and Add to calendar and Get directions buttons. Fictional hotel. Example booking.",
      ),
    ],
    desktop: [
      page(
        "ilvane",
        "Ilvane's home page on a desktop: \"Stay a little slower.\" in a light serif, the line Eighteen rooms in an old stone warehouse on the quay, a date bar with Arrive, Leave, Guests and Check dates, and a tall 3D illustration of a room with a stone wall and a steel window over the water.",
      ),
      pic(
        "ilvane",
        "desktop-room",
        1600,
        1400,
        "Ilvane's Quay Room page on a desktop: a large 3D illustration of the room with two smaller views (the window and reading chair, and the room in late afternoon), its facts, what's included (breakfast, Wi-Fi, bicycles) and a sand price box from $240 a night with a Book this room button. Example prices and policy.",
      ),
    ],
    images: [
      pic(
        "ilvane",
        "logo-board",
        1600,
        1200,
        "The Ilvane logo board: ILVANE in light, widely spaced serif capitals with a thin beige line under the V and HOTEL beneath; a serif I with the line across its foot in a thin square; the wordmark in linen on ink; the app icon at three sizes; the five colours and the two typefaces.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "ilvane",
        "render",
        1600,
        1000,
        "3D illustration of the Quay Room: a king bed with sand linen and a dark wool throw, a low oak bench, an oak floor, a limewashed wall, an exposed stone wall with a tall steel-framed window over water, a timber beam, a reading chair and a small round table. Labelled 3D illustration, fictional hotel.",
        "The Quay Room in 3D, in daylight. A 3D illustration of a fictional hotel.",
      ),
      pic(
        "ilvane",
        "render-evening",
        1600,
        1000,
        "The same 3D illustration of the Quay Room in late-afternoon light, warmer, with the bedside lamp on. Labelled 3D illustration, fictional hotel.",
        "The same room in late-afternoon light. A 3D illustration of a fictional hotel.",
      ),
      pic(
        "ilvane",
        "mockup-key",
        1600,
        1200,
        "An illustration of an ink-coloured key card with the Ilvane I monogram in beige, resting on a linen envelope with Room 4 written on it and the Ilvane wordmark, on a light wood desk with a pen.",
        "Key card and envelope. An illustration, drawn in code.",
      ),
      pic(
        "ilvane",
        "mockup-hanger",
        1600,
        1200,
        "An illustration of two Ilvane door hangers: a sand one reading Quiet, please hanging on the lever of a dark door, and the other side, in linen, reading Ready for the room.",
        "The door hanger, both sides. An illustration, drawn in code.",
      ),
      pic(
        "ilvane",
        "mockup-phone",
        1600,
        1200,
        "An illustration of a phone lying on linen sheets beside a dark wool throw, showing Ilvane's See you on Friday screen, with the line Everything for your stay, in one place. Example booking.",
        "Phone on the bed. An illustration, drawn in code.",
      ),
    ],
    tools: ["HTML and CSS", "SVG", "three.js"],
    made: "2026-11",
    updated: "2026-11-23",
    ai: false,
  },
  // Designed 18 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Newsreader, Work Sans); no photos, stock or AI.
  {
    slug: "tarrowen",
    share: "/library/tarrowen/share.jpg",
    brand: "Tarrowen",
    business: "Wood-fire restaurant",
    industry: "food-drink",
    kind: "website",
    summary: "A website and booking app for a wood-fire restaurant, with its logo, a printed menu and a shop window.",
    choices: [
      "Newsreader italic and Work Sans on warm charcoal: an editorial menu, not a poster.",
      "The logo is a serif T whose crossbar is a grill bar, with three flames and one ember dot.",
      "Ember orange is the one hot colour: kept to buttons, the fire and the ember dot, with charcoal text on the buttons.",
    ],
    mobile: [
      appScreen(
        "tarrowen",
        "tonight",
        "Tarrowen's Tonight screen on a phone: a drawn fire under a grill, \"Tonight at Tarrowen\", Dinner 17:30 to 22:00, a Tables left tonight card with 18:00, 19:30 and 21:15 (sample times), Book a table and See the menu buttons, and the line Walk-ins welcome at the bar.",
      ),
      appScreen(
        "tarrowen",
        "menu",
        "Tarrowen's menu screen: \"The menu\", Autumn menu. Changes every few weeks., tabs for Small plates, From the fire, Sides and Sweet, and six dishes from Charred flatbread at $9 to Burnt honey tart at $10, with Vegetarian and gluten-free marks. Example prices. Fictional restaurant.",
      ),
      appScreen(
        "tarrowen",
        "book",
        "Tarrowen's Book a table screen: 2 guests, Fri 11 Dec, times 18:00, 18:30, 19:30 (chosen) and 21:15, with 20:00 full, a box for allergies, a birthday or a high chair, a Confirm booking button and the line We hold tables for 15 minutes. Sample times.",
      ),
      appScreen(
        "tarrowen",
        "booked",
        "Tarrowen's confirmation screen: \"See you Friday\", table for 2 on Fri 11 Dec at 19:30, Add to calendar and Change or cancel buttons, a drawn map of fictional streets with 22 Ostrel Row pinned, the opening hours, and Get directions and Get in touch buttons. Fictional restaurant. Example booking.",
      ),
    ],
    desktop: [
      page(
        "tarrowen",
        "Tarrowen's home page on a desktop: \"Small plates, big fire, a table for tonight.\" in a large serif beside a drawn fire under a grill with a pan of flatbreads, a Book a table button, and cards for The menu, The bar and Private dining.",
      ),
      pic(
        "tarrowen",
        "desktop-menu",
        1600,
        1000,
        "Tarrowen's menu page on a desktop: four columns set like a printed menu (Small plates, From the fire, Sides, Sweet) with ten dishes from $7 to $28, a Drinks panel with house wine by the glass at $8, a seasonal cocktail at $12 and fresh lemonade at $5, the dietary key and a Download the menu (PDF) button. Example prices.",
      ),
    ],
    images: [
      pic(
        "tarrowen",
        "logo-board",
        1600,
        1200,
        "The Tarrowen logo board: a serif T with a grill-bar crossbar, three flames and an orange ember dot, beside \"Tarrowen\" in serif italic, parchment on charcoal; the T in a thin stamp circle; the wordmark with the ember dot over the second r; the app icon at three sizes; the six colours and the two typefaces.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "tarrowen",
        "mockup-menu",
        1600,
        1200,
        "An illustration of a tall parchment menu on a dark clipboard, on a dark wood table with a glass and cutlery: the Tarrowen wordmark, the autumn menu in four sections and the stamp at the foot. Example prices.",
        "The printed menu. An illustration, drawn in code.",
      ),
      pic(
        "tarrowen",
        "mockup-window",
        1600,
        1200,
        "An illustration of a dark shop window at night with \"Tarrowen\" painted in parchment and an orange dot, three hanging lamps and tables inside, the opening hours in small capitals in the corner, and a door with the stamp and 22 Ostrel Row.",
        "The shop window. An illustration, drawn in code.",
      ),
      pic(
        "tarrowen",
        "mockup-table",
        1600,
        1200,
        "An illustration of a parchment table card reading Reserved, 19:30 with the Tarrowen T, a lit candle beside it, and a phone showing the See you Friday booking screen. Example booking.",
        "Table card and booking. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-18",
    ai: false,
  },
  // Designed 18 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts (Quicksand, Atkinson Hyperlegible); no photos,
  // stock or AI.
  {
    slug: "orlune",
    share: "/library/orlune/share.jpg",
    brand: "Orlune Dental",
    business: "Dental clinic",
    industry: "health",
    kind: "app",
    summary: "A booking app and website for a neighbourhood dental clinic, with its logo, an appointment card and a door sign.",
    choices: [
      "White first, with mint fills and deep navy buttons: calm, and easy to read.",
      "Atkinson Hyperlegible for body text, buttons and times, and every button and time at least 56 px tall.",
      "The logo is a mint ring with a small navy crescent in it, like light catching a curve. No tooth cartoon.",
    ],
    mobile: [
      appScreen(
        "orlune",
        "home",
        "Orlune Dental's home screen on a phone: \"What would you like to book?\" with four large mint tiles, each with an icon and a word (Check-up, Clean and polish, Toothache or urgent, Children's visit), the next visit on Tue 8 Dec at 09:40 with a Change link, a Book a visit button and a tab bar with words.",
      ),
      appScreen(
        "orlune",
        "time",
        "Orlune Dental's time screen: \"Check-up: pick a time\", large day buttons from Mon 7 to Fri 11 December with Tuesday chosen, big time buttons 08:20, 09:40 (chosen), 11:00, 14:10 and 15:30 with 13:00 taken, a switch to book a child at the same time and a Continue button. Example times.",
      ),
      appScreen(
        "orlune",
        "booked",
        "Orlune Dental's confirmation screen: \"You're booked\", a check-up on Tue 8 Dec at 09:40 in Room 2, three things to do before you come (bring a list of medicines, arrive 5 minutes early, tell us if you feel nervous), a reminder switch, and Add to calendar and Get directions buttons. Example booking.",
      ),
      appScreen(
        "orlune",
        "prices",
        "Orlune Dental's prices screen: six treatments, each with one plain line, from a children's check-up at $35 to whitening from $280, and the line We tell you the price before we start. Example prices. Fictional clinic.",
      ),
    ],
    desktop: [
      page(
        "orlune",
        "Orlune Dental's home page on a desktop: \"Dental care that explains itself.\" with a Book a visit button and a Toothache today? Call us link, a drawn treatment chair by a window on a mint panel, and four large tiles for Check-up, Clean and polish, Toothache or urgent and Children's visit.",
      ),
      pic(
        "orlune",
        "desktop-prices",
        1600,
        1000,
        "Orlune Dental's Treatments and prices page on a desktop: a table of eight treatments with what happens, how long and the price, from a children's check-up at $35 to whitening from $280, and a mint card: Not sure what you need? Book a check-up first. Example prices and times.",
      ),
    ],
    images: [
      pic(
        "orlune",
        "logo-board",
        1600,
        1200,
        "The Orlune Dental logo board: a mint ring with a small navy crescent beside \"Orlune\" in rounded navy letters and \"dental\" spaced out beneath; the ring in a mint rounded square; the wordmark in white on navy; the app icon at three sizes; the six colours and the two typefaces.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "orlune",
        "mockup-hand",
        1600,
        1200,
        "An illustration of a hand holding a phone with the Check-up: pick a time screen, beside the line \"Big times, easy to tap.\" Example times.",
        "Phone in hand. An illustration, drawn in code.",
      ),
      pic(
        "orlune",
        "mockup-card",
        1600,
        1200,
        "An illustration of a white appointment card with the Orlune Dental logo reading Your next visit, Tue 8 Dec, 09:40, next to a phone showing a reminder text for the check-up. Example booking.",
        "Appointment card and reminder. An illustration, drawn in code.",
      ),
      pic(
        "orlune",
        "mockup-door",
        1600,
        1200,
        "An illustration of a frosted glass clinic door with a navy panel showing the Orlune Dental wordmark in white and the opening hours beneath: Mon to Fri 8:00 to 17:30, Sat 8:30 to 13:00, Sun closed. A plant beside the door.",
        "The clinic door sign. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-18",
    ai: false,
  },
  // Designed 17 Nov 2026 in HTML, CSS, SVG and three.js, with SIL OFL fonts; no photos, stock or AI.
  {
    slug: "calvere",
    share: "/library/calvere/share.jpg",
    brand: "Calvere",
    business: "Property developer",
    industry: "property",
    kind: "website",
    summary: "A website for a property developer and its development, Fernlow Rise, with a logo, mock-ups and a 3D illustration.",
    choices: [
      "Instrument Serif and Manrope on limestone and deep green: calm, with facts first.",
      "The logo is a plot: a square with one rounded corner. Cards and buttons repeat that corner, and brass marks the numbers on green.",
      "A drawn site plan and a simple 3D model show most plots as open ground, so buyers see what they can choose.",
    ],
    mobile: [
      appScreen(
        "calvere",
        "plots",
        "Calvere's plots and homes screen: Fernlow Rise, phase 1, with Plots, Townhouses and Homes filters, Plot 14 (612 m², corner, Available, $38,500), Plot 15 (540 m², Reserved), Townhouse T6 (3 bedrooms, 142 m², Available, $96,000) and Home H3 (Sold). Fictional development. Example prices. Concept work for a fictional brand.",
      ),
      appScreen(
        "calvere",
        "development",
        "Calvere's development screen: a 3D illustration of Fernlow Rise, a deep green facts card with 104 units in phase 1, a 1.2 ha park on the south side, tarred roads and water and power to each plot, and links to What's included, Site plan and Payment plans.",
      ),
      appScreen(
        "calvere",
        "enquire",
        "Calvere's enquiry screen: Ask about Plot 14, a summary of the plot at $38,500 (example price), name and phone or email fields, the question Is a payment plan available for this plot?, a Send enquiry button and the line Our sales team replies within one working day. Concept work for a fictional brand.",
      ),
      appScreen(
        "calvere",
        "progress",
        "Calvere's progress screen: On site this month, a timeline with drawn icons (roads surfaced on the main loop, water connected to plots 1 to 40, townhouses T1 to T8 with roofs on, next: show home opens) and a switch for one short email a month. Example updates. Concept work for a fictional brand.",
      ),
    ],
    desktop: [
      page(
        "calvere",
        "Calvere's home page on a desktop: a 3D illustration of Fernlow Rise across the top, the headline \"Choose your plot. See what's built. Know what's next.\" on a limestone panel with an Explore Fernlow Rise button, and cards for Plots, Townhouses and Homes.",
      ),
      pic(
        "calvere",
        "plot-14",
        1600,
        1000,
        "Calvere's Plot 14 page on a desktop: 612 m², corner plot, faces north-east, 12 m road on two sides; a deep green price card with $38,500, a 20% deposit of $7,700 and 24 monthly payments of $1,283.33 (example prices); a measured plan of 19.74 m by 31.00 m and a 3D view with Plot 14 picked out.",
      ),
    ],
    images: [
      pic(
        "calvere",
        "logo",
        1600,
        1200,
        "Calvere's logo board: the mark (three terraces stepping back up a slope, inside a square with one rounded corner) beside the Calvere wordmark in green on limestone, the mark alone in limestone on deep green, the wordmark with a thin brass rule, small sizes, the two typefaces and the six colours.",
        "The logo, its two alternates and the palette.",
      ),
      pic(
        "calvere",
        "render",
        1600,
        1000,
        "3D illustration of Fernlow Rise from above: rows of vacant plots outlined in moss green along charcoal streets, a short row of two-storey townhouses with green roofs, two detached homes and trees beyond. Labelled Illustration, fictional development.",
        "A simple 3D illustration: plots shown as vacant land, with townhouses T1 to T8 and two homes.",
      ),
      pic(
        "calvere",
        "hoarding",
        1600,
        1200,
        "Drawing of a deep green site hoarding along a pavement: the Calvere mark, \"Fernlow Rise. Plots and homes. Phase 1 now selling.\", a panel with the 3D illustration, and hello@calvere.example. A crane and trees behind.",
        "A site hoarding, drawn in code.",
      ),
      pic(
        "calvere",
        "brochure",
        1600,
        1200,
        "Drawing of an A4 brochure: a limestone cover with the 3D illustration, the Calvere wordmark and Fernlow Rise, and an open spread with the site plan (plot 14 in brass) and a phase 1 at a glance page: 64 plots, 28 townhouses and 12 homes. Example prices.",
        "An A4 brochure, cover and site plan spread.",
      ),
      pic(
        "calvere",
        "site-sign",
        1600,
        1200,
        "Drawing of a stone-clad entrance wall with the Calvere mark, the wordmark and Fernlow Rise in raised brass-coloured letters, with shrubs and trees around it.",
        "The site entrance sign.",
      ),
    ],
    tools: ["HTML and CSS", "SVG", "three.js"],
    made: "2026-11",
    updated: "2026-11-17",
    ai: false,
  },
  // Designed 17 Nov 2026 in HTML, CSS and SVG, with SIL OFL fonts; no photos, stock or AI.
  {
    slug: "pockwell",
    share: "/library/pockwell/share.jpg",
    brand: "Pockwell",
    business: "Neighbourhood coffee shop",
    industry: "food-drink",
    kind: "app",
    summary: "An order-ahead app for a neighbourhood coffee shop, with its logo, website and packaging.",
    choices: [
      "Hand-inked lines and Caveat Brush lettering, so the shop feels made by people, not a chain.",
      "Cream and espresso brown, with sage leaf green for stamps, buttons and the app icon.",
      "The loyalty card is drawn like a paper stamp card: six cups filled, four to go.",
    ],
    mobile: [
      appScreen(
        "pockwell",
        "menu",
        "Pockwell's menu screen on a phone: \"Today's menu\" in hand lettering, tabs for Coffee, Tea and more and Pastries, and five drawn items from Flat white at $3.80 to Butter croissant at $2.90, each with an add button. Example prices.",
      ),
      appScreen(
        "pockwell",
        "order",
        "Pockwell's order screen: a flat white with oat milk and a warmed butter croissant, pickup \"Ready in about 8 minutes\", a $6.70 total, a Place order button and the line \"Pay when you collect.\" Example prices.",
      ),
      appScreen(
        "pockwell",
        "card",
        "Pockwell's loyalty card screen: a drawn stamp card with six of ten cup stamps filled in sage green and the line \"Fill all ten and your next drink is on us.\", the headline \"4 more and the next one's on us.\", and three steps: order in the app, collect your cup, a stamp lands here.",
      ),
      appScreen(
        "pockwell",
        "find",
        "Pockwell's Find us screen: a hand-drawn map of fictional streets with the shop pinned on Lindle Lane at the corner of 3rd Avenue, opening hours for weekdays, Saturday and Sunday, and Get directions and Get in touch buttons. Fictional shop.",
      ),
    ],
    desktop: [
      page(
        "pockwell",
        "Pockwell's home page on a desktop: the headline \"Your morning cup, ready when you are.\" in hand lettering, an Order now button, a drawn counter with an espresso machine and a pastry dome, a phone showing the menu, and cards for Order ahead, Collect a stamp and Take beans home.",
      ),
      pic(
        "pockwell",
        "desktop-beans",
        1600,
        1000,
        "Pockwell's \"Beans to take home\" page: three drawn coffee bags, House blend $11.00, Filter of the week $12.50 and Decaf $11.50, each with a grind picker and an Add to order button, and a \"How we brew it at home\" band: 15 g coffee, 250 ml water, 3 minutes. Example prices.",
      ),
    ],
    images: [
      pic(
        "pockwell",
        "logo-board",
        1600,
        1200,
        "The Pockwell logo board: a hand-drawn cup with a stitched round pocket on its front and a curl of steam, beside \"Pockwell\" in brush lettering; the cup in a stamp circle; the wordmark in cream on espresso; the app icon at three sizes; the six-colour palette and the two typefaces.",
        "The logo, its two alternates, the app icon, palette and type.",
      ),
      pic(
        "pockwell",
        "mockup-bag",
        1600,
        1200,
        "An illustration of a kraft Pockwell coffee bag with a cream \"House blend\" label reading \"250 g, espresso grind\" and a sage Espresso sticker, next to a smaller Decaf bag and a bowl of coffee beans, on sage green.",
        "Coffee bags. An illustration, drawn in code.",
      ),
      pic(
        "pockwell",
        "mockup-sign",
        1600,
        1200,
        "An illustration of a round hanging shop sign with the Pockwell cup and \"Open\" in hand lettering, and an A-frame chalkboard reading \"Filter of the week: washed, bright, red apple and honey\".",
        "Shop sign and A-frame board. An illustration, drawn in code.",
      ),
      pic(
        "pockwell",
        "mockup-cup",
        1600,
        1200,
        "An illustration of a cream Pockwell takeaway cup with a dark brown lid and an espresso sleeve printed with the cup stamp, on a wooden counter beside a bag of House blend beans.",
        "Takeaway cup and sleeve. An illustration, drawn in code.",
      ),
    ],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-17",
    ai: false,
  },
  {
    slug: "brakko",
    share: "/library/brakko/share.jpg",
    brand: "Brakko",
    business: "Boxing and strength gym",
    industry: "fitness",
    kind: "website",
    summary: "A home page for a boxing and strength gym, on a phone and on a desktop.",
    choices: [
      "Anton headlines on deep red, bone and black: loud, like a fight poster.",
      "Today's classes come first, each with its own Book button.",
      "Drawn shapes instead of photos, so the page stays light on mobile data.",
    ],
    mobile: [
      phone(
        "brakko",
        "mobile",
        "Brakko's home page on a phone: Hit hard. Train smart. on deep red, today's classes at 06:30, 12:15 and 18:00 with Book buttons, and a Book a class button.",
      ),
    ],
    desktop: [
      page(
        "brakko",
        "Brakko's home page on a desktop: the red Hit hard. Train smart. panel on the left, today's classes with Book buttons on the right.",
      ),
    ],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "kovalt",
    share: "/library/kovalt/share.jpg",
    brand: "Kovalt",
    business: "Money app",
    industry: "finance",
    kind: "app",
    summary: "The home screen of a money app, in a dark and a light theme.",
    choices: [
      "One colour for money in, one for money out: mint and coral.",
      "Both colours stay readable in the dark and the light theme.",
      "Space Grotesk, so balances and amounts are easy to scan.",
    ],
    mobile: [
      appScreen(
        "kovalt",
        "dark",
        "Kovalt's home screen in the dark theme: a $4,280.50 balance, a six-month chart, money in and money out cards, and recent payments. Example figures.",
      ),
      appScreen(
        "kovalt",
        "light",
        "The same Kovalt home screen in the light theme, with darker mint and coral for the money in and money out amounts. Example figures.",
      ),
    ],
    desktop: [],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "brumaro",
    share: "/library/brumaro/share.jpg",
    brand: "Brumaro",
    business: "Coffee roaster",
    industry: "food-drink",
    kind: "logo",
    summary: "Five logo directions for a coffee roaster, each with an app icon, shown on packaging, cups and signs.",
    choices: [
      "Five first impressions, from a quiet serif wordmark to a warm brush script.",
      "Mist over highland hills shapes two of them: the badge and the striped abstract mark.",
      "Every mark still reads as a 32 px app icon.",
    ],
    mobile: [],
    desktop: [],
    images: [
      pic(
        "brumaro",
        "overview",
        1600,
        1200,
        "The five Brumaro logo directions side by side: a serif wordmark, a geometric B monogram, a round badge, a striped circle mark and a brush script, with their five app icons.",
        "The five directions and their app icons.",
      ),
      pic(
        "brumaro",
        "direction-1",
        1600,
        1200,
        "Direction 1: BRUMARO in spaced serif capitals over coffee roasters in italic, on ivory, shown on coffee pouches and business cards.",
        "Direction 1: Serif wordmark, in Cormorant Garamond.",
      ),
      pic(
        "brumaro",
        "direction-2",
        1600,
        1200,
        "Direction 2: a bold B built from a stem and two half circles above BRUMARO, on signal orange, shown as app icons at three sizes and on a takeaway cup.",
        "Direction 2: Geometric monogram, in Syne.",
      ),
      pic(
        "brumaro",
        "direction-3",
        1600,
        1200,
        "Direction 3: a round forest-green badge with hills, mist and a mustard sun, shown on a kraft coffee bag and an enamel mug.",
        "Direction 3: Badge, in Bebas Neue.",
      ),
      pic(
        "brumaro",
        "direction-4",
        1600,
        1200,
        "Direction 4: a circle cut into stripes that thin towards the bottom, beside brumaro in lowercase, on lilac, shown on a tote bag and a hanging shop sign.",
        "Direction 4: Abstract mark, in Manrope.",
      ),
      pic(
        "brumaro",
        "direction-5",
        1600,
        1200,
        "Direction 5: Brumaro in a tomato-red brush script with a swash, on butter yellow, shown on a shop front awning and a cold-brew can.",
        "Direction 5: Script, in Kaushan Script and Archivo.",
      ),
      pic(
        "brumaro",
        "rough-to-vector",
        1600,
        1200,
        "Direction 5 in three steps: a rough draft in grey on paper, the vector outline with its anchor points in blue, and the clean red vector on yellow.",
        // 358 anchor points: the potrace outline's count, from the designer's notes (w47-s1 notes.md, "11 shapes,
        // 358 anchor points") and the approved slide 7 ("Vector outline: 358 points").
        "Direction 5, from a rough draft to a vector outline (358 points) to a clean vector.",
      ),
    ],
    tools: ["SVG", "potrace"],
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "two-storey-house",
    share: "/library/two-storey-house/share.jpg",
    brand: "Two-storey house",
    business: "House design",
    industry: "property",
    kind: "render",
    summary: "3D renders of a two-storey house: two angles, four kinds of light, close-ups and the living room.",
    choices: [
      "Cedar battens, white render and full-height glass.",
      "One model, shown in daylight, at golden hour, overcast and at dusk.",
      "A sketch drawn from the same model, so the two match line for line.",
    ],
    mobile: [],
    desktop: [],
    images: [
      pic(
        "two-storey-house",
        "dusk",
        1600,
        846,
        "3D render of a modern two-storey house at dusk: a cedar-clad upper floor with a long window over a white ground floor with full-height glass, lit from inside, with a stepping-stone path across the lawn.",
        "At dusk.",
      ),
      pic(
        "two-storey-house",
        "day-corner",
        1200,
        1600,
        "3D render of the house's corner in daylight: the cedar upper floor overhangs the white ground floor.",
        "Under the cantilever, in daylight.",
      ),
      pic(
        "two-storey-house",
        "cedar",
        972,
        950,
        "Close-up 3D render of vertical cedar battens meeting the dark roof capping, in warm low sun.",
        "Cedar and capping.",
      ),
      pic(
        "two-storey-house",
        "soffit",
        972,
        950,
        "Close-up 3D render at dusk of small lights set into the underside of the overhang, above the lit glass.",
        "Soffit lights.",
      ),
      pic(
        "two-storey-house",
        "door",
        972,
        950,
        "Close-up 3D render of the front door: a tall timber door under a white canopy, with a black handle.",
        "Front door.",
      ),
      pic(
        "two-storey-house",
        "living-room",
        972,
        950,
        "3D render of the living room: an oak floor, a rug, a sofa and armchair, and full-height glass looking out to the garden.",
        "Living room.",
      ),
      pic(
        "two-storey-house",
        "golden-hour",
        972,
        740,
        "3D render of the house from the front at golden hour, with long shadows.",
        "Golden hour.",
      ),
      pic(
        "two-storey-house",
        "overcast",
        972,
        740,
        "3D render of the house from the front on an overcast day, in soft light.",
        "Overcast.",
      ),
    ],
    compare: {
      before: {
        src: "/library/two-storey-house/sketch.webp",
        alt: "A line sketch of the house from the front, with notes: cedar battens, flat roof, white render, 2.5 m cantilever and full-height glass.",
        label: "Sketch",
      },
      after: {
        src: "/library/two-storey-house/day-front.webp",
        alt: "The same view as a 3D render in daylight.",
        label: "3D render",
      },
      width: 1200,
      height: 1600,
      caption: "Side by side: the sketch and the 3D render, line for line.",
    },
    tools: ["three.js"],
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
    label: "Concept visual for a fictional home.",
  },
  {
    slug: "ferrovane",
    share: "/library/ferrovane/share.jpg",
    brand: "Ferrovane",
    business: "Steel structures engineers",
    industry: "engineering",
    kind: "website",
    summary: "A home page for a steel structures engineering firm, on a phone and on a desktop.",
    choices: [
      "A blueprint grid with IBM Plex Sans and Mono: it reads like an engineering drawing.",
      "A drawn roof truss with dimension lines instead of a stock photo.",
      "One signal-teal button, Request a site survey, on the phone and on the desktop.",
    ],
    mobile: [
      phone(
        "ferrovane",
        "mobile",
        "Ferrovane's home page on a phone: Steel structures, designed and checked. on a blueprint grid, a drawn roof truss, and a teal Request a site survey button.",
      ),
    ],
    desktop: [
      page(
        "ferrovane",
        "Ferrovane's home page on a desktop: the headline and Request a site survey button on the left, a roof truss with 24.0 m and 6.5 m dimensions on the right, and three service cards.",
      ),
    ],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "fennivo",
    share: "/library/fennivo/share.jpg",
    brand: "Fennivo",
    business: "Food ordering app",
    industry: "food-drink",
    kind: "app",
    summary: "Three screens of a food ordering app: home, a dish and the basket.",
    choices: [
      "Big food tiles with drawn dishes, in fennel green and citron.",
      "The basket is always one tap away, with the total on the button.",
      "Spice and quantity are picked on one screen.",
    ],
    mobile: [
      appScreen(
        "fennivo",
        "home",
        "Fennivo's home screen: What are you craving?, a search field, food categories, a large Peanut noodles tile at $9.50, and a View basket bar with 2 items, $19.00. Example prices.",
      ),
      appScreen(
        "fennivo",
        "dish",
        "Fennivo's dish screen: peanut noodles, spice set to Medium, quantity 2, and an Add to basket, $19.00 button. Example prices.",
      ),
      appScreen(
        "fennivo",
        "basket",
        "Fennivo's basket: two peanut noodles for $19.00, an Add more dishes row, two side dishes and a Place order button. Example prices.",
      ),
    ],
    desktop: [],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "velloran",
    share: "/library/velloran/share.jpg",
    brand: "Velloran",
    business: "Made-to-measure tailors",
    industry: "fashion",
    kind: "website",
    summary: "A home page for made-to-measure tailors, on a phone and on a desktop.",
    choices: [
      "Charcoal and silver with Bodoni Moda headlines: quiet and tailored.",
      "A pinstripe arch with a tape measure, drawn instead of photographed.",
      "Book a fitting sits at the top of the desktop page and the foot of the phone screen.",
    ],
    mobile: [
      phone(
        "velloran",
        "mobile",
        "Velloran's home page on a phone: the Velloran Tailors wordmark, a pinstripe arch with a tape measure, Made to measure. Made to last., and a Book a fitting button.",
      ),
    ],
    desktop: [
      page(
        "velloran",
        "Velloran's home page on a desktop: menu links, the centred wordmark and a Book a fitting button along the top, the headline on the left and the pinstripe arch on the right.",
      ),
    ],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "caravie",
    share: "/library/caravie/share.jpg",
    brand: "Caravie",
    business: "Clinic booking app",
    industry: "health",
    kind: "app",
    summary: "The home screen of a clinic booking app.",
    choices: [
      "Big tap targets and large text for older patients.",
      "Calm teal and mint, set in Lexend for easy reading.",
      "A tab bar with words under every icon.",
    ],
    mobile: [
      appScreen(
        "caravie",
        "home",
        "Caravie's home screen: How can we help?, a large Book an appointment button, the next visit on Tuesday 24 November at 10:30 with Dr Lee, and large time buttons. Example appointment.",
      ),
    ],
    desktop: [],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "tumbloo",
    share: "/library/tumbloo/share.jpg",
    brand: "Tumbloo",
    business: "Reading games for children",
    industry: "education",
    kind: "website",
    summary: "A home page for reading games for children aged 4 to 7, on a phone and on a desktop.",
    choices: [
      "Fredoka's round letters and a many-coloured name, for young children.",
      "Four big game tiles, each with a picture and its own colour.",
      "The main button sits within thumb reach at the bottom of the phone screen.",
    ],
    mobile: [
      phone(
        "tumbloo",
        "mobile",
        "Tumbloo's home page on a phone: Learn to read, one game at a time. with a smiling yellow mascot, four coloured game tiles, and a Start a lesson button.",
      ),
    ],
    desktop: [
      page(
        "tumbloo",
        "Tumbloo's home page on a desktop: a blue banner with the headline and mascot, and four game tiles for letters, numbers, shapes and stories.",
      ),
    ],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "thronga",
    share: "/library/thronga/share.jpg",
    brand: "Thronga",
    business: "Event ticket app",
    industry: "events",
    kind: "app",
    summary: "The ticket screen of an event ticket app.",
    choices: [
      "The ticket fills the screen, ready to scan at the gate.",
      "Plum, magenta and tangerine with Unbounded, for a loud, live-music feel.",
      "Date, gate and entry details sit right above the code.",
    ],
    mobile: [
      appScreen(
        "thronga",
        "ticket",
        "Thronga's ticket screen: Open Air Sessions on a magenta and orange poster, the date, gate and entry details, a large drawn scan pattern (not a real code), and an Add to wallet button.",
      ),
    ],
    desktop: [],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
  {
    slug: "petalune",
    share: "/library/petalune/share.jpg",
    brand: "Petalune",
    business: "Florist",
    industry: "retail",
    kind: "website",
    summary: "A home page for a florist, on a phone and on a desktop.",
    choices: [
      "Blush, sage and rosewood with Fraunces: soft and welcoming.",
      "Opening hours on the home page, with an Open now line.",
      "Order a bouquet stays at the bottom of the phone screen.",
    ],
    mobile: [
      phone(
        "petalune",
        "mobile",
        "Petalune's home page on a phone: a drawn bouquet in a sage arch, Seasonal flowers, wrapped today., opening hours with Open now, until 18:00, and an Order a bouquet button.",
      ),
    ],
    desktop: [
      page(
        "petalune",
        "Petalune's home page on a desktop: the headline and opening hours on the left, the bouquet in a sage arch on the right.",
      ),
    ],
    images: [],
    tools: DRAWN,
    made: "2026-11",
    updated: "2026-11-16",
    ai: false,
  },
];

export const itemBySlug = Object.fromEntries(library.map((i) => [i.slug, i]));

/** The picture that stands for an item: its first desktop page, picture or phone screen. */
export const coverOf = (item) => item.desktop[0] || item.images[0] || item.mobile[0];

/** "November 2026" from "2026-11". */
export function formatMade(made) {
  const [y, m] = made.split("-").map(Number);
  return new Date(y, m - 1, 15).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

/** The label every item shows, and the AI line when it applies. */
export const labelsOf = (item) => [item.label || CONCEPT_LABEL, ...(item.ai ? [AI_LABEL] : [])];
