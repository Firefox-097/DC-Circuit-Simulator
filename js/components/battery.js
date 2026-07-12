class Battery {
    constructor(id, voltage = 12) {
        this.id = id;
        this.type = "battery";

        this.voltage = voltage;

        this.x = 0;
        this.y = 0;

        this.positive = null;
        this.negative = null;
    }
}

export default Battery;