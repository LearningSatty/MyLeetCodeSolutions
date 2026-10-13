/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    if(height.length===0){
        return 0;
    }
    let leftMaxArray = new Array(height.length).fill(0);
    leftMaxArray[0] = height[0];
    for(let index=1; index < height.length; index++) {
        leftMaxArray[index] = Math.max(leftMaxArray[index-1], height[index]);
    }
    let rightMax = height[height.length - 1];
    let water = 0;
    for(let index=height.length-1; index > 0; index--) {
        rightMax = Math.max(rightMax, height[index]);
        water = water + Math.min(leftMaxArray[index], rightMax) - height[index];
    }

    return water;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna