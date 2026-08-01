import "./js/ui/toolbar.js";
import "./js/ui/canvas.js";
import "./js/ui/dragdrop.js";
import "./js/ui/wireTool.js";

import { components, canvasState } from "./js/ui/canvas.js";
import { wires, drawWires } from "./js/ui/wireTool.js";

import Simulator from "./js/solver/simulator.js";

const simulator = new Simulator();
const runBtn = document.getElementById("runBtn");

runBtn.addEventListener("click", () => {

    const result = simulator.startSimulation(
        components,
        wires
    );

    if (result.error) {
        document.getElementById("simulationOutput").innerHTML = `
            <p>${result.error}</p>
        `;
        return;
    }

   let output = "";

   output += `
<h2 style="color:#60a5fa;">
Simulation Results
</h2>
`;
// ===========================
// Node Voltages
// ===========================

output += "<h3>Node Voltages</h3>";

result.nodeVoltages.forEach((voltage, index) => {

    output += `
        <p>
            Node ${index + 1} :
            <b>${Math.abs(voltage ?? 0).toFixed(2)} V</b>
        </p>
    `;

});

// ===========================
// Branch Currents
// ===========================

output += "<hr>";
output += "<h3>Branch Currents</h3>";

result.branchCurrents.forEach((branch, index) => {

    output += `
        <p>
            Resistor ${index + 1} :
           <b>${Math.abs(branch.current ?? 0).toFixed(2)} A</b>
        </p>
    `;

});

// ===========================
// Component Voltages
// ===========================

output += "<hr>";
output += "<h3>Component Voltages</h3>";

result.componentVoltages.forEach((component, index) => {

    let name = "";

    if (index === 0)
        name = "Battery";

    else
        name = `Resistor ${index}`;

    output += `
        <p>
            ${name} :
            <b>${Math.abs(component.voltage ?? 0).toFixed(2)} V</b>
        </p>
    `;

});

// ===========================
// Component Powers
// ===========================

output += "<hr>";
output += "<h3>Component Powers</h3>";

result.componentPowers.forEach((component, index) => {

    output += `
        <p>
            Resistor ${index + 1} :
            <b>${(component.power ?? 0).toFixed(2)} W</b>
        </p>
    `;

});

document.getElementById("simulationOutput").innerHTML = output;

});
const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", () => {

    components.length = 0;

    wires.length = 0;

    canvasState.selectedComponent = null;

    canvasState.draggingCandidate = false;

    document.getElementById("propertiesContent").innerHTML =
        "<p>Select a component.</p>";

    document.getElementById("simulationOutput").innerHTML =
        "Results will appear here.";

    drawWires();

});