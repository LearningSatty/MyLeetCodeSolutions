/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let maxLength = 0;
  let left = 0;
  const seen = new Map();

  for (let right = 0; right < s.length; right++) {
    const currentChar = s[right];

    // If the character was seen inside the current window, move 'left' past it
    if (seen.has(currentChar) && seen.get(currentChar) >= left) {
      left = seen.get(currentChar) + 1;
    }

    // Update the character's latest index
    seen.set(currentChar, right);

    // Calculate current window size and update maxLength
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
};



// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna