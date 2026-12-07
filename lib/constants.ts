/**
 * The single booking calendar for the whole site: header, /, /quiz, /webinar,
 * /ai-audit and the archived pages all point here.
 *
 * Note: the pages around it promise different session lengths - /ai-audit
 * says 30 minutes, the quiz result says 15. Whatever this calendar is set to
 * in GoHighLevel applies to all of them.
 */
export const BOOKING_URL =
  "https://api.leadconnectorhq.com/widget/booking/xUweCx6YHqA8hHMQvUiz";

export const WHATSAPP_URL = "https://wa.me/message/7CMRK2EIMWYPJ1";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/tarkansalar?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

export const CONTACT_EMAIL = "tarkan@beunstoppable365.com";

export const WEBINAR_REGISTRATION_URL =
  "https://link.apisystem.tech/widget/form/S0RKZvlvKNlykkYuxFRU";

export const WEBINAR_EVENT_ISO = "2026-09-25T11:00:00-04:00";

export const WEBINAR_EVENT_LABEL = "Friday, September 25, 2026 · 11:00 AM EDT";

export const WEBINAR_SEAT_CAP = 40;

export const WEBINAR_HOT_SEATS = 5;

// TODO BEFORE LAUNCH: point this at the real $499 checkout URL.
// Currently falls back to the booking widget, which does NOT collect payment.
export const BLUE_OCEAN_CODE_URL = BOOKING_URL;

export const BLUE_OCEAN_CODE_PRICE = "$499";

// The $499 offer is now the site's main landing page.
export const BLUE_OCEAN_CODE_PAGE = "/";

export const COMPLEXITY_SCORE_PAGE = "/quiz";

// Superseded pages, kept reachable for reference. Not linked from navigation.
export const ARCHIVE_LANDING_URL = "/archive/80-20";
export const ARCHIVE_QUIZ_URL = "/archive/quiz";
export const ARCHIVE_WEBINAR_URL = "/archive/webinar";

export const AUDIT_QUIZ_URL = "/audit-quiz";

export const AI_AUDIT_URL = "/ai-audit";

// Free Live Hot Seat (now /webinar; /hotseat redirects there, Tuan 7 Dec).
// Every CTA goes to WEBINAR_REGISTRATION_URL (GHL form, Tuan 3 Dec).
// Wednesday 16 Dec 2026, 11:00 PM Bali/WITA (GMT+8) = 15:00 UTC (Tuan via Sakura, 3 Dec).
export const HOTSEAT_EVENT_ISO = "2026-12-16T15:00:00Z";

export const HOTSEAT_EVENT_LABEL =
  "WEDNESDAY, DECEMBER 16 · 11:00 PM BALI TIME (GMT+8)";

// Static conversions shown under the title (all Wednesday 16 Dec).
export const HOTSEAT_TIME_CONVERSIONS =
  "10:00 PM Jakarta · 10:00 AM New York · 7:00 AM Los Angeles · 3:00 PM London · 4:00 PM Berlin";

export const HOTSEAT_CTA_LABEL = "Get My Problem Solved Live";

// /webinar v2 (Hot Seat artifact, Tuan 7 Dec). WEBINAR_EVENT_ISO above stays
// for /archive/webinar. Wednesday 16 Dec 2026, 3:00 PM London = 15:00 UTC.
export const WEBINAR_V2_EVENT_ISO = "2026-12-16T15:00:00Z";

// Static conversions, exact order and wording of the artifact.
export const WEBINAR_V2_TIME_CONVERSIONS =
  "3:00 PM London · 4:00 PM Berlin · 10:00 AM New York · 7:00 AM Los Angeles · 10:00 PM Jakarta · 11:00 PM Bali";

export const HOTSEAT_INSTAGRAM_URL = "https://www.instagram.com/tarkansalar";

export const HOTSEAT_LINKEDIN_URL = "https://www.linkedin.com/in/tarkansalar";
