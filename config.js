/* ===================================================================
   STEADFAST STALLIONS FC — SITE CONFIGURATION (v2)
   -------------------------------------------------------------------
   Edit ONLY this file to update recurring content. Nothing here
   touches design. Page prose (About, Weekly Schedule, How to Book,
   Cancellations & Refunds, Rules, FAQs) lives directly in each HTML
   file since it rarely changes — this file holds the things you'll
   actually update often: links, contact info, and the two Google
   Forms.

   QUICK GUIDE
   1. WHATSAPP           -> community group invite link + admin contact
   2. COMMUNITY FORM     -> Google Form embed link (community interest)
   3. JERSEY FORM        -> Google Form embed link (jersey interest)
   4. CONTACT            -> phone / email / location / Instagram
   5. RULES              -> game rules + conduct rules, shown on Rules page
   =================================================================== */

const SITE_CONFIG = {

  club: {
    name: "Steadfast Stallions FC",
    shortName: "SSFC",
    founded: 2023,
    tagline: "Get back on the pitch. With your people.",
    city: "Bengaluru",
    logo: "assets/logo.png",
  },

  // ---------------------------------------------------------------
  // WHATSAPP — paste your community group invite link. Everything —
  // booking, payments, waitlists — runs through WhatsApp + Playo.
  // ---------------------------------------------------------------
  whatsapp: {
    groupLink: "https://chat.whatsapp.com/HHxpupnTHhv83QONHCPfuN?s=cl&p=a&ilr=4&amv=3",
    adminNumber: "https://wa.me/918318849885", // admin direct chat (Divit)
    adminDisplay: "+91 83188 49885",
    adminName: "Divit",
  },

  // ---------------------------------------------------------------
  // COMMUNITY INTEREST FORM — embedded on the Contact page.
  // Replace with: Google Form > Send > Embed (<>) > copy the src URL
  // ---------------------------------------------------------------
  // <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSfw-Fqan9ZoKFDOhQL0OTLl7eDxamRIbzHlew_WlJ61ieeRTA/viewform?embedded=true" width="640" height="2704" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>
  interestForm: {
    embedUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfw-Fqan9ZoKFDOhQL0OTLl7eDxamRIbzHlew_WlJ61ieeRTA/viewform?embedded=true", // e.g. "https://docs.google.com/forms/d/e/XXXXX/viewform?embedded=true"
    fallbackUrl: "https://forms.gle/A7gsgN3sZc7cCiwB9",
  },

  // ---------------------------------------------------------------
  // JERSEY INTEREST FORM — embedded on the Community page.
  // ---------------------------------------------------------------
  // <iframe src="https://docs.google.com/forms/d/e/1FAIpQLSdkwmHVrkxOxDyfjYaPit0EPobVzCaxO-BWoFDX3ogg4QV24w/viewform?embedded=true" width="640" height="2283" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>
  jerseyForm: {
    embedUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdkwmHVrkxOxDyfjYaPit0EPobVzCaxO-BWoFDX3ogg4QV24w/viewform?embedded=true", // paste your jersey interest form's embed src URL
    fallbackUrl: "https://forms.gle/NDNpXupwpZ7J2VAj6",
  },

  // ---------------------------------------------------------------
  // CONTACT DETAILS
  // ---------------------------------------------------------------
  contact: {
    email: "communityssfc23@gmail.com",
    phoneDisplay: "+91 83188 49885",
    phoneLink: "tel:+918318849885",
    location: "Bengaluru, Karnataka",
    instagram: "https://instagram.com/2023ssfc",
    instagramHandle: "@2023ssfc",
  },

  // ---------------------------------------------------------------
  // RULES — shown on the Rules of Play page. Two groups: on-pitch
  // game rules and conduct expectations. Edit freely — plain text,
  // one rule per line in the array.
  // ---------------------------------------------------------------
  rules: {
    game: [
      {
        title: "Format & duration",
        points: [
          "Weekday evenings (Wed/Thu/Fri) and weekend mornings: 5v5.",
          "Saturday and Sunday evenings: 7v7.",
          "Kickoff times are fixed — we start within 5 minutes of the scheduled time with whoever's on the pitch.",
        ],
      },
      {
        title: "Teams & kits",
        points: [
          "Teams are split Dark shirts vs Light shirts, balanced for fairness by whoever's organising that day.",
          "Wear a dark or light coloured top depending on your assigned side — bibs are available if you forget.",
          "Goalkeepers are rotated or volunteer-based; no fixed GK unless the group agrees otherwise.",
        ],
      },
      {
        title: "On the pitch",
        points: [
          "No sliding tackles on turf — it's a turf-burn and injury risk for everyone.",
          "Self-officiated: play fair, call your own fouls and handballs honestly.",
          "Goal difference and scoreline are for fun — there's no league table, no relegation, no drama.",
          "Substitutions are rolling — sub in and out freely between stoppages.",
        ],
      },
    ],
    conduct: [
      {
        title: "Showing up",
        points: [
          "Arrive 15 minutes before kickoff — turf time is booked and shared, so late arrivals may miss part of the game.",
          "If you've paid and can no longer make it, follow the cancellation process so your spot can be reopened for someone else.",
        ],
      },
      {
        title: "Conduct",
        points: [
          "Everyone is welcome regardless of skill level — the whole point is getting back into the game.",
          "No abusive language, aggressive conduct, or unsportsmanlike behaviour, on or off the pitch.",
          "Respect the venue — no littering, and follow any turf-specific rules (footwear, food/drink, etc).",
          "The WhatsApp group is for match logistics — keep it relevant and friendly.",
        ],
      },
    ],
  },
};
