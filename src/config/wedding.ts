/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  ROZA & RAJON — WEDDING CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything personal lives here. Update the values below and every section of
 *  the invitation updates automatically — no component changes required.
 *
 *  Fields that are `null` render as graceful "to be announced" placeholders.
 *  Nothing is ever invented on your behalf.
 *
 *  • weddingDate  — ISO 8601 string, e.g. "2027-02-12" or "2027-02-12T18:30:00+06:00".
 *                   A date-only string is treated as local noon so the weekday
 *                   reads correctly in every timezone. The countdown activates
 *                   only when this parses to a valid future date.
 *  • weddingTime  — Free text, e.g. "6:30 PM onwards".
 *  • googleMapsUrl — Full https:// link. The map button stays hidden until both
 *                   a venue (name or address) and this link are supplied.
 *  • googleMapsEmbedUrl — Optional https:// embed link for the live map preview.
 *  • rsvpContact  — Phone number or email address. Rendered as a tel:/mailto: link.
 *  • venuePhotoUrl — Optional https:// image URL shown in place of the illustration.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface WeddingConfig {
  /* The couple */
  brideName: string;
  groomName: string;

  /* When — leave null until confirmed */
  weddingDate: string | null;
  weddingTime: string | null;

  /* Where — leave null until confirmed */
  venueName: string | null;
  venueAddress: string | null;
  googleMapsUrl: string | null;
  googleMapsEmbedUrl: string | null;
  venueDirections: string | null;
  venuePhotoUrl: string | null;

  /* RSVP — leave null until confirmed */
  rsvpContact: string | null;

  /* Copy */
  familyMessage: string;
  invitationMessage: string;
  invitationEyebrow: string;
  invitationLead: string;
  closingLine: string;
  closingSignoff: string;
}

export const wedding: WeddingConfig = {
  brideName: 'Afsara Tasnim Roza',
  groomName: 'Forhad Siddique Rajon',

  // 1 January 2027, 6:30 PM in Dhaka (UTC+6). The countdown runs against this instant.
  weddingDate: '2027-01-01T18:30:00+06:00',
  weddingTime: '6:30 PM',

  venueName: 'Xenial Restaurant',
  venueAddress: 'House no: 88, 365 Road No. 27, Dhanmondi, Dhaka 1209, Bangladesh',
  googleMapsUrl:
    'https://www.google.com/maps/place/Xenial+Restaurant/@23.756109,90.3744713,17z/data=!4m6!3m5!1s0x3755bf534f687c65:0xc42012cc36b2493c!8m2!3d23.756109!4d90.3744713!16s%2Fg%2F1tgh5y30?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Xenial+Restaurant,+House+no:+88,+365+Road+No.+27,+Dhanmondi,+Dhaka+1209,+Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
  venueDirections: null,
  venuePhotoUrl: null,

  rsvpContact: null,

  familyMessage: 'Together with their families',
  invitationMessage:
    'With the blessings of our families, we joyfully invite you to join us as we celebrate the beginning of a beautiful new chapter. Your presence and blessings would make our special day even more memorable.',
  invitationEyebrow: 'You are cordially invited',
  invitationLead: 'To celebrate the wedding of',
  closingLine: 'Two hearts. One beautiful journey.',
  closingSignoff: 'With love,',
};

/**
 * Call names (the last word of each full name). Full names are reserved for the
 * landing page; every other section uses these short names.
 */
function callName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : fullName;
}

export const brideShortName = callName(wedding.brideName);
export const groomShortName = callName(wedding.groomName);

/** Convenience helpers used across components. */
export const coupleNames = `${brideShortName} & ${groomShortName}`;
export const brideInitial = brideShortName.charAt(0).toUpperCase() || 'R';
export const groomInitial = groomShortName.charAt(0).toUpperCase() || 'R';
