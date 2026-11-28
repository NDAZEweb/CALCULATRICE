

let operation=document.getElementById("operation");
let answer=document.getElementById("answer");
function appendValue(value){
    operation.textContent+=value;
}

function clearResult(){
    operation.textContent=" ";
    answer.textContent=" ";
}
function deleteLast(){
    operation.textContent=operation.textContent.slice(0, -1);
}

function calculate(){
    try{
        answer.textContent=eval(operation.textContent);
    } catch (error) 
    {
        answer.textContent="Error";
    }
}