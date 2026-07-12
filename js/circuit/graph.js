class Graph {
    constructor() {
        this.nodes = [];
        this.components = [];
    }

    addNode(node) {
        this.nodes.push(node);
    }

    addComponent(component) {
        this.components.push(component);
    }
}

export default Graph;