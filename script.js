function analyzeCode(){

let code=document.getElementById("code").value;

let score=100;

let mistakes=[];

let suggestions=[];

if(code.length<20){

score-=20;

mistakes.push("Code is too short.");

suggestions.push("Write a complete solution.");

}

if(!code.includes(";")){

score-=10;

mistakes.push("Missing semicolons.");

suggestions.push("Terminate statements properly.");

}

if(code.includes("var ")){

score-=10;

mistakes.push("Using var keyword.");

suggestions.push("Use let or const.");

}

if(code.includes("==")){

score-=10;

mistakes.push("Loose equality detected.");

suggestions.push("Use === instead.");

}

if(code.includes("console.log")){

score-=5;

mistakes.push("Debug statements found.");

suggestions.push("Remove console.log before production.");

}

if(code.includes("while(true)")){

score-=20;

mistakes.push("Possible infinite loop.");

suggestions.push("Ensure loop exit condition.");

}

if(code.includes("eval(")){

score-=20;

mistakes.push("Dangerous eval() usage.");

suggestions.push("Avoid eval for security reasons.");

}

if(code.includes("document.write")){

score-=10;

mistakes.push("document.write is outdated.");

suggestions.push("Use DOM manipulation instead.");

}

if(code.length>500){

score+=5;

}

if(score<0)
score=0;

document.getElementById("score").innerHTML=score+"/100";

let mistakeHTML="";

if(mistakes.length==0){

mistakeHTML="<li>No mistakes found 🎉</li>";

}

else{

mistakes.forEach(item=>{

mistakeHTML+=`<li>${item}</li>`;

});

}

document.getElementById("mistakes").innerHTML=mistakeHTML;

let suggestionHTML="";

if(suggestions.length==0){

suggestionHTML="<li>Excellent code quality.</li>";

}

else{

suggestions.forEach(item=>{

suggestionHTML+=`<li>${item}</li>`;

});

}

document.getElementById("suggestions").innerHTML=suggestionHTML;

}