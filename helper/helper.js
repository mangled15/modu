/**
 * Returns a random int
 * @param {number} min 
 * @param {number} max 
 * @returns {number} int
 */
export function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Returns a random float
 * @param {number} min 
 * @param {number} max 
 * @param {number} decimals default is 2
 * @returns {number} float
 */
export function randomFloat(min, max, decimals = 2) {
    return parseFloat((Math.random() * (max - min) + min)).toFixed(decimals)
}