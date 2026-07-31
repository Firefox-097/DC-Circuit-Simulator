// matrixBuilder.js

class MatrixBuilder {

    constructor(equations) {

        this.equations = equations;

    }

   buildMatrix() {

    // Get all node IDs
    const nodeIds = this.equations.map(
        equation => equation.node
    );

    // -----------------------------
// Choose reference (ground) node
// -----------------------------
const groundNode = nodeIds[0];

console.log("Ground Node:");

console.log(groundNode);

    const size = nodeIds.length;

    // Initialize conductance matrix
    const matrix = Array(size)
        .fill(0)
        .map(() => Array(size).fill(0));

    // RHS vector
    const constants = Array(size).fill(0);

    // Index of reference node
const groundIndex = nodeIds.indexOf(groundNode);

    this.equations.forEach((equation, row) => {

        // Handle resistors
        equation.terms.forEach(term => {

           const conductance = term.conductance;

            // Diagonal element
            matrix[row][row] += conductance;

            // Off-diagonal element
            const column = nodeIds.indexOf(term.neighbour);

            if (column !== -1) {

                matrix[row][column] -= conductance;

            }

        });

       // Handle battery contribution

if (equation.source) {

    constants[row] += equation.source.voltage;

}

    });

    console.log("Node Order:");
    console.log(nodeIds);

    console.log("Conductance Matrix:");
    console.log(matrix);

    console.log("Constants:");
    console.log(constants);

    // -------------------------------------
// Remove ground node from matrix
// -------------------------------------

matrix.splice(groundIndex, 1);

constants.splice(groundIndex, 1);

matrix.forEach(row => {
    row.splice(groundIndex, 1);
});

nodeIds.splice(groundIndex, 1);

 return {

    matrix,

    constants,

    nodeIds,

    groundNode

};

}

}

export default MatrixBuilder;