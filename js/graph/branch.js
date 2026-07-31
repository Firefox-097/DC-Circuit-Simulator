// branch.js

class Branch {

    constructor(
        id,
        from,
        to,
        component,
        type,
        value
    ) {

        this.id = id;

        // Starting node
        this.from = from;

        // Ending node
        this.to = to;

        // Component ID
        this.component = component;

        // resistor / battery / switch
        this.type = type;

        // Electrical value
        // resistor -> resistance
        // battery -> voltage
        this.value = value;

    }

}

export default Branch;