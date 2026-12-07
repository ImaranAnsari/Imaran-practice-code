// Find all pairs whose sum equals a target


function findPairs(arr, target) {
    const seen = new Set();
    const result = [];

    for (const num of arr) {
        const diff = target - num;

        if (seen.has(diff)) {
            result.push([diff, num]);
        }

        seen.add(num);
    }

    return result;
}

console.log(findPairs([2, 4, 3, 5, 7, 8], 10));
// [[2, 8], [3, 7]]