// graphTest.js

import ComponentFactory from "../components/componentFactory.js";
import GraphBuilder from "./graphBuilder.js";
import Validator from "./validator.js";

const battery = ComponentFactory.createComponent("battery", "Battery1", 10);
const resistor = ComponentFactory.createComponent("resistor", "R1", 100);

const components = [
    battery,
    resistor
];

const wires = [];

const builder = new GraphBuilder(components, wires);

const graph = builder.buildGraph();

console.log("Generated Graph:");

console.log(graph);

const validator = new Validator(graph);

console.log(validator.validate());