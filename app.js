let gameSeq=[];
let userSeq=[];
let level=0;
let started=false;
let h2=document.querySelector("h2");
let btns=["yellow","red","purple","green"];

//01
document.addEventListener("keypress", function(){
    if(started== false){
        console.log("Game started");
        started = true;

        levelUp();
    }
});

//03
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

// function userFlash(btn){
//     btn.classList.add("userFlash");
//     setTimeout(function(){
//         btn.classList.remove("userFlash");
//     },250);
// }

//02
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    //random btn choose
    let randIdx = Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);
    console.log(gameSeq);
    let randBtn =document.querySelector(`.${randColor}`);
    btnFlash(randBtn);
}

//05
function checkAns(idx){
    // console.log(`current level ${level}`);
    // let idx =level-1;
    if(gameSeq[idx]===userSeq[idx]){
        if(gameSeq.length== userSeq.length){
            setTimeout(levelUp,1000);
        }
        
    }else{
        h2.innerHTML=`Game over! Your score <b> ${level}</b>  <br> Press any key to start again.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },250);
        reset();
    }
}

//04
function btnPress(){
    // console.log("Button pressed");
    let btn = this;
    btnFlash(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    // console.log(userSeq);

    checkAns(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

//06

function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level =0;
}