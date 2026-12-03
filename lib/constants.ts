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

// Free Live Hot Seat (/hotseat). Registration form lives on the page (#register).
// Wednesday 16 Dec 2026, 4:00 PM Bali/WITA (GMT+8) = 08:00 UTC (Tuan, 3 Dec).
export const HOTSEAT_EVENT_ISO = "2026-12-16T08:00:00Z";

export const HOTSEAT_EVENT_LABEL =
  "WEDNESDAY, DECEMBER 16 · 4:00 PM BALI TIME (GMT+8)";

// Static conversions shown under the title. US zones are left to the
// automatic "your time" line (3 AM New York / midnight Los Angeles).
export const HOTSEAT_TIME_CONVERSIONS =
  "3:00 PM Jakarta · 4:00 PM Singapore · 8:00 AM London · 9:00 AM Berlin · 7:00 PM Sydney";

// Source + tag sent with every /hotseat registration to the GHL webhook
// (app/api/hotseat) so these contacts are separable from quiz leads.
export const HOTSEAT_LEAD_SOURCE = "hotseat-2026-12-16";

export const HOTSEAT_INSTAGRAM_URL = "https://www.instagram.com/tarkansalar";

export const HOTSEAT_LINKEDIN_URL = "https://www.linkedin.com/in/tarkansalar";
