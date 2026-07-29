class Graph {

    constructor() {
        this.nodes = [];
        this.branches = [];
        this.components = [];
        this.wires = [];
    }

    addNode(node) {
        this.nodes.push(node);
    }

    addBranch(branch) {
        this.branches.push(branch);
    }

    addComponent(component) {
        this.components.push(component);
    }

    addWire(wire) {
        this.wires.push(wire);
    }

}

export default Graph;