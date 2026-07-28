// branch.js

class Branch {

    constructor(id, from, to, component) {

        this.id = id;

        // Starting node
        this.from = from;

        // Ending node
        this.to = to;

        // Component in between
        this.component = component;
    }

}

export default Branch;