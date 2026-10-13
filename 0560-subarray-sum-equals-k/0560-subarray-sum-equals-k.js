/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    const prefixMap = new Map();
    prefixMap.set(0, 1);

    let count =0; let prefixSum = 0;
    for(let index=0; index < nums.length; index++) {
        prefixSum = prefixSum + nums[index];
        
        const prefixSumK = prefixSum - k;
        if(prefixMap.has(prefixSumK)) {
            count = count + prefixMap.get(prefixSumK);
        }
        if(prefixMap.has(prefixSum)) {
            prefixMap.set(prefixSum, prefixMap.get(prefixSum)+ 1);
        }
        else {
            prefixMap.set(prefixSum,  1);
        }
        // console.log(prefixMap, prefixSum);
    }
    return count;
}

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna