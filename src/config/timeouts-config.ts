const MULTIPLIER = 1.5;

/**
 * Configuration for timeouts used in tests.
 */
export const timeouts = {
    smallest: 750,
    small: MULTIPLIER * 1.5 * 1000,
    medium: MULTIPLIER * 3 * 1000,
    large: MULTIPLIER * 5 * 1000,
    largest: MULTIPLIER * 7 * 1000,
    huge: MULTIPLIER * 30 * 10000,
};
