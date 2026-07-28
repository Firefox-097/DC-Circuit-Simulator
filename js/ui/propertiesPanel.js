import { canvasState } from "./canvas.js";

const propertiesContent=document.getElementById("propertiesContent");

function updateProperties(){

const component=canvasState.selectedComponent;

if(!component){

propertiesContent.innerHTML="<p>Select a component.</p>";
return;

}

let html="";

html+="<p><b>Type:</b> "+component.type+"</p>";
html+="<p><b>ID:</b> "+component.id+"</p>";
html+="<p><b>X:</b> "+Math.round(component.x)+"</p>";
html+="<p><b>Y:</b> "+Math.round(component.y)+"</p>";

if(component.type==="battery"){
html+="<p><b>Voltage:</b> 12 V</p>";
}

if(component.type==="resistor"){
html+="<p><b>Resistance:</b> 100 Ω</p>";
}

if(component.type==="switch"){
html+="<p><b>Status:</b> Open</p>";
}

propertiesContent.innerHTML=html;

}

export{updateProperties};