/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function(head) {
    // Handle edge cases: empty list or single node
    if (!head || !head.next) return false;

    let slow = head;
    let fast = head;
    // console.log('before: slow, fast ', slow, fast, head);

    // Ensure fast and fast.next are valid before accessing .next.next
    while (fast && fast.next) {
        slow = slow.next;      // 1 step
        fast = fast.next.next; // 2 steps
        // console.log('slow, fast ', slow, fast);

        if (slow === fast) {
            return true;
        }
    }

    return false;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna