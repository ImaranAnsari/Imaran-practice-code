
function reverseString(str) {

    let result = "";

    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }

    return result;
}

// console.log(reverseString("hello"))


function palindromeCheck(str) {

    const result = reverseString(str)

    if (str === result) {
        return "String is palindrome"
    } else {
        return "String is not palindrome"
    }

}

console.log(palindromeCheck("oppo"))