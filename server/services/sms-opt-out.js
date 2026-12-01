/**
 * Opt-out copy appended to outbound SMS.
 *
 * STOP is always honored for the whole number (every NC group uses one Twilio
 * number). This wording must stay short: it is appended to every blast and
 * counts toward SMS segment length.
 */
export const OPT_OUT_FOOTER_TEXT = 'Reply STOP to opt out of all NC texts';

/** Full suffix added to outbound bodies, including the blank line before it. */
export const OPT_OUT_FOOTER = `\n\n${OPT_OUT_FOOTER_TEXT}`;
