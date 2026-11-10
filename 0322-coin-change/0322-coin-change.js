/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function(coins, amount) {
    // Initialize DP array with an unreachable max value (amount + 1)
    const dp = new Array(amount + 1).fill(amount + 1);
    dp[0] = 0;

    // Build solutions for every amount from 1 up to the target
    for (let i = 1; i <= amount; i++) {
        for (const coin of coins) {
            if (i - coin >= 0) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    console.log(dp)
    // If dp[amount] was never updated, the target cannot be formed
    return dp[amount] > amount ? -1 : dp[amount];
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna