/**
 * Global timeout multiplier — increase this to slow down all timeouts
 * uniformly across the framework (e.g. for slower CI environments).
 */
const MULTIPLIER = 1.5;

export const timeouts = {
    smallest: 750,
    small: MULTIPLIER * 1.5 * 1000,
    medium: MULTIPLIER * 3 * 1000,
    large: MULTIPLIER * 5 * 1000,
    largest: MULTIPLIER * 7 * 1000,
    huge: MULTIPLIER * 40 * 10000,
};
