// componentFactory.js

import Battery from "./battery.js";
import Resistor from "./resistor.js";
import Wire from "./wire.js";
import Switch from "./switch.js";

class ComponentFactory {

    static createComponent(type, id, value = null) {

        switch (type.toLowerCase()) {

            case "battery":
                return new Battery(id, value ?? 10);

            case "resistor":
                return new Resistor(id, value ?? 100);

            case "wire":
                return new Wire(id);

            case "switch":
                return new Switch(id);

            default:
                throw new Error(`Unknown component type: ${type}`);

        }

    }

}

export default ComponentFactory;