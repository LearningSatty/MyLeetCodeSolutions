/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let minSoFar = prices[0];
    let res = 0;
    for(let index=1; index < prices.length; index++) {
        minSoFar = Math.min(minSoFar, prices[index]);
        res = Math.max(res, prices[index]-minSoFar);
        console.log(minSoFar, res);
    }


    return res;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna