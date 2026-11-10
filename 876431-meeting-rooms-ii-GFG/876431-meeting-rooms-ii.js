/**
 * @param {number[]} start
 * @param {number[]} end
 * @returns {number}
 */

class Solution {
    minMeetingRooms(start, end) {
        // code here
       start.sort((a, b) => a - b);
               end.sort((a, b) => a - b);

               let i = 0, j = 0;
               let room = 0;
               let ans = 0;

               while (i < start.length) {
                   if (start[i] < end[j]) {
                       room++;
                       ans = Math.max(ans, room);
                       i++;
                   } else {
                       room--;
                       j++;
                   }
               }
               return ans; 
    }
}


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna