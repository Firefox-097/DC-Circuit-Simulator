class Resistor {

    constructor(id, resistance) {
        this.id = id;
        this.type = "resistor";
        this.resistance = resistance;
        this.terminals = {
            left: null,
            right: null
        };
    }

}

export default Resistor;