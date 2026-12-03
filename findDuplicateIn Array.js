

function findDuplicate(arr) {
    const seen = new Set();
    const duplicates = new Set();

    for (const num of arr) {
        if (seen.has(num)) {
            duplicates.add(num);
        } else {
            seen.add(num);
        }
    }

    return [...duplicates];
}


const arr = [2, 2, 3, 4, 4, 5, 6, 5]

console.log(findDuplicate(arr))