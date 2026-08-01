// currentCalculator.js

class CurrentCalculator {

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

        const branchCurrents = [];

        this.graphData.branches.forEach(branch => {

            // Only resistors carry Ohm's law current
            if (branch.type !== "resistor") {

                return;

            }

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