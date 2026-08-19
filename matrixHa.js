console.log("Emperical Analysis");
console.log("by Ratchapol Toopthong, 68130500822");

function matrixMultiplication(A, B) {
  let C = [];
  for (let row = 0; row < A.length; row++) {
    let rowI = [];
    for (let col = 0; col < B[0].length; col++) {
      let x = 0;
      for (let k = 0; k < B.length; k++) {
        x += A[row][k] * B[k][col];
      }
      rowI.push(x);
    }
    C.push(rowI);
  }
  return C;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { matrixMultiplication };
}
