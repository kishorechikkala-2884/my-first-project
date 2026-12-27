
function checkWord() {

    let word = document.getElementById("word").value;

    // Count only alphabetic characters
    let count = (word.match(/[a-z]/gi) || []).length;

    document.getElementById("enteredWord").innerHTML =
        "Entered Word: " + word;

    document.getElementById("count").innerHTML =
        "Alphabet Count: " + count;

    // Prime number checking
    let isPrime = count > 1;

    for (let i = 2; i <= Math.sqrt(count); i++) {
        if (count % i === 0) {
            isPrime = false;
            break;
        }
    }

    document.getElementById("prime").innerHTML =
        "Prime Number: " + (isPrime ? "YES" : "NO");

    // Even or Odd checking
    document.getElementById("evenOdd").innerHTML =
        "Number Type: " + (count % 2 === 0 ? "EVEN" : "ODD");
}
