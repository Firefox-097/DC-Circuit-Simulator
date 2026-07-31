class Battery {

    constructor(id, voltage) {

        this.id = id;
        this.type = "battery";

        this.voltage = voltage;

        // Left terminal is positive
        this.positiveTerminal = "left";

        // Right terminal is negative
        this.negativeTerminal = "right";

        this.terminals = {
            left: null,
            right: null
        };

    }

}

export default Battery;