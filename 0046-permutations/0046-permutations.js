
function permuteArray(arr, start, res) {
    if (start === arr.length - 1) {
        res.push([...arr]);
        return;
    }
    for (let i = start; i < arr.length; i++) {
        [arr[start], arr[i]] = [arr[i], arr[start]];
        permuteArray(arr, start + 1, res);
        [arr[start], arr[i]] = [arr[i], arr[start]]; 
    }
}


function permute(nums) {
    let res = [];
    permuteArray(nums, 0, res);
    return res;
}

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna