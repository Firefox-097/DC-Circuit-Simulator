// currentCalculator.js

class CurrentCalculator {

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

        const branchCurrents = [];

        this.graphData.branches.forEach(branch => {

            // Only resistors carry Ohm's law current
            if (branch.type !== "resistor") {

                return;

            }

           const fromIndex = this.nodeIds.indexOf(branch.from);
const toIndex = this.nodeIds.indexOf(branch.to);

// Voltage of FROM node
let fromVoltage;

if (branch.from === this.groundNode) {

    fromVoltage = 0;

} else {

    fromVoltage = this.nodeVoltages[fromIndex];

}

// Voltage of TO node
let toVoltage;

if (branch.to === this.groundNode) {

    toVoltage = 0;

} else {

    toVoltage = this.nodeVoltages[toIndex];

}

            const current =
                (fromVoltage - toVoltage) / branch.value;

            branchCurrents.push({

                branch: branch.id,

                component: branch.component,

                current: current

            });

        });

        console.log("Branch Currents:");

        console.log(branchCurrents);

        return branchCurrents;

    }

}

export default CurrentCalculator;