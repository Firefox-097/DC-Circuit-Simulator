import { canvasState } from "./canvas.js";

const propertiesContent = document.getElementById("propertiesContent");

function updateProperties() {

    const component = canvasState.selectedComponent;

    if (!component) {

        propertiesContent.innerHTML = "<p>Select a component.</p>";

        return;

    }

    let html = "";

    html += `<p><b>Type:</b> ${component.type}</p>`;

    html += `<p><b>ID:</b> ${component.id}</p>`;

    html += `<p><b>X:</b> ${Math.round(component.x)}</p>`;

    html += `<p><b>Y:</b> ${Math.round(component.y)}</p>`;

    // ------------------------
    // Battery
    // ------------------------

    if (component.type === "battery") {

        html += `
        <hr>

        <label><b>Voltage (V)</b></label>

        <input
            id="batteryVoltage"
            type="number"
            min="1"
            max="100"
            value="${component.voltage}"
            style="width:100%;padding:8px;margin-top:5px;"
        >

        <br><br>

        <label><b>Voltage Sweep</b></label>

        <input
            id="batterySlider"
            type="range"
            min="1"
            max="100"
            value="${component.voltage}"
            style="width:100%;"
        >
        `;

    }

    // ------------------------
    // Resistor
    // ------------------------

    if (component.type === "resistor") {

        html += `
        <hr>

        <label><b>Resistance (Ω)</b></label>

        <input
            id="resistanceInput"
            type="number"
            min="1"
            value="${component.resistance}"
            style="width:100%;padding:8px;margin-top:5px;"
        >
        `;

    }

    if (component.type === "switch") {

        html += `<p><b>Status:</b> Open</p>`;

    }

    propertiesContent.innerHTML = html;

    // ============================
    // Battery Events
    // ============================

    if (component.type === "battery") {

        const voltageInput =
            document.getElementById("batteryVoltage");

        const slider =
            document.getElementById("batterySlider");

        voltageInput.addEventListener("input", () => {

            component.voltage =
                Number(voltageInput.value);

            slider.value =
                voltageInput.value;

        });

        slider.addEventListener("input", () => {

            component.voltage =
                Number(slider.value);

            voltageInput.value =
                slider.value;

        });

    }

    // ============================
    // Resistor Events
    // ============================

    if (component.type === "resistor") {

        const resistanceInput =
            document.getElementById("resistanceInput");

        resistanceInput.addEventListener("input", () => {

            component.resistance =
                Number(resistanceInput.value);

        });

    }

}

export { updateProperties };