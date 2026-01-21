const display = document.getElementById("display");
//results not result
const result = document.getElementById("results"); 

function appendToDisplay(input){
    //bug 
    display.value += input; 
}

function clearDisplay(){
    //bug
    display.value = ""; 
    //should be equal to zero
    result.innerHTML = 0; 
}

function calculate(){
    //display.val (.value)
    try{
        results.innerHTML = eval(display.value); 
    }
    //error should be string
    catch{
        results.innerHTML = "Error"; 
    }
}

function deleteDisplay(){
    const newDisplay = display.value;
    //length -1 was written wrong
    display.value = newDisplay.substring(0,newDisplay.length -1); 
}
