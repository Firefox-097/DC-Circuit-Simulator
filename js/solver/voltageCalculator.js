// voltageCalculator.js

class VoltageCalculator {

    constructor(
    graphData,
    nodeIds,
    nodeVoltages,
    groundNode
) {

    this.graphData = graphData;

    this.nodeIds = nodeIds;

    this.nodeVoltages = nodeVoltages;

    this.groundNode = groundNode;

}

    calculate() {

        const componentVoltages = [];

        this.graphData.branches.forEach(branch => {

          const fromIndex =
    this.nodeIds.indexOf(branch.from);

const toIndex =
    this.nodeIds.indexOf(branch.to);

// FROM node voltage
let fromVoltage;

if (branch.from === this.groundNode) {

    fromVoltage = 0;

} else {

    fromVoltage =
        this.nodeVoltages[fromIndex];

}

// TO node voltage
let toVoltage;

if (branch.to === this.groundNode) {

    toVoltage = 0;

} else {

    toVoltage =
        this.nodeVoltages[toIndex];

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