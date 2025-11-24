/**
 * Utility functions for the test application
 */

/**
 * Greet a user
 * @param {string} name - Name to greet
 * @returns {string} Greeting message
 */
function greet(name) {
  return `Hello, ${name}! Welcome to the test repository.`;
}

/**
 * Calculate sum of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} Sum of all numbers
 */
function calculateSum(numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}

/**
 * Get current timestamp
 * @returns {string} ISO timestamp
 */
function getCurrentTimestamp() {
  return new Date().toISOString();
}

/**
 * Format a date
 * @param {Date} date - Date to format
 * @returns {string} Formatted date string
 */
function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

module.exports = {
  greet,
  calculateSum,
  getCurrentTimestamp,
  formatDate
};
