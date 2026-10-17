/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function(s) {
    let stack =[-1];
    let maxValidLength = 0;

    for(let index=0; index < s.length; index++) {
        const c = s.charAt(index);
        if(c==='(') {
            stack.push(index);
        }
        if(c===')') {
            
            stack.pop();
            if(stack.length===0) {
                stack.push(index);
                continue;
            }
            let peek = stack[stack.length-1];
            console.log('peek ', peek, stack);
            maxValidLength = Math.max(maxValidLength, index -  peek);
        }
    }

    return maxValidLength;
};



// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna