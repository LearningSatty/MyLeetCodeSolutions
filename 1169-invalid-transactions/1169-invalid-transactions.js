/**
 * @param {string[]} transactions
 * @return {string[]}
 */
const invalidTransactions = function(transactions) {
    const byName = new Map();
    const parsed = [];

    // 1. Parse strings and group by person's name
    for (let i = 0; i < transactions.length; i++) {
        const [name, timeStr, amountStr, city] = transactions[i].split(',');
        const entry = {
            name,
            time: Number(timeStr),
            amount: Number(amountStr),
            city,
            raw: transactions[i]
        };
        
        parsed.push(entry);
        
        if (!byName.has(name)) {
            byName.set(name, []);
        }
        byName.get(name).push(entry);
    }

    const result = [];

    // 2. Validate each transaction
    for (const curr of parsed) {
        // Rule 1: Amount exceeds $1000
        if (curr.amount > 1000) {
            result.push(curr.raw);
            continue;
        }

        // Rule 2: Different city within 60 minutes (inclusive) for the same name
        const sameNameList = byName.get(curr.name);
        for (const other of sameNameList) {
            if (curr.city !== other.city && Math.abs(curr.time - other.time) <= 60) {
                result.push(curr.raw);
                break; // Prevent adding the same transaction multiple times
            }
        }
    }

    return result;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna