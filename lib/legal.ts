export const legalPages = [
  { slug: "faqs", title: "FAQs" },
  { slug: "terms-of-use", title: "Terms of use" },
  { slug: "privacy-policy", title: "Privacy policy" },
] as const;

export type LegalSlug = (typeof legalPages)[number]["slug"];

export const legalUpdated = "27 December 2026";

/** A string is a paragraph; a string array is a bulleted list. */
type Block = string | string[];
export type LegalSection = { id: string; title: string; body: Block[] };

export const faqGroups = [
  {
    id: "booking",
    title: "Booking",
    items: [
      {
        q: "How do I book a room?",
        a: [
          "Search by destination, dates and guests, then open a hotel. On the hotel page, use the + button to choose how many of each room type you want. A bar at the bottom of the screen shows the total for your stay.",
          "Select Reserve, enter your name and email, and confirm. The confirmation page shows your rooms and dates.",
        ],
      },
      {
        q: "Do I pay when I book?",
        a: [
          "No. Every reservation on ALOHA is reserve now, pay at stay, so the site never asks for a card.",
        ],
      },
      {
        q: "What is included in the price?",
        a: [
          "The nightly rate on the results page covers the room only. At checkout, the price summary adds VAT at 7% and a property service charge of 10% of the room total.",
        ],
      },
      {
        q: "Can I book more than one room?",
        a: [
          "Yes. Pick a quantity for each room type on the hotel page. You can mix room types, up to five rooms in one reservation.",
        ],
      },
    ],
  },
  {
    id: "changes",
    title: "Changes and cancellations",
    items: [
      {
        q: "How do I change my reservation?",
        a: [
          "Select Edit reservation on the confirmation page to go back to the form with your details filled in.",
        ],
      },
      {
        q: "Can I cancel for free?",
        a: [
          "Hotels tagged Free cancellation on the results page can be cancelled without a fee. You can also filter the results by this tag. Reservations made in this demo are not real, so there is nothing to cancel.",
        ],
      },
      {
        q: "What does No prepayment mean?",
        a: [
          "The property does not take a deposit before you arrive. You pay the full amount at check-in.",
        ],
      },
    ],
  },
  {
    id: "account",
    title: "Login and support",
    items: [
      {
        q: "Do I need an account to book?",
        a: [
          "No. A name and email are enough. The login form accepts any email and password, and opens the member page of a sample guest. Reservations you make are not added to that page.",
        ],
      },
      {
        q: "Which languages and currencies can I use?",
        a: ["For now, ALOHA is in English and prices are shown in TWD."],
      },
      {
        q: "Will ALOHA send me emails?",
        a: [
          "No. The reservation and subscribe forms only show a message on the page.",
        ],
      },
    ],
  },
];

export const termsSections: LegalSection[] = [
  {
    id: "using-aloha",
    title: "Using ALOHA",
    body: [
      "ALOHA shows how a hotel booking site could work. You can try every page freely. Nothing you do here makes a contract with ALOHA or with a hotel.",
    ],
  },
  {
    id: "account",
    title: "Login",
    body: [
      "The login form accepts any email and password, and opens the member page of a sample guest. Please do not enter a password that you use elsewhere.",
    ],
  },
  {
    id: "bookings",
    title: "Reservations",
    body: [
      "The reservation form and the confirmation page show what a booking would look like. No room is held and no hotel is contacted.",
    ],
  },
  {
    id: "prices",
    title: "Prices and payment",
    body: [
      "Room rates are sample prices per night, shown in TWD. At checkout we add:",
      [
        "VAT at 7% of the room total",
        "a property service charge of 10% of the room total",
      ],
      "No payment is taken at any step.",
    ],
  },
  {
    id: "cancellations",
    title: "Cancellations",
    body: [
      "Tags such as Free cancellation and No prepayment show how a hotel would list its terms. As no reservation is real, there is nothing to cancel and no fee to pay.",
    ],
  },
  {
    id: "content",
    title: "Content on the site",
    body: [
      "The hotels, addresses, ratings and review counts are sample data. Travel details in the inspiration stories can change, so check them before a real trip.",
    ],
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: [
      "These terms may change together with the site. The date at the top of this page shows the current version.",
    ],
  },
];

export const privacySections: LegalSection[] = [
  {
    id: "collect",
    title: "What we ask for",
    body: [
      "The site only handles what you type or choose:",
      [
        "your name, email and phone number when you reserve a room",
        "your email and password when you log in",
        "your email when you subscribe to offers",
        "your search: destination, dates, guests and rooms",
      ],
    ],
  },
  {
    id: "storage",
    title: "Where it is kept",
    body: [
      "Your name, email, phone number and password never leave your browser. Your reservation details are kept in its session storage so the confirmation page can show them, and the browser deletes them when you close the tab.",
      "The login and subscribe forms do not save what you enter. Your search and the rooms you choose are written into the page address, which lets you reload or share a page.",
    ],
  },
  {
    id: "sharing",
    title: "Who can see it",
    body: [
      "No hotel, advertiser or other company receives your details. The site is hosted on Cloudflare, which handles the page address and technical data such as your IP address to deliver the pages.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    body: ["ALOHA does not set cookies or use analytics tools."],
  },
  {
    id: "choices",
    title: "Your choices",
    body: [
      "Close the tab to remove your reservation details. You can also clear the site data in your browser settings at any time.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "If we change this policy, we will update the date at the top of this page.",
    ],
  },
];
