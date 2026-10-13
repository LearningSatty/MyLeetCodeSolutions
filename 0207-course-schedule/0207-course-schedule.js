/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {

    const graph = Array.from({
        length: numCourses
    },
    ()=>[]);

    for(let index=0; index<prerequisites.length; index++) {
        const [destination, src] = prerequisites[index];
        graph[src].push(destination);
    }

    console.log('graph after push', graph);

    let state = new Array(numCourses).fill(0);

    function dfs(node) {
        if(state[node]===1) return false;
        if(state[node]===2) return true;

        state[node] = 1;

        console.log('graph', graph, 'graphcourse', graph[node], 'course', node);
        console.log('state', state);

        for(const nextNode of graph[node]) {
            if(!dfs(nextNode)) {
                return false;
            }
        }
        state[node] = 2;
        return true;
    }


    for(let index=0; index < numCourses; index++) {
        if(state[index]===0) {
            if(!dfs(index)) {
                return false;
            }
        }
    }

    return true;
};

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna