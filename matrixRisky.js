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

// === Risky: actual 10000x10000 multiplication ===
const { performance } = require('perf_hooks');

const N = 10000;
console.warn(`\n*** WARNING: This script will allocate large matrices (~${(N*N*8/1024/1024).toFixed(1)} MB per matrix) and perform ~${Math.pow(N,3).toExponential()} scalar operations. Expect long runtime or OOM. ***\n`);

function createLargeMatrix(n, fillVal) {
  const M = new Array(n);
  for (let i = 0; i < n; i++) {
    const row = new Float64Array(n);
    if (typeof fillVal === 'function') {
      for (let j = 0; j < n; j++) row[j] = fillVal(i, j);
    } else {
      row.fill(fillVal);
    }
    M[i] = row;
  }
  return M;
}

console.log('Building matrix10000... (this may take a while)');
// Use small integers to reduce CPU cost of initialization
matrix10000 = createLargeMatrix(N, 1);

// Show memory usage before the heavy multiply
if (typeof process !== 'undefined' && process.memoryUsage) {
  const mu = process.memoryUsage();
  console.log('Memory usage before multiply:', Object.fromEntries(Object.entries(mu).map(([k,v])=>[k, (v/1024/1024).toFixed(2)+'MB'])));
}

// The timing snippet requested — unchanged
start = performance.now();
C = matrixMultiplication(matrix10000, matrix10000);
end = performance.now();

str = "10000x10000 * 10000x10000 took " + (end - start).toFixed(4) + "ms";
console.log(str);

// Show memory usage after
if (typeof process !== 'undefined' && process.memoryUsage) {
  const mu = process.memoryUsage();
  console.log('Memory usage after multiply:', Object.fromEntries(Object.entries(mu).map(([k,v])=>[k, (v/1024/1024).toFixed(2)+'MB'])));
}

console.log('\nCompleted. Note: if the process was killed or crashed, the machine ran out of memory or CPU/time limits.');
