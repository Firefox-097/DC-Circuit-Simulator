// graph.js

class Graph {

    constructor() {

        this.nodes = [];

        this.branches = [];

        this.components = [];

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

}

export default Graph;