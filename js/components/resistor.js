class Resistor {
    constructor(id, resistance = 100) {
        this.id = id;
        this.type = "resistor";

        this.resistance = resistance;

        this.x = 0;
        this.y = 0;

        this.node1 = null;
        this.node2 = null;
    }
}

export default Resistor;