// simulator.js

import sampleGraph from "./sampleGraph.js";
import GraphReader from "./graphReader.js";

class Simulator {

    constructor() {
        this.graph = sampleGraph;
    }

    startSimulation() {

        console.log("===== Simulation Started =====");

        const reader = new GraphReader(this.graph);

        const graphData = reader.readGraph();

        console.log("Graph Data:");

        console.log(graphData);

        console.log("===== Simulation Finished =====");
    }

}

export default Simulator;