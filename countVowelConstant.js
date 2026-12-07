// Count vowels and consonants


function countLetters(str) {
    let vowels = 0;
    let consonants = 0;

    for (const char of str.toLowerCase()) {
        if (/[a-z]/.test(char)) {
            if ("aeiou".includes(char)) vowels++;
            else consonants++;
        }
    }

    return { vowels, consonants };
}

console.log(countLetters("JavaScript"));