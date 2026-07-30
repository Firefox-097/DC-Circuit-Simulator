// powerCalculator.js

class PowerCalculator {

    constructor(graphData, branchCurrents, componentVoltages) {

        this.graphData = graphData;
        this.branchCurrents = branchCurrents;
        this.componentVoltages = componentVoltages;

    }

    calculate() {

        const componentPowers = [];

        this.graphData.branches.forEach(branch => {

            const currentData = this.branchCurrents.find(
                current => current.branch === branch.id
            );

            const voltageData = this.componentVoltages.find(
                voltage => voltage.component === branch.component
            );

            // Skip if data is unavailable
            if (!currentData || !voltageData) {
                return;
            }

            const power =
                voltageData.voltage * currentData.current;

            componentPowers.push({

                component: branch.component,

                power: power

            });

        });

        console.log("Component Powers:");
        console.log(componentPowers);

        return componentPowers;

    }

}

export default PowerCalculator;