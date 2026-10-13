class MyHeap {
    constructor(compare) {
        this.data = [];
        this.compare = compare; // Determines MaxHeap or MinHeap behavior
    }

    push(val) {
        this.data.push(val);
        this.up(this.data.length - 1);
    }

    pop() {
        if (this.size() === 0) return null;
        const top = this.data[0];
        const bottom = this.data.pop();
        if (this.size() > 0) {
            this.data[0] = bottom;
            this.down(0);
        }
        return top;
    }

    peek() {
        return this.data[0];
    }

    size() {
        return this.data.length;
    }

    up(i) {
        while (i > 0) {
            const p = Math.floor((i - 1) / 2);
            if (this.compare(this.data[i], this.data[p])) {
                [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
                i = p;
            } else {
                break;
            }
        }
    }

    down(i) {
        const len = this.size();
        while (i * 2 + 1 < len) {
            let left = i * 2 + 1;
            let right = i * 2 + 2;
            let best = left;

            if (right < len && this.compare(this.data[right], this.data[left])) {
                best = right;
            }

            if (this.compare(this.data[best], this.data[i])) {
                [this.data[i], this.data[best]] = [this.data[best], this.data[i]];
                i = best;
            } else {
                break;
            }
        }
    }
}

var MedianFinder = function() {
    this.maxHeap = new MyHeap((a, b)=>a>b);
    this.minHeap = new MyHeap((a, b)=>a<b);
};

/** 
 * @param {number} num
 * @return {void}
 */
MedianFinder.prototype.addNum = function(num) {
    this.maxHeap.push(num);
    if(this.maxHeap.size()> 0 && num > this.minHeap.peek()) {
        this.minHeap.push(this.maxHeap.pop());
    }

    // Balance
    if(this.maxHeap.size() > this.minHeap.size() + 1){
        this.minHeap.push(this.maxHeap.pop());
    }
    if(this.minHeap.size() > this.maxHeap.size()){
        this.maxHeap.push(this.minHeap.pop());
    }
    // console.log('----');
    // console.log('maxHeap ', this.maxHeap.data);
    // console.log('minHeap ', this.minHeap.data);
};

/**
 * @return {number}
 */
MedianFinder.prototype.findMedian = function() {
    if(this.maxHeap.size() > this.minHeap.size()){
        return this.maxHeap.peek();
    }
    else {
        return (this.maxHeap.peek() + this.minHeap.peek())/2;
    }
};

/** 
 * Your MedianFinder object will be instantiated and called as such:
 * var obj = new MedianFinder()
 * obj.addNum(num)
 * var param_2 = obj.findMedian()
 */

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna