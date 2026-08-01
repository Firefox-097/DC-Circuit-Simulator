// gaussianSolver.js

class GaussianSolver {

 constructor(matrixData) {

    console.log("Received MatrixData:");
    console.log(matrixData);

    this.matrix = matrixData.matrix;
    this.constants = matrixData.constants;
}

    solve() {

        // Create copies so original data is not modified
        let matrix = this.matrix.map(row => [...row]);
        let constants = [...this.constants];

        const n = matrix.length;

console.log("Matrix before Gaussian:");
console.table(matrix.map(row => [...row]));

console.log("Constants before Gaussian:");
console.log([...constants]);
        // Gaussian Elimination
        for (let i = 0; i < n; i++) {

            if (matrix[i][i] === 0) {
                throw new Error("Division by zero encountered.");
            }

            // Normalize the pivot row
            let pivot = matrix[i][i];

            for (let j = i; j < n; j++) {
                matrix[i][j] /= pivot;
            }

            constants[i] /= pivot;

            // Eliminate rows below
            for (let k = i + 1; k < n; k++) {

                let factor = matrix[k][i];

                for (let j = i; j < n; j++) {
                    matrix[k][j] -= factor * matrix[i][j];
                }

                constants[k] -= factor * constants[i];
            }
        }

        // Back Substitution
        let solution = new Array(n);

        for (let i = n - 1; i >= 0; i--) {

            solution[i] = constants[i];

            for (let j = i + 1; j < n; j++) {
                solution[i] -= matrix[i][j] * solution[j];
            }
        }

        console.log("Node Voltages:");
console.log(solution);

console.log("Final Matrix:");
console.table(matrix);

console.log("Final Constants:");
console.log(constants);

return solution;
    }

}

export default GaussianSolver;