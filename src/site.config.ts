import type { SiteConfig } from './facts/facts';

export type { SiteConfig };

export const siteConfig: SiteConfig = {
  factsVersion: 1,
  language: "en",
  name: "Larkfield Family Dentistry",
  tagline: "Calm, on-time dental care for the whole family in Madison.",
  description: "Larkfield Family Dentistry is a general and family dental practice in Madison, Wisconsin, with early morning and Saturday appointments. We offer checkups, fillings, crowns, whitening, clear aligners and gentle care for kids and nervous patients.",
  url: "https://example.com",
  businessType: "dental",
  look: "rounded",
  lookPalette: false,
  logo: { src: "", alt: "" },
  contact: {
    phone: "(608) 555-0142",
    email: "hello@example.com",
    address: {
      street: "",
      city: "Madison",
      state: "WI",
      zip: "53704",
      country: "US",
    },
  },
  social: {
  },
  hours: [
    { id: "mo-th", days: ["mo", "tu", "we", "th"], opens: "07:00", closes: "17:00", closed: false, label: "" },
    { id: "friday", days: ["fr"], opens: "07:00", closes: "14:00", closed: false, label: "" },
    { id: "saturday", days: ["sa"], opens: "08:00", closes: "13:00", closed: false, label: "" },
    { id: "sunday", days: ["su"], opens: "", closes: "", closed: true, label: "" },
  ],
  serviceArea: {
    places: [
      { id: "madison", name: "Madison", kind: "city" },
      { id: "monona", name: "Monona", kind: "city" },
      { id: "middleton", name: "Middleton", kind: "city" },
      { id: "fitchburg", name: "Fitchburg", kind: "city" },
      { id: "sun-prairie", name: "Sun Prairie", kind: "city" },
      { id: "dane-county", name: "Dane County", kind: "county" },
    ],
  },
  services: [
    { id: "checkups-and-cleanings", name: "Checkups and cleanings", description: "A 60-minute visit with a hygienist cleaning, any X-rays you're due for and an unhurried exam with one of our dentists." },
    { id: "fillings", name: "Fillings", description: "Tooth-colored fillings, usually done in one visit of 30 to 60 minutes, with the price confirmed before we start." },
    { id: "crowns", name: "Crowns", description: "Crowns to protect cracked or heavily filled teeth, fitted over two visits about two weeks apart." },
    { id: "teeth-whitening", name: "Teeth whitening", description: "Custom take-home whitening trays, made from a scan taken at your checkup." },
    { id: "clear-aligners", name: "Clear aligners", description: "Removable clear trays for mild to moderate crowding and gaps, with check-ins every six to eight weeks." },
    { id: "care-for-nervous", name: "Care for nervous patients", description: "Longer appointments, a stop signal you control and nitrous oxide if it helps." },
    { id: "children-s-dentistry", name: "Children's dentistry", description: "Short, gentle first visits from around age one, then checkups, fluoride and sealants, with parents welcome in the room." },
    { id: "urgent-appointments", name: "Urgent appointments", description: "Same-day or next-day visits for toothaches, broken teeth and lost fillings, with time held open every weekday." },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [{ id: "links", heading: "Quick links", links: [{ label: "Privacy policy", href: "/privacy" }] }],
  footer: { contactHeading: "Contact", hoursHeading: "Hours", legal: "" },
};

export const { navigation } = siteConfig;
export default siteConfig;
