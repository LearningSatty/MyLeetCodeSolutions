/**
 * @param {number[]} nums
 * @return {number}
 */

var findMin = function(nums) {
    let left = 0;
    let right = nums.length - 1;

    while (left < right) {
        const mid = Math.floor((left + right) / 2);

        if (nums[mid] > nums[right]) {
            // Minimum is strictly to the right of mid
            left = mid + 1;
        } else {
            // Minimum is at mid or to its left
            right = mid;
        }
    }

    return nums[left];
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna