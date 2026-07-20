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
        this.connectedComponents.push(componentId);
    }

    addWire(wireId) {
        this.connectedWires.push(wireId);
    }

}

export default Node;