import { getCurrentTool } from "./toolbar.js";
import { components, drawComponents } from "./canvas.js";
const canvas = document.getElementById("circuitCanvas");
const wires = [];
let firstComponent = null;
canvas.addEventListener("click", handleWireTool);
function handleWireTool(event){
if(getCurrentTool()!=="wire") return;
const rect=canvas.getBoundingClientRect();
const mouseX=event.clientX-rect.left;
const mouseY=event.clientY-rect.top;
for(const component of components){
const left=component.terminals.left;
const right=component.terminals.right;
const leftDistance=Math.hypot(mouseX-left.x,mouseY-left.y);
const rightDistance=Math.hypot(mouseX-right.x,mouseY-right.y);
if(leftDistance<=20||rightDistance<=20){
if(firstComponent===null){
firstComponent={
component,
terminal:leftDistance<rightDistance?"left":"right"
};
}else{
if(firstComponent.component.id===component.id){
firstComponent=null;
return;
}
wires.push({
from:firstComponent.component.id,
fromTerminal:firstComponent.terminal,
to:component.id,
toTerminal:leftDistance<rightDistance?"left":"right"
});
firstComponent=null;
drawWires();
}
break;
}
}
}
function drawWires(){

const ctx=canvas.getContext("2d");

drawComponents();

ctx.strokeStyle = "#D81B60";
ctx.lineWidth=3;

wires.forEach(wire=>{

const fromComponent=components.find(component=>component.id===wire.from);

const toComponent=components.find(component=>component.id===wire.to);

if(!fromComponent||!toComponent) return;

const fromTerminal=fromComponent.terminals[wire.fromTerminal];

const toTerminal=toComponent.terminals[wire.toTerminal];

ctx.beginPath();

ctx.moveTo(fromTerminal.x,fromTerminal.y);

ctx.lineTo(toTerminal.x,toTerminal.y);

ctx.stroke();

});

}
export { wires, drawWires };