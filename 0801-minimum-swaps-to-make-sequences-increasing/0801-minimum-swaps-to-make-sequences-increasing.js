/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSwap = function(A, B) {
    let n = A.length;
    let keep = 0, swap = 1;
    for (let i = 1; i < n; i++) {
        let keep2 = Infinity, swap2 = Infinity;
        if (A[i] > A[i-1] && B[i] > B[i-1]) {
            keep2 = Math.min(keep2, keep);
            swap2 = Math.min(swap2, swap + 1);
        }
        if (A[i] > B[i-1] && B[i] > A[i-1]) {
            keep2 = Math.min(keep2, swap);
            swap2 = Math.min(swap2, keep + 1);
        }
        keep = keep2;
        swap = swap2;
    }
    return Math.min(keep, swap);
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna