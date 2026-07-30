// simulator.js

import GraphBuilder from "../graph/graphBuilder.js";
import GraphReader from "./graphReader.js";
import KCLGenerator from "./kclGenerator.js";
import MatrixBuilder from "./matrixBuilder.js";
import GaussianSolver from "./gaussianSolver.js";
import CurrentCalculator from "./currentCalculator.js";
import VoltageCalculator from "./voltageCalculator.js";
import PowerCalculator from "./powerCalculator.js";

class Simulator {
    startSimulation(components, wires) {
        if (components.length === 0) {
    return {
        error: "Circuit is empty"
    };
}

const builder = new GraphBuilder(
    components,
    wires
);

const graph = builder.buildGraph();
        console.log("===== Simulation Started =====");

        // Step 1: Read the graph
        const reader = new GraphReader(graph);
        const graphData = reader.readGraph();
        console.log("Battery Object:", graphData.components.find(c => c.type === "battery"));
console.log("Resistor Object:", graphData.components.find(c => c.type === "resistor"));
const battery = graphData.components.find(
    component => component.type === "battery"
);

const resistor = graphData.components.find(
    component => component.type === "resistor"
);

if (!battery) {
    return {
        error: "Battery not found"
    };
}

if (!resistor) {
    return {
        error: "Resistor not found"
    };
}
        console.log("Graph Data:");
        console.log(graphData);

        // Step 2: Generate KCL Equations
        const kclGenerator = new KCLGenerator(graphData);
        const equations = kclGenerator.generateEquations();

        console.log("KCL Equations:");
        console.log(equations);

        // Step 3: Build Matrix
        const matrixBuilder = new MatrixBuilder(equations);
        const matrixData = matrixBuilder.buildMatrix();

        console.log("Matrix Data:");
        console.log(matrixData);

        // Step 4: Solve using Gaussian Elimination
        const gaussianSolver = new GaussianSolver(matrixData);
        const current = gaussianSolver.solve();

        // Step 5: Calculate Current
        const currentCalculator = new CurrentCalculator(current);
        const finalCurrent = currentCalculator.calculate();

        // Step 6: Calculate Voltage
        const voltageCalculator = new VoltageCalculator(graphData);
        const voltage = voltageCalculator.calculate();

        // Step 7: Calculate Power
        const powerCalculator = new PowerCalculator(voltage, finalCurrent);
        const power = powerCalculator.calculate();

        console.log("==============================");
        console.log("Simulation Results");
        console.log("==============================");
        console.log("Current :", finalCurrent, "A");
        console.log("Voltage :", voltage, "V");
        console.log("Power   :", power, "W");

        console.log("===== Simulation Finished =====");

        // Return results for the UI
        return {
            resistance: resistor.resistance,

            current: finalCurrent,
            voltage: voltage,
            power: power
        };
    }

}

export default Simulator;