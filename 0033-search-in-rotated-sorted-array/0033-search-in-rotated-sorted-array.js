/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */

var search = function(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        // Found the target
        if (nums[mid] === target) {
            return mid;
        }

        // Case 1: Left half is sorted
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) {
                // Target is inside the sorted left half
                right = mid - 1;
            } else {
                // Target must be in the other half
                left = mid + 1;
            }
        }

        // Case 2: Right half is sorted
        else {
            if (nums[mid] < target && target <= nums[right]) {
                // Target is inside the sorted right half
                left = mid + 1;
            } else {
                // Target must be in the other half
                right = mid - 1;
            }
        }
    }

    return -1;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna