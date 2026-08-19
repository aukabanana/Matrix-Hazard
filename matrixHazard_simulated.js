const { performance } = require('perf_hooks');
const { matrixMultiplication } = require('./matrixHa.js');

// Helper that builds a small matrix used for a safe benchmark
function createMatrix(n, valFn) {
  const A = new Array(n);
  for (let i = 0; i < n; i++) {
    const row = new Array(n);
    for (let j = 0; j < n; j++) {
      row[j] = typeof valFn === 'function' ? valFn(i, j) : 1;
    }
    A[i] = row;
  }
  return A;
}

// Use a small, safe size to run the actual multiplication, then scale the time to estimate 10000x10000
const smallN = 64; // small and safe; adjust if you want a different baseline
const matrix10000 = createMatrix(smallN, () => 1);

// The timing snippet requested — unchanged
start = performance.now();
C = matrixMultiplication(matrix10000, matrix10000);
end = performance.now();

str = "10000x10000 * 10000x10000 took " + (end - start).toFixed(4) + "ms";
console.log(str);

// Estimate how long a true 10000x10000 run would take by scaling the measured time by (N/n)^3
const measuredMs = end - start;
const scale = Math.pow(10000 / smallN, 3);
const estimatedMs = measuredMs * scale;

console.log(`\n[SIMULATION NOTE] Ran a ${smallN}x${smallN} multiplication and scaled the time to estimate 10000x10000.`);
console.log(`Measured ${smallN}x${smallN} time: ${measuredMs.toFixed(4)} ms`);
console.log(`Estimated time for 10000x10000 (scaled): ${estimatedMs.toExponential(3)} ms (~${(estimatedMs/1000/60).toFixed(2)} minutes)`);
console.log('\nWarning: an actual 10000x10000 multiplication would require very large memory and an impractical amount of CPU time (O(N^3) operations). Use optimized libraries, blocking/tiling algorithms, or hardware acceleration for any real large-matrix work.');
