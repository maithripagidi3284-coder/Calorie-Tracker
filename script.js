let total=0;
function addFood(){
    let food=document.getElementById("foodName").value.toLowerCase();
    let calories=0;
    if(food==="apple") calories=95;
    else if(food==="banana") calories=105;
    else if(food==="rice") calories=200;
    else if(food==="egg") calories=70;
    else if(food==="milk") calories=150;
else{
    alert("Dear the enterd Food is not in our List!!");
    return;
}
total+=calories;
let list=document.getElementById("foodlist");
list.innerHTML+=`<li>${food}-${calories} Kcal</li>`;
document.getElementById("total").innerText = total;
document.getElementById("foodName").value="";
}