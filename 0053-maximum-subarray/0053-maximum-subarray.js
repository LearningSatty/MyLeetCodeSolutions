/**
 * @param {number[]} nums
 * @return {number}
 */
// var maxSubArray = function(nums) {
//     if(nums.length==0) {
//         return 0;
//     }
//     if(nums.length==1) {
//         return nums[0];
//     }
//     let clNums = new Array(nums.length);
//     for(let index=0; index< nums.length; index++) {
//         clNums[index] = Math.max(clNums[index])
//     }
//     let maxSum = -1000;
//     for(let index=0; index< nums.length; index++) {
//         currSum = nums[index];
//         maxSum = Math.max(maxSum, currSum);
//         for(let j=index+1; j< nums.length; j++) {
//             currSum = currSum + nums[j];
//             maxSum = Math.max(maxSum, currSum);
//             console.log(index, j, currSum, maxSum);
//         }
//     }

//     return maxSum;
// };

function maxSubArray(nums) {
  let currentSum = nums[0];
  let maxSum = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna