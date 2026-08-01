// voltageCalculator.js

class VoltageCalculator {

    constructor(
    graphData,
    nodeIds,
    nodeVoltages,
    groundNode,
    fixedVoltageNode,
    fixedVoltage
) {

    this.graphData = graphData;

    this.nodeIds = nodeIds;

    this.nodeVoltages = nodeVoltages;

    this.groundNode = groundNode;

    this.fixedVoltageNode = fixedVoltageNode;

    this.fixedVoltage = fixedVoltage;

}

    calculate() {

        const componentVoltages = [];

        this.graphData.branches.forEach(branch => {

          const fromIndex = this.nodeIds.indexOf(branch.from);
const toIndex = this.nodeIds.indexOf(branch.to);

let fromVoltage = 0;
let toVoltage = 0;

// FROM node
if (branch.from === this.groundNode) {

    fromVoltage = 0;

}
else if (branch.from === this.fixedVoltageNode) {

    fromVoltage = this.fixedVoltage;

}
else {

    fromVoltage = this.nodeVoltages[fromIndex];

}

// TO node
if (branch.to === this.groundNode) {

    toVoltage = 0;

}
else if (branch.to === this.fixedVoltageNode) {

    toVoltage = this.fixedVoltage;

}
else {

    toVoltage = this.nodeVoltages[toIndex];

}

            const voltage =
                fromVoltage - toVoltage;

            componentVoltages.push({

                component: branch.component,

                voltage: voltage

            });

        });

        console.log("Component Voltages:");

        console.log(componentVoltages);

        return componentVoltages;

    }

}

export default VoltageCalculator;