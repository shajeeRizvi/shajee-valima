// All invitation content lives here. Edit this file to change the text.

export interface InviteConfig {
  groom: string;
  bride: string;
  initials: string;
  hostParents: string;
  brideParents: string;
  bismillah: string;
  eventName: string;
  /** ISO string with timezone offset. Drives the countdown. */
  eventDateTime: string;
  dateLabel: string; // "January 16"
  yearLabel: string; // "2027 · WALIMA"
  fullDateLabel: string;
  timeLabel: string;
  venueName: string;
  venueAddressShort: string;
  venueAddressFull: string;
  city: string;
  mapQuery: string;
  quote: string;
  quoteSource: string;
  goodToKnow: string;
  hashtag: string;
  footerDate: string;
}

export const invite: InviteConfig = {
  groom: "Shajee Hassan",
  bride: "Maha Zehra",
  initials: "S&M",
  hostParents: "Syed Shams-Ul-Hassan Rizvi",
  brideParents: "Mr. & Mrs. Asim Iqbal",
  bismillah: "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
  eventName: "Valima",
  eventDateTime: "2027-01-16T18:00:00+05:00",
  dateLabel: "January 16",
  yearLabel: "2026 · WALIMA",
  fullDateLabel: "Saturday, January 16, 2027",
  timeLabel: "6:00 PM – 10:00 PM",
  venueName: "Eden Banquet",
  venueAddressShort: "Gulshan-e-Azeem Sector 35-A",
  venueAddressFull: "Gulshan-e-Azeem Sector 35-A, Scheme 33, Karachi",
  city: "Karachi",
  mapQuery: "Eden Banquet Gulshan-e-Azeem Sector 35-A, Scheme 33, Karachi",
  quote: "And We created you in pairs.",
  quoteSource: "SURAH AN-NABA 78:8",
  goodToKnow:
    "The Valima will be held at Deewan-e-Khas (D3 Marquee), Wazirabad Road, opposite Imtiaz Mall, Sialkot. Tap “Get Directions” for the exact location.",
  hashtag: "#ShajeeAndMaha",
  footerDate: "16 · 01 · 2027 · SIALKOT",
};6
