// Find the maximum difference between two elements
// Find the maximum profit from buying before selling.

function maxDifference(arr) {
    let min = arr[0];
    let maxProfit = -Infinity;

    for (let i = 1; i < arr.length; i++) {
        maxProfit = Math.max(maxProfit, arr[i] - min);
        min = Math.min(min, arr[i]);
    }

    return maxProfit;
}

console.log(maxDifference([7, 1, 5, 3, 6, 4]));
// 5