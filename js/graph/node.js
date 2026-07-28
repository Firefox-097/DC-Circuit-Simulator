// node.js

class Node {

    constructor(id) {
        this.id = id;

        // Components connected to this node
        this.connectedComponents = [];

        // Wires connected to this node
        this.connectedWires = [];
    }

    addComponent(componentId) {

    if (!this.connectedComponents.includes(componentId)) {

        this.connectedComponents.push(componentId);

    }

}

addWire(wireId) {

    if (!this.connectedWires.includes(wireId)) {

        this.connectedWires.push(wireId);

    }

}

}

export default Node;