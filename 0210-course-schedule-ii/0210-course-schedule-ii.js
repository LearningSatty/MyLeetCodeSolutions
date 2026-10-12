function findOrder(numCourses, prerequisites) {
    // Build adjacency list
    const graph = Array.from(
        { length: numCourses },
        () => []
    );

    console.log('adjacency list', graph);

    for (const [course, prerequisite] of prerequisites) {
        graph[prerequisite].push(course);
    }

    console.log('post adjacency list', graph);

    // 0 = unvisited
    // 1 = visiting
    // 2 = visited
    const state = new Array(numCourses).fill(0);

    const result = [];

    function dfs(course) {
        // Cycle detected
        if (state[course] === 1) {
            return false;
        }

        // Already completely processed
        if (state[course] === 2) {
            return true;
        }

        // Mark as currently being explored
        state[course] = 1;

        // Visit dependent courses
        for (const nextCourse of graph[course]) {
            if (!dfs(nextCourse)) {
                return false;
            }
        }

        // All dependencies/dependents processed
        state[course] = 2;

        result.push(course);

        return true;
    }

    for (let course = 0; course < numCourses; course++) {
        if (!dfs(course)) {
            return [];
        }
    }

    console.log('result list', result);

    return result.reverse();
}

// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna