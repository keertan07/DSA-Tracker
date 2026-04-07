let problems=[]// to store problems
const input=document.querySelector('input')// grab the input field from the page and store it in a variable
let button=document.querySelector("button");
let ul=document.querySelector("ul");// grab the ul element where problems will be displayed


//ADD NEW PROBLEM
button.addEventListener("click",function(){
    if(input.value==="") return;
    let problem=input.value.trim();// remove any extra spaces from the beginning and end of the input  
    let li=document.createElement("li");
    li.textContent=problem;// set the text of the li to whatever the user typed
    let deleteBtn=document.createElement("button");
    deleteBtn.textContent="Delete";
    li.appendChild(deleteBtn);
    deleteBtn.addEventListener("click",function(){
        li.remove();// remove the li from the page when delete button is clicked
        problems=problems.filter(function(p){
            return p!== problem;// create a new array that includes all problems except the one we just deleted. This updates our problems array to match what's on the page after deletion.
        });
        localStorage.setItem("problems",JSON.stringify(problems));// update localstorage
    });
    ul.appendChild(li);// place the li inside the ul so it appears on the page
    problems.push(input.value)// add the problem name to our problems array
    localStorage.setItem("problems",JSON.stringify(problems))// convert the array to a string and save it in the browser's localStorage
    input.value="";// clear the input field so user can type the next problem
})

//This runs once when the page loads. It reads from localStorage, converts back to array, and renders each saved problem on the page.
/*
|| [] means — "if what we got from localStorage is null, use an empty array instead." It prevents your app from crashing on first loa
*/


//LOAD SAVED PROBLEMS WHEN PAGE OPENS
let saved = JSON.parse(localStorage.getItem("problems")) || [];
saved.forEach(function(problem) {
    let li = document.createElement("li");
    li.textContent = problem;
    let deleteBtn=document.createElement("button");
    deleteBtn.textContent="Delete";
    li.appendChild(deleteBtn);
    deleteBtn.addEventListener("click",function(){
        li.remove();   
        problems=problems.filter(function(p){
            return p!== problem;
        });
        localStorage.setItem("problems",JSON.stringify(problems));
    });
    ul.appendChild(li);
    problems.push(problem);
});


/*
filter in one line:
It loops through your problems array and keeps only the items where the condition is true. Items where the condition is false get removed. So p !== li.textContent means — keep every problem that is NOT the one we're deleting.
*/