// graphBuilder.js

import Graph from "./graph.js";
import Node from "./node.js";
import Branch from "./branch.js";

class GraphBuilder {

    constructor(components = [], wires = []) {

    this.components = components;

    this.wires = wires;

    this.graph = new Graph();

}

    buildGraph() {

    // -----------------------------
    // Add all components to graph
    // -----------------------------
    this.components.forEach(component => {
        this.graph.addComponent(component);
    });

    this.wires.forEach(wire => {
        this.graph.addWire(wire);
    });

    // -----------------------------
    // Terminal -> Node mapping
    // -----------------------------
    const terminalToNode = new Map();

    let nodeCount = 1;

    // -----------------------------
    // Create nodes from wires
    // -----------------------------
    this.wires.forEach(wire => {

        const fromKey = `${wire.from}_${wire.fromTerminal}`;
        const toKey = `${wire.to}_${wire.toTerminal}`;

        let node;

        if (terminalToNode.has(fromKey)) {

            node = terminalToNode.get(fromKey);

        }

        else if (terminalToNode.has(toKey)) {

            node = terminalToNode.get(toKey);

        }

        else {

            node = new Node(`N${nodeCount++}`);

            this.graph.addNode(node);

        }

        terminalToNode.set(fromKey, node);
        terminalToNode.set(toKey, node);

    });

    // -----------------------------
    // Create isolated nodes
    // -----------------------------
    this.components.forEach(component => {

        let terminals = [];

        switch (component.type) {

            case "battery":

                terminals = ["left", "right"];
                break;

            case "resistor":

                terminals = ["left", "right"];
                break;

            case "switch":

                terminals = ["left", "right"];
                break;

            default:

                terminals = [];

        }

        terminals.forEach(terminal => {

            const key = `${component.id}_${terminal}`;

            if (!terminalToNode.has(key)) {

                const node = new Node(`N${nodeCount++}`);

                this.graph.addNode(node);

                terminalToNode.set(key, node);

            }

        });

    });

    // -----------------------------
    // Create branches
    // -----------------------------
    this.components.forEach(component => {

        let terminal1;
        let terminal2;

        switch (component.type) {

            case "battery":

                terminal1 = "left";
                terminal2 = "right";
                break;

            case "resistor":

                terminal1 = "left";
                terminal2 = "right";
                break;

            case "switch":

                terminal1 = "left";
                terminal2 = "right";
                break;

            default:

                return;

        }

        const node1 = terminalToNode.get(
            `${component.id}_${terminal1}`
        );

        const node2 = terminalToNode.get(
            `${component.id}_${terminal2}`
        );

        node1.addComponent(component.id);
        node2.addComponent(component.id);

        console.log("Component:");
console.log(component);
        // Determine electrical value
let value = 0;

switch (component.type) {

    case "battery":
        value = component.voltage;
        break;

    case "resistor":
        value = component.resistance;
        break;

    case "switch":
        value = component.closed ? 0 : Infinity;
        break;

    default:
        value = 0;

}

const branch = new Branch(

    `B${this.graph.branches.length + 1}`,

    node1.id,

    node2.id,

    component.id,

    component.type,

    value

);

this.graph.addBranch(branch);

console.log("Branch Created:");
console.log(branch);

    });

    return this.graph;

}

}

export default GraphBuilder;