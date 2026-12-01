/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    if (!strs || strs.length === 0) return "";
    if(strs.length === 1) return strs[0];
    let str='';
    for(let index=0; index<strs[0].length; index++) {
        const ch = strs[0].at(index);
        let allTrue = false;
        for(let j=1; j<strs.length; j++) {
            console.log('loop: ', index, j, strs[j].at(index), ch);
            if(strs[j].at(index) && strs[j].at(index)===ch) {
                allTrue = true;
            }
            else {
                allTrue = false;
                break;
            }
        }
        if(allTrue){
            str = str + ch;
            console.log(index, ch, str);
        }
        else {
            console.log('break: ', index, ch, str);
            break;
        }
    }

    return str;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna