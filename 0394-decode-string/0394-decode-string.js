/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function(s) {

    let stack=[];
    let currStr = '';
    let currNumber = 0;

    for(let char of s) {
        if(char >= '0' && char <= '9') {
            currNumber = currNumber*10 + Number(char);
        }
        else if(char==='[') {
            stack.push([currStr,  currNumber])
            currStr = '';
            currNumber = 0;
            console.log('stack', stack);
        }
        else if(char===']') {
            let [prevStr, repeatCount] = stack.pop();
            currStr = prevStr + currStr.repeat(repeatCount);
            console.log(prevStr, repeatCount, currStr);
        }
        else {
            currStr += char;
        }
    }

    return currStr;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna