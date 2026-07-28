// powerCalculator.js

class PowerCalculator {

    constructor(voltage, current) {
        this.voltage = voltage;
        this.current = current;
    }

    calculate() {

        const power = this.voltage * this.current;

        console.log("Power:");
        console.log(power + " W");

        return power;

    }

}

export default PowerCalculator;