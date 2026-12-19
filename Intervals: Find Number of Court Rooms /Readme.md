## Book Court Problem:
Court Assignment (Interval Allocation)
Input: [[1, 4], [4, 5], [2, 4]]
Goal: Assign each interval to a court such that no overlapping intervals are on the same court. We have infine number of courts 

Expected Output:
{
    1: [[1, 4], [4, 5]],
    2: [[2, 4]]
}


Input 2: [[1, 4], [4, 6], [2, 4], [3, 6],[5,6]];
Expected Output:
{
  "1": [[1,4],[4,6]],
  "2": [[2,4],[5,6]],
  "3": [[3,6]]
}

## Solution
We solve court assignment as an interval partitioning problem:

Sort intervals by start time.
This lets us consider each match in the order it begins.

Track when each court becomes available.
For every court, we store the end time of its most recently assigned interval.

Reuse an available court or open a new one.
An interval can use a court if that court’s end time is less than or equal to the interval’s start time. The <= means one match may start exactly when another ends, as with [1, 4] and [4, 5]. If no court is available, we open a new one.

For [[1, 4], [4, 5], [2, 4]], the intervals are processed in this order:

[1, 4] goes on court 1.
[2, 4] overlaps [1, 4], so it needs court 2.
[4, 5] can reuse court 1 because that court is free at time 4.
That produces the output shown: court 1 has [[1, 4], [4, 5]], and court 2 has [[2, 4]].

The current code checks the available courts with a loop, so assigning intervals takes O(n × c) time in the worst case, where n is the number of intervals and c is the number of courts used. A min-heap can improve this to O(n log c) by efficiently finding the court with the earliest end time.

# what courts and available is storing
courts and available store related but different information:

courts is the result: each court number maps to the intervals assigned to that court.
available tracks each court’s most recent end time. Each entry has a court number and an end time. A court is reusable when its end is less than or equal to the next interval’s start.
For the second example, after sorting, the intervals are [[1, 4], [2, 4], [3, 6], [4, 6], [5, 6]]. After processing them all:

courts = {
  1: [[1, 4], [4, 6]],
  2: [[2, 4], [5, 6]],
  3: [[3, 6]]
};

available = [
  { number: 1, end: 6 },
  { number: 2, end: 6 },
  { number: 3, end: 6 }
];
For instance, [4, 6] can go on court 1 because its previous interval ended at 4. The code chooses court 1 when multiple courts are available, since it has the lowest court number among those with the earliest end time.

In this implementation, available is an array searched with a loop; it is not a min-heap.


## Can you also explain below code and why there is so many condition:
```
for (let i = 0; i < available.length; i++) {
      if (
        available[i].end <= start &&
        (courtIndex === -1 ||
          available[i].end < available[courtIndex].end ||
          (available[i].end === available[courtIndex].end &&
            available[i].number < available[courtIndex].number))
      ) {
        courtIndex = i;
      }
    }
```
This loop searches available for the best court to reuse. courtIndex is the index in the available array of the currently selected court; it starts at -1, meaning “none selected yet.”

The conditions mean:

available[i].end <= start
Court i is free by the time this interval starts. The <= allows one interval to start exactly when another ends.

courtIndex === -1
No usable court has been selected yet, so choose this one.

available[i].end < available[courtIndex].end
A usable court was already selected, but this one becomes free earlier, so prefer it.

available[i].end === available[courtIndex].end &&
available[i].number < available[courtIndex].number
Both courts become free at the same time, so prefer the one with the smaller court number.

The conditions are combined to choose the usable court with the earliest end time, breaking ties by court number. If the loop finishes and courtIndex is still -1, no court is free, so the code opens a new one.

## Another Doubt:
The question had a hint:
Approach:
Sort intervals by start time
Use a min-heap to keep track of court end times
Assign to the first available court or open a new one

So should we use min-heap ?
A min-heap is a good choice if you want to follow the suggested approach, especially for larger inputs—but it isn’t required for correctness.

Your current code scans every court to find a reusable one. If there are n intervals and up to c courts, that can take O(n × c) time.

A min-heap keeps courts ordered by their current end time, so you can quickly check the court that becomes available earliest:

If its end time is <= start, reuse that court.
Otherwise, open a new court.
When reusing a court, update its end time and restore the heap order.
That takes O(n log c) time. JavaScript doesn’t include a built-in heap, so you’d need to implement one. For small inputs, the current array-based version is simpler and works correctly.
