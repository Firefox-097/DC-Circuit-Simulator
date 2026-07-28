// matrixBuilder.js

class MatrixBuilder {

    constructor(equation) {
        this.equation = equation;
    }

    buildMatrix() {

        const matrix = [
            [this.equation.coefficient]
        ];

        const constants = [
            this.equation.constant
        ];

        console.log("Matrix:");
        console.log(matrix);

        console.log("Constants:");
        console.log(constants);

        return {
            matrix,
            constants
        };

    }

}

export default MatrixBuilder;