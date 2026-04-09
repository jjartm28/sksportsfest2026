
function goTo(page){
window.location.href = page;
}

function addTeam(listId,inputId){
let ul=document.getElementById(listId);
let input=document.getElementById(inputId);
let li=document.createElement("li");
li.textContent=input.value;
ul.appendChild(li);
input.value="";
}
