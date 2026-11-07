/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsetsWithDup = function(nums) {
    
    let result = [];
    nums = nums.sort((a,b)=> b - a); // sort before recursion.
    console.log('nums', nums);

    findSubsetWithDup(nums, [], 0, result);

    return result;

};

function findSubsetWithDup(nums, subset, index, result) {
    if(index===nums.length){
        console.log(subset);
        result.push([...subset]);
        return;
    }

    subset.push(nums[index]);
    findSubsetWithDup(nums, subset, index+1, result);
    subset.pop(nums[index]);

    // if found duplicate.
    let id = index + 1;
    console.log(id);
    while(id < nums.length  && (nums[id] === nums[id-1])) {
        console.log('got repetitive', id);
        id++;
    }
    findSubsetWithDup(nums, subset, id, result);
}

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna