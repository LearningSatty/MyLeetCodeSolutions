
var minWindow = function (s, t) {
    if (s.length < t.length) return "";

    const need = new Map();
    const window = new Map();

    // 1. Count required character frequencies
    for (const char of t) {
        need.set(char, (need.get(char) || 0) + 1);
    }

    const required = need.size;
    let formed = 0;

    let left = 0;
    let minLen = Infinity;
    let minStart = 0;

    // 2. Expand the window
    for (let right = 0; right < s.length; right++) {
        const char = s[right];

        window.set(char, (window.get(char) || 0) + 1);

        // A character is satisfied when its count
        // exactly reaches the required frequency.
        if (
            need.has(char) &&
            window.get(char) === need.get(char)
        ) {
            formed++;
        }

        // 3. Shrink while the window is valid
        while (formed === required) {
            const windowLen = right - left + 1;

            // Save the smallest valid window
            if (windowLen < minLen) {
                minLen = windowLen;
                minStart = left;
            }

            const leftChar = s[left];

            window.set(
                leftChar,
                window.get(leftChar) - 1
            );

            // Removing this character breaks validity
            if (
                need.has(leftChar) &&
                window.get(leftChar) < need.get(leftChar)
            ) {
                formed--;
            }

            left++;
        }
    }

    // 4. Return the answer
    return minLen === Infinity
        ? ""
        : s.slice(minStart, minStart + minLen);
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna