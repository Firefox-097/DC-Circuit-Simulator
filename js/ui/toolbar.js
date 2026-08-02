let currentTool="select";

function getCurrentTool(){
return currentTool;
}

const statusText=document.getElementById("statusText");

const buttons={
select:document.getElementById("selectBtn"),
battery:document.getElementById("batteryBtn"),
resistor:document.getElementById("resistorBtn"),
switch:document.getElementById("switchBtn"),
wire:document.getElementById("wireBtn"),
delete:document.getElementById("deleteBtn")
};

function activateTool(tool){

currentTool=tool;

Object.values(buttons).forEach(button=>{
button.style.background="#d7bf8d";
});

buttons[tool].style.background="#a05d00";

statusText.textContent=tool.charAt(0).toUpperCase()+tool.slice(1)+" Tool Selected";

}

buttons.select.addEventListener("click",()=>activateTool("select"));
buttons.battery.addEventListener("click",()=>activateTool("battery"));
buttons.resistor.addEventListener("click",()=>activateTool("resistor"));
buttons.switch.addEventListener("click",()=>activateTool("switch"));
buttons.wire.addEventListener("click",()=>activateTool("wire"));
buttons.delete.addEventListener("click",()=>activateTool("delete"));

activateTool("select");

export{getCurrentTool};