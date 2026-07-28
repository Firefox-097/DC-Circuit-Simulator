import "./js/ui/toolbar.js";
import "./js/ui/canvas.js";
import "./js/ui/dragdrop.js";
import "./js/ui/wireTool.js";

import { components, canvasState } from "./js/ui/canvas.js";
import { wires, drawWires } from "./js/ui/wireTool.js";

import Simulator from "./js/solver/simulator.js";

const simulator = new Simulator();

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