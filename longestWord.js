// Find the longest word in a sentence
function longestWord(str) {
    return str.split(/\s+/).reduce(
        (longest, word) =>
            word.length > longest.length ? word : longest,
        ""
    );
}

console.log(longestWord("I am a MERN stack developer"));
// developer