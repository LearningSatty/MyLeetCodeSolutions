/**
 * @param {number[]} nums
 * @return {boolean}
 */
var divideArray = function(nums) {
    const frequencyMap = {};
    
    // Step 1: Populate the hashmap with frequencies
    for (const num of nums) {
        frequencyMap[num] = (frequencyMap[num] || 0) + 1;
    }
    
    // Step 2: Check if any number has an odd count
    for (const key in frequencyMap) {
        if (frequencyMap[key] % 2 !== 0) {
            return false;
        }
    }
    
    return true;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna