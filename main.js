// N è il parametro formale: il numero fino a cui contare
function fizzBuzz(N) {
  for (let i = 1; i <= N; i++) {
    if (i % 15 === 0) {
      console.log("fizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

// Chiamo la funzione con un argomento (qui 30)
fizzBuzz(30);