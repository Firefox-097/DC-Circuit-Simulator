// voltageCalculator.js

class VoltageCalculator {

    constructor(graphData) {
        this.graphData = graphData;
    }

    calculate() {

        const battery = this.graphData.components.find(
            component => component.type === "battery"
        );

        if (!battery) {
            throw new Error("Battery not found.");
        }

        console.log("Voltage:");
        console.log(battery.voltage + " V");

        return battery.voltage;
    }

}

export default VoltageCalculator;