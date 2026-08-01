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

        // -----------------------------
        // Find battery-connected node
        // -----------------------------
        let fixedVoltageNode = null;
        let fixedVoltage = 0;

        this.equations.forEach(equation => {

            if (equation.source) {

                if (equation.source.from === groundNode) {

                    fixedVoltageNode = equation.source.to;
                    fixedVoltage = equation.source.voltage;

                }

            }

        });

        console.log("Fixed Voltage Node:");
        console.log(fixedVoltageNode);

        console.log("Fixed Voltage:");
        console.log(fixedVoltage);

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

           // Move known voltage contribution to RHS
equation.terms.forEach(term => {

    if (term.neighbour === fixedVoltageNode) {

        constants[row] +=
            term.conductance * fixedVoltage;

    }

});

        });

        console.log("Node Order:");
        console.log(nodeIds);

        console.log("Conductance Matrix:");
        console.log(matrix);

        console.log("Constants:");
        console.log(constants);

        // -------------------------------------
        // Remove ground node
        // -------------------------------------

        matrix.splice(groundIndex, 1);

        constants.splice(groundIndex, 1);

        matrix.forEach(row => {
            row.splice(groundIndex, 1);
        });

        nodeIds.splice(groundIndex, 1);

        // -------------------------------------
        // Find fixed node again
        // -------------------------------------

        const fixedIndex = nodeIds.indexOf(fixedVoltageNode);

        // -------------------------------------
        // Remove fixed voltage node
        // -------------------------------------

        if (fixedIndex !== -1) {

            matrix.splice(fixedIndex, 1);

            constants.splice(fixedIndex, 1);

            matrix.forEach(row => {
                row.splice(fixedIndex, 1);
            });

            nodeIds.splice(fixedIndex, 1);

        }

        return {

    matrix,

    constants,

    nodeIds,

    groundNode,

    fixedVoltageNode,

    fixedVoltage

};

    }

}

export default MatrixBuilder;