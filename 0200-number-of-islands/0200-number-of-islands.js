/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    let dirs = [[1,0], [0, 1], [0, -1], [-1, 0]];
    let numIslands = 0;
    for(let index=0; index < grid.length; index++) {
        for(let j=0; j < grid[0].length; j++) {
            // console.log(index, j, grid);
            if(grid[index][j]==="1") {
                
                let queue = [];
                queue.push([index, j]);
                grid[index] [j] = "0";
                numIslands++;
                while(queue.length!==0) {
                    let [x, y] = queue.shift();
                    for(const [dx, dy] of dirs) {
                        let nx = x + dx;
                        let ny = y + dy;

                        if(nx>=0 && nx < grid.length && ny>=0 && ny < grid[0].length && grid[nx][ny]=== "1") {
                            queue.push([nx,ny]);
                            grid[nx][ny] = "0";
                        }
                    }
                }
            }

        }
    }
    return numIslands;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna