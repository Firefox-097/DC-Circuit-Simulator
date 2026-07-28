// kclGenerator.js

class KCLGenerator {

    constructor(graphData) {
        this.graphData = graphData;
    }

    generateEquations() {

        const battery = this.graphData.components.find(
            component => component.type === "battery"
        );

        const resistor = this.graphData.components.find(
            component => component.type === "resistor"
        );

        if (!battery || !resistor) {
            throw new Error("Battery or Resistor not found.");
        }

        const equation = {
            coefficient: resistor.resistance,
            constant: battery.voltage
        };

        console.log("Generated Equation:");
        console.log(equation);

        return equation;
    }

}

export default KCLGenerator;