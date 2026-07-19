const statusText=document.getElementById("statusText");
const tools=document.querySelectorAll(".toolbar button");
tools.forEach(button=>{
    button.addEventListener("click",()=>{

        tools.forEach(btn=>{
            btn.classList.remove("active-tool");
        });

        button.classList.add("active-tool");
        statusText.textContent="Status : "+button.textContent+" tool selected";
    });
});