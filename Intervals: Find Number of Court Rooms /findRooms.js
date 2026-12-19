function assignCourts(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);

  let courts = {};
  let available = [];

  for(let index=0; index < sorted.length; index++) {
     const [start, end] = sorted[index];

     

     let courtIndex = -1;
     for(let i=0; i < available.length; i++) {
        if(available[i].end <= start && (
            courtIndex == -1 || 
            available[i].end < available[courtIndex].end ||
            (available[i].end === available[courtIndex].end && 
             available[i].number < available[courtIndex].number
            )
        )) {
            courtIndex = i;
        }
     }
     let courtNumber;
     if(courtIndex === -1) {
        courtNumber = available.length + 1;
        courts[courtNumber] = [];
        available.push({number: courtNumber, end});
     }
     else {
        courtNumber = available[courtIndex].number;
        available[courtIndex].end = end;
     }
    courts[courtNumber].push(sorted[index])
  }
 
   return courts;
}



let intervals = [[1, 4], [4, 5], [2, 4]];

console.log(JSON.stringify(assignCourts(intervals), null, 2));
console.log('example2-----')
intervals = [[1, 4], [4, 6], [2, 4], [3, 6], [5,6]];
// after sorted: [1,4], [2,4], [3, 6], [4,6], [5,6];
console.log(JSON.stringify(assignCourts(intervals), null, 2));

