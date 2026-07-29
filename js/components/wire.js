class Wire {

    constructor(id) {

        this.id = id;

        this.type = "wire";

        // Component where wire starts
        this.from = null;

        // Terminal on that component
        this.fromTerminal = null;

        // Component where wire ends
        this.to = null;

        // Terminal on that component
        this.toTerminal = null;

    }

}

export default Wire;