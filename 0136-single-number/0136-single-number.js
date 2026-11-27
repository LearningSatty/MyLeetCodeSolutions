/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNumber = function(nums) {
    let xorRes=0;
    for(let index=0; index < nums.length; index++) {
        xorRes = xorRes ^ nums[index];
    }

    return xorRes;
    
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna