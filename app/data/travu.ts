// Travu project page copy from Figma
import type { CarouselSlide } from "~/components/case-study/Carousel.vue";

const images = "/images/travu";

export const links = {
  waitlist: "https://travu.netlify.app",
};

// Teammates link to their LinkedIn profiles
export const team: CaseStudyLink[] = [
  {
    label: "Oladetoun Temitayo",
    href: "https://www.linkedin.com/in/oladetounjed/",
  },
  {
    label: "Sijuade Ajagunna",
    href: "https://www.linkedin.com/in/sijuade-ajagunna-064458184/",
  },
];

export const cover: CaseStudyScreen = {
  src: `${images}/cover.webp`,
  alt: "The Travu dashboard: a wallet balance with Fund Wallet, Discover, bookings and the sidebar with home, flights, bookings, plans, bookmarks and settings",
};

export const waitlist: CaseStudyScreen = {
  src: `${images}/waitlist.webp`,
  name: "Waitlist page",
  alt: "The Travu waitlist page: “Travel to your favorite places”, a Notify Me button and a photo of a tower in Lagos, Nigeria",
};

// Sign-up on a phone: the page, the email form, then the share prompt
export const waitlistPhones: CaseStudyScreen[] = [
  {
    src: `${images}/phone-notify.webp`,
    full: `${images}/full/phone-notify.webp`,
    name: "Waitlist on a phone",
    alt: "The Travu waitlist page on a phone with the Notify Me button",
  },
  {
    src: `${images}/phone-modal.webp`,
    full: `${images}/full/phone-modal.webp`,
    name: "Get notified form",
    alt: "The Get notified form on a phone, with an email field and a Sign Up button",
  },
  {
    src: `${images}/phone-success.webp`,
    full: `${images}/full/phone-success.webp`,
    name: "Signed up",
    alt: "The Success message on a phone, with a checkmark and a button to share Travu on X",
  },
];

// The 6 booking steps; each caption is a full sentence
export const bookingFlow: CarouselSlide[] = [
  {
    name: "Search",
    description:
      "Search by route and date, and set the trip type, travelers and class.",
    src: `${images}/booking-search.webp`,
    alt: "The Flights search with where from, where to, departure date, trip type, travelers and class",
  },
  {
    name: "Results",
    description:
      "Results show the times, stops and price, with filters for stops, times and airlines.",
    src: `${images}/booking-results.webp`,
    alt: "Flight results from Lagos to Berlin with times, stops and prices, and filters on the side",
  },
  {
    name: "Flight details",
    description:
      "Flight details show each leg and the layover before you book.",
    src: `${images}/booking-flight-details.webp`,
    alt: "Flight details for Lagos to Berlin with both legs, the layover in Istanbul and the price",
  },
  {
    name: "Travelers",
    description:
      "Add each traveler’s details next to a summary of the booking.",
    src: `${images}/booking-travelers.webp`,
    alt: "The travelers’ information form beside a booking summary, with steps for search, travelers, payment and confirmation",
  },
  {
    name: "Payment",
    description:
      "Pay from your Travu wallet, with the booking summary beside it.",
    src: `${images}/booking-payment.webp`,
    alt: "The payment step, paying from the Travu wallet with the booking summary beside it",
  },
  {
    name: "Confirmation",
    description: "A confirmation screen links back home or to your bookings.",
    src: `${images}/booking-confirmation.webp`,
    alt: "Booking Success with a checkmark and buttons to go back home or view bookings",
  },
];

export const appPhones: CaseStudyScreen[] = [
  {
    src: `${images}/phone-home.webp`,
    full: `${images}/full/phone-home.webp`,
    name: "Home on a phone",
    alt: "The Travu home on a phone with the wallet balance, Discover and bookings",
  },
  {
    src: `${images}/phone-flights.webp`,
    full: `${images}/full/phone-flights.webp`,
    name: "Flight search on a phone",
    alt: "The flight search on a phone with where from, where to and departure date",
  },
  {
    src: `${images}/phone-flight-details.webp`,
    full: `${images}/full/phone-flight-details.webp`,
    name: "Flight details on a phone",
    alt: "Flight details on a phone with both legs, the layover and the price",
  },
];
