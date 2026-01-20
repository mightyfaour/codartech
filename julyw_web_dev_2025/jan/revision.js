document.getElementById("heading").textContent = "Hello to javascript class!";

const text = document.getElementById("text").textContent="i miss coding from codartech";

const info = document.querySelector(".info").innerHTML="<Strong>this is info 1 updated</strong>";


// const infoAll = document.querySelectorAll(".info").innerHTML = "<em>this info is updated</em>";

// set Attribute
document.getElementById("heading").setAttribute("class", "main-heading");

document.getElementById("btn");

btn.addEventListener("click", function(){
    alert("Button has been clicked!");
});

document.getElementById("para");

para.style.color = "blue";
para.style.fontSize = "70px";
para.style.backgroundColor = "red";

const message = document.getElementById("msg");

message.classList.add("active");
message.classList.remove("active");
message.classList.toggle("active");

document.addEventListener("keydown", function(event){
    if(event.key === "Escape"){
        alert("Escape key pressed!");
}
});

// ---------------------------for the new videos--------------------------------------------
const title = document.getElementById("title");
const text1 = document.querySelector(".texting");

console.log(title.textContent);
text1.textContent = "This is a javascript Dom class2"