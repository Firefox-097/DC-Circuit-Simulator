import { canvas,canvasState,drawComponents,isInsideComponent } from "./canvas.js";
import { drawWires } from "./wireTool.js";
import { updateProperties } from "./propertiesPanel.js";
let dragging=false;
let dragOffsetX=0;
let dragOffsetY=0;

canvas.addEventListener("mousedown",startDrag);
canvas.addEventListener("mousemove",dragComponent);
window.addEventListener("mouseup",stopDrag);

function startDrag(event){

if(!canvasState.draggingCandidate) return;

const component=canvasState.selectedComponent;

if(!component) return;

const rect = canvas.getBoundingClientRect();

const scaleX = canvas.width / rect.width;
const scaleY = canvas.height / rect.height;

const mouseX = (event.clientX - rect.left) * scaleX;
const mouseY = (event.clientY - rect.top) * scaleY;

if(!isInsideComponent(component,mouseX,mouseY)) return;

dragging=true;

dragOffsetX=mouseX-component.x;
dragOffsetY=mouseY-component.y;

canvas.style.cursor="grabbing";

}

function dragComponent(event){

if(!dragging) return;

const component=canvasState.selectedComponent;

if(!component) return;

const rect=canvas.getBoundingClientRect();
const scaleX = canvas.width / rect.width;
const scaleY = canvas.height / rect.height;
component.x = (event.clientX - rect.left) * scaleX - dragOffsetX;
component.y = (event.clientY - rect.top) * scaleY - dragOffsetY;

if(component.terminals){

component.terminals.left.x=component.x-30;
component.terminals.left.y=component.y;

component.terminals.right.x=component.x+30;
component.terminals.right.y=component.y;

}

drawWires();
updateProperties();
}

function stopDrag(){

dragging=false;

canvas.style.cursor="default";

}