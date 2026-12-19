class MinHeap {
  constructor() {
    this.items = [];
  }

  less(a, b) {
    return a.end < b.end || (a.end === b.end && a.number < b.number);
  }

  push(item) {
    this.items.push(item);
    let index = this.items.length - 1;

    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (!this.less(this.items[index], this.items[parent])) break;
      [this.items[index], this.items[parent]] = [this.items[parent], this.items[index]];
      index = parent;
    }
  }

  peek() {
    return this.items[0];
  }

  pop() {
    if (this.items.length === 0) return undefined;

    const minimum = this.items[0];
    const last = this.items.pop();

    if (this.items.length > 0) {
      this.items[0] = last;
      let index = 0;

      while (true) {
        const left = 2 * index + 1;
        const right = 2 * index + 2;
        let smallest = index;

        if (left < this.items.length && this.less(this.items[left], this.items[smallest])) {
          smallest = left;
        }
        if (right < this.items.length && this.less(this.items[right], this.items[smallest])) {
          smallest = right;
        }
        if (smallest === index) break;

        [this.items[index], this.items[smallest]] = [this.items[smallest], this.items[index]];
        index = smallest;
      }
    }

    return minimum;
  }
}

function assignCourts(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const courts = {};
  const available = new MinHeap();
  let courtCount = 0;

  for (const interval of sorted) {
    const [start, end] = interval;
    let court;

    // The earliest-ending court is the only one we need to check.
    if (available.peek() && available.peek().end <= start) {
      court = available.pop();
    } else {
      court = { number: ++courtCount, end };
      courts[court.number] = [];
    }

    court.end = end;
    courts[court.number].push(interval);
    available.push(court);
  }

  return courts;
}

let intervals = [[1, 4], [4, 5], [2, 4]];

console.log(JSON.stringify(assignCourts(intervals), null, 2));
console.log('example2-----');
intervals = [[1, 4], [4, 6], [2, 4], [3, 6], [5, 6]];
// After sorting: [1, 4], [2, 4], [3, 6], [4, 6], [5, 6]
console.log(JSON.stringify(assignCourts(intervals), null, 2));
