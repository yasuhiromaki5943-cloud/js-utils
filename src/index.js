/**
 * Clamps a number between min and max values.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Capitalizes the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
function capitalize(str) {
  if (typeof str !== "string" || str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Removes duplicate values from an array.
 * @param {Array} arr
 * @returns {Array}
 */
function unique(arr) {
  return [...new Set(arr)];
}

/**
 * Checks if a value is null or undefined.
 * @param {*} value
 * @returns {boolean}
 */
function isNil(value) {
  return value === null || value === undefined;
}

module.exports = { clamp, capitalize, unique, isNil };
