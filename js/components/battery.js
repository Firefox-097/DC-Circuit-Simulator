class Battery {

    constructor(id, voltage) {
        this.id = id;
        this.type = "battery";
        this.voltage = voltage;
        this.terminals = {
        left: null,
        right: null
      };
    }

}

export default Battery;