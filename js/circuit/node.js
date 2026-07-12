class Node {
    constructor(id) {
        this.id = id;
        this.connections = [];
    }

    addConnection(component) {
        this.connections.push(component);
    }
}

export default Node;