/**
 * Global timeout multiplier — increase this to slow down all timeouts
 * uniformly across the framework (e.g. for slower CI environments).
 */
const MULTIPLIER = 1.5;

/**
 * Centralized timeout configuration used across all WebActionUtil waits.
 *
 * Tiers:
 *   smallest — quick polling / animation checks
 *   small    — micro-waits / fast transitions
 *   medium   — standard element interactions
 *   large    — page transitions / slower controls
 *   largest  — heavy renders / API-driven content
 *   huge     — full page loads / file uploads / long operations
 */
export const timeouts = {
    smallest: Math.round(MULTIPLIER * 500),    //  750ms
    small:    Math.round(MULTIPLIER * 1500),   //  2,250ms
    medium:   Math.round(MULTIPLIER * 3000),   //  4,500ms
    large:    Math.round(MULTIPLIER * 5000),   //  7,500ms
    largest:  Math.round(MULTIPLIER * 7000),   //  10,500ms
    huge:     Math.round(MULTIPLIER * 30000),  //  45,000ms  ← was 450,000ms (bug fixed)
};