class Battery {

    constructor(id, voltage) {
        this.id = id;
        this.type = "battery";
        this.voltage = voltage;
        this.terminals = {
            positive: null,
            negative: null
        };
    }

}

export default Battery;