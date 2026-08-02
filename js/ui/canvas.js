import { getCurrentTool } from "./toolbar.js";
import { updateProperties } from "./propertiesPanel.js";
import { drawWires } from "./wireTool.js";
const canvas = document.getElementById("circuitCanvas");

const ctx = canvas.getContext("2d");

const components = [];
const canvasState = {
    selectedComponent: null
};
canvasState.draggingCandidate=false;
canvas.addEventListener("mousedown", handleCanvasMouseDown);
function handleCanvasMouseDown(event){

const rect = canvas.getBoundingClientRect();

const scaleX = canvas.width / rect.width;
const scaleY = canvas.height / rect.height;

const mouseX = (event.clientX - rect.left) * scaleX;
const mouseY = (event.clientY - rect.top) * scaleY;
if(getCurrentTool()==="wire"){
return;
}
canvasState.selectedComponent=null;
canvasState.draggingCandidate=false;

if(getCurrentTool()==="select"||getCurrentTool()==="delete"){

for(let i=components.length-1;i>=0;i--){

const component=components[i];

if(isInsideComponent(component,mouseX,mouseY)){

canvasState.selectedComponent=component;
canvasState.draggingCandidate=true;
if(getCurrentTool()==="delete"){

const index=components.indexOf(component);

if(index!==-1){

components.splice(index,1);

canvasState.selectedComponent=null;

}

}

drawWires();
updateProperties();
return;

}

}

}

if(
getCurrentTool()==="battery"||
getCurrentTool()==="resistor"||
getCurrentTool()==="switch"
){

const tool = getCurrentTool();

components.push({

    id: Date.now(),

    type: tool,

    x: mouseX,

    y: mouseY,

    voltage: tool === "battery" ? 10 : undefined,

    resistance: tool === "resistor" ? 100 : undefined,

    terminals: {
        left: { x: mouseX - 30, y: mouseY },
        right: { x: mouseX + 30, y: mouseY }
    }

});

}
drawWires();
updateProperties();
}
function drawComponents() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    components.forEach(component => {
        if (component.type === "battery") {

           ctx.strokeStyle="#2563EB";   // Blue battery
ctx.lineWidth=3;

ctx.beginPath();
ctx.moveTo(component.x-30,component.y);
ctx.lineTo(component.x-8,component.y);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(component.x+8,component.y);
ctx.lineTo(component.x+30,component.y);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(component.x-8,component.y-18);
ctx.lineTo(component.x-8,component.y+18);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(component.x+8,component.y-28);
ctx.lineTo(component.x+8,component.y+28);
ctx.stroke();

ctx.font="16px Arial";

// Positive terminal
ctx.fillStyle="#DC2626";
ctx.fillText("+", component.x+18, component.y+5);

// Negative terminal
ctx.fillStyle="#DC2626";
ctx.fillText("-", component.x-26, component.y+5);
if(component===canvasState.selectedComponent){
ctx.strokeStyle="#F59E0B";
ctx.lineWidth=2;
ctx.strokeRect(component.x-35,component.y-32,70,64);
}
drawTerminals(component);
        }

        else if (component.type === "resistor") {

            ctx.strokeStyle="#C97A1D";
ctx.lineWidth=3;

ctx.beginPath();

ctx.moveTo(component.x-30,component.y);

ctx.lineTo(component.x-18,component.y);

ctx.lineTo(component.x-14,component.y-8);

ctx.lineTo(component.x-8,component.y+8);

ctx.lineTo(component.x-2,component.y-8);

ctx.lineTo(component.x+4,component.y+8);

ctx.lineTo(component.x+10,component.y-8);

ctx.lineTo(component.x+16,component.y+8);

ctx.lineTo(component.x+22,component.y);

ctx.lineTo(component.x+30,component.y);

ctx.stroke();
if(component===canvasState.selectedComponent){
ctx.strokeStyle="#F59E0B";
ctx.lineWidth=2;
ctx.strokeRect(component.x-35,component.y-18,70,36);
}
drawTerminals(component);
        }

        else if (component.type === "switch") {

           ctx.strokeStyle="#555555";
ctx.lineWidth=3;

ctx.beginPath();
ctx.moveTo(component.x-22,component.y);
ctx.lineTo(component.x-5,component.y);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(component.x+22,component.y);
ctx.lineTo(component.x+5,component.y);
ctx.stroke();

ctx.beginPath();
ctx.moveTo(component.x-5,component.y);
ctx.lineTo(component.x+12,component.y-12);
ctx.stroke();

ctx.beginPath();
ctx.arc(component.x-22,component.y,3,0,Math.PI*2);
ctx.stroke();

ctx.beginPath();
ctx.arc(component.x+22,component.y,3,0,Math.PI*2);
ctx.stroke();
if(component===canvasState.selectedComponent){
ctx.strokeStyle="#F59E0B";
ctx.lineWidth=2;
ctx.strokeRect(component.x-28,component.y-20,56,40);
}
drawTerminals(component);
        }

    });
}
function drawTerminals(component){



ctx.fillStyle="#ff2d2d";

ctx.beginPath();
ctx.arc(component.terminals.left.x,component.terminals.left.y,5,0,Math.PI*2);
ctx.fill();

ctx.beginPath();
ctx.arc(component.terminals.right.x,component.terminals.right.y,5,0,Math.PI*2);
ctx.fill();

}
function isInsideComponent(component,mouseX,mouseY){

switch(component.type){

case "battery":
return Math.abs(mouseX-component.x)<=45 &&
Math.abs(mouseY-component.y)<=35;

case "resistor":
return Math.abs(mouseX-component.x)<=45 &&
Math.abs(mouseY-component.y)<=25;

case "switch":
return Math.abs(mouseX-component.x)<=35 &&
Math.abs(mouseY-component.y)<=25;

default:
return false;

}

}
export { canvas,components,canvasState,drawComponents,isInsideComponent };