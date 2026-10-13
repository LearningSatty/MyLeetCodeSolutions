/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
   let curr_sum = nums[0];
   let max_sum = nums[0];

   for(let index=1; index < nums.length; index++) {
        curr_sum = Math.max(curr_sum + nums[index], nums[index]);
        max_sum = Math.max(max_sum, curr_sum);
   }

   return max_sum;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna