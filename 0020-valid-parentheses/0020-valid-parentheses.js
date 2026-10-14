/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    var stack = [];

    for(const ch of s) {
        if(ch==='(' || ch ==='{' || ch === '['){
            stack.push(ch);
        }
        else {
            if(stack.length ===0) return false;
            const popChar = stack.pop();
            if((popChar !== '(' && ch==')') ||
                (popChar !== '{' && ch==='}') ||
                (popChar !== '[' && ch===']')) {
                    return false;
                }
        }
    }

    return stack.length === 0;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna