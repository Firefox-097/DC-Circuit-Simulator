// kclGenerator.js

class KCLGenerator {

    constructor(graphData) {
        this.graphData = graphData;
    }

   generateEquations() {

    const equations = [];

    this.graphData.nodes.forEach(node => {

        const equation = {

            node: node.id,

            terms: [],

            constant: 0

        };

        this.graphData.branches.forEach(branch => {

            // Is this branch connected to this node?
            if (branch.from !== node.id && branch.to !== node.id) {
                return;
            }

            // Find the neighbouring node
            const neighbour =
                branch.from === node.id
                    ? branch.to
                    : branch.from;

            // Battery branch
            if (branch.type === "battery") {

    equation.source = {

        from: branch.from,

        to: branch.to,

        voltage: branch.value

    };

}

            // Resistor branch
            else if (branch.type === "resistor") {

    equation.terms.push({

        neighbour,

        resistance: branch.value,

        conductance: 1 / branch.value

    });

}

        });

        equations.push(equation);

    });

    console.log("Generated KCL Equations:");

    console.log(equations);

    return equations;

}

}

export default KCLGenerator;