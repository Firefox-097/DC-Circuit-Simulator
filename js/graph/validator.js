// validator.js

class Validator {

    constructor(graph) {

        this.graph = graph;

    }

    validate() {

        if (this.graph.components.length === 0) {

            return {
                valid: false,
                message: "No components found."
            };

        }

        if (this.graph.nodes.length === 0) {

            return {
                valid: false,
                message: "No nodes found."
            };

        }

        if (this.graph.branches.length === 0) {

            return {
                valid: false,
                message: "No branches found."
            };

        }

        return {

            valid: true,

            message: "Graph is valid."

        };

    }

}

export default Validator;