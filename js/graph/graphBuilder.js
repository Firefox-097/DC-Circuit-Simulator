// graphBuilder.js

import Graph from "./graph.js";
import Node from "./node.js";
import Branch from "./branch.js";

class GraphBuilder {

    constructor(components = []) {

        this.components = components;

        this.graph = new Graph();

    }

    buildGraph() {

        // Add every component to graph
        this.components.forEach(component => {

            this.graph.addComponent(component);

        });

        // ---------- SAMPLE GRAPH ----------
        // This will later be replaced with automatic node detection.

        const node1 = new Node("N1");
        const node2 = new Node("N2");

        node1.addComponent("Battery1");
        node1.addComponent("R1");

        node2.addComponent("R1");

        this.graph.addNode(node1);
        this.graph.addNode(node2);

        const branch1 = new Branch(
            "B1",
            "N1",
            "N2",
            "R1"
        );

        this.graph.addBranch(branch1);

        return this.graph;

    }

}

export default GraphBuilder;