/**
 * One place for the wording and the version of the privacy notice, so the
 * short notice by the record button, the consent log and the full policy page
 * can never drift apart.
 *
 * Bump POLICY_VERSION whenever the policy changes in a way a person would want
 * to know about. Consent rows carry the version they were given against, so an
 * old consent is never mistaken for agreement to new terms.
 */

export const POLICY_VERSION = "2026-11-28";

export const CONTACT_EMAIL = "adsnufkin@gmail.com";

/** Shown next to the consent checkbox, before the first recording. */
export const CONSENT_SUMMARY =
  "Your recording is sent to OpenAI to be transcribed and coached. Signed out, none of your answer is stored — no audio, no transcript, no result; it lives in this tab and ends with it. Signed in, your practice is saved and the transcript is deleted after two days.";

/** Shown once results are on screen. */
export const RESULT_DISCLAIMER =
  "Nothing here was saved — no audio, no transcript, no result. Closing this page ends the session for good.";

/** Shown under the results of a signed-in run, where the trial line would lie. */
export const RESULT_SAVED =
  "Saved to your account. The coaching stays in your history; the transcript is deleted in two days.";

/**
 * The standing reminder shown once consent is given. It is shown signed in and
 * signed out alike, so it may only say what is true of both.
 */
export const CONSENT_STANDING =
  "Recording goes to OpenAI · audio is never kept";

/** localStorage key holding the accepted policy version. */
export const CONSENT_STORAGE_KEY = "vt_consent_version";
