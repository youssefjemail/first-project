let gt=null;//game timer we use it later to stop the game
let p=false; //playing:Tracks whether a game is currently being played (true) or no(false)
const st=document.getElementById("score");//score text from html
const tt=document.getElementById("time");//time text from html
const sb=document.getElementById("sb");//start button
const box=document.getElementById("box");//the box the circle inside
const circle=document.getElementById("circle");//the circle id
const stt=document.getElementById("status");//status text
function moveCircle(){  //function to fix the circle inside the box and move it randomly inside it
    let maxX=box.clientWidth-circle.offsetWidth;//max horizental circle can stay in(offsetwidth will ignore the css code)
    let maxY=box.clientHeight-circle.offsetHeight;//max vertical circle can stay in
    let x=Math.random()*maxX;//random horizental placing
    let y=Math.random()*maxY;//random vertical placing
    circle.style.left = x + "px";//to apply the position in pixels
    circle.style.top = y + "px";//to apply the position in pixels
}
function startGame() {  //starting game function
    score=0;
    time=20; //the time you like to prefix
    p=true;//the game is playing
    st.textContent=score;//the scoretext will recive the score we choose
    tt.textContent=time;//the timetext will recive the time we choose
    stt.textContent=""; //current status
    circle.style.display="block";//so we can make the circle visible in our game
    sb.disabled=true;//to disable the start button when we are playing
    moveCircle();//we called the function to place the circle in random place
    clearInterval(gt);//to clear any leftover timer from previous games
    gt=setInterval(function () { //starting timer
        time--;//to decrease the time by 1 each second
        tt.textContent=time;//update the screen timer
        if (time === 0) {//we check if the time is over or no
            clearInterval(gt);//to stop the count down timer when the time is over
            p=false;//the game is over
            circle.style.display = "none";//to hide the circle
            sb.disabled=false;//to reactivate the button
            stt.textContent="the Game is over!your final score is:"+score;//returns the final game score
        }
    },1000); // we typed 1000 which means 1000ms(1s)
}
circle.addEventListener("click",function () {//this eventlistner runs each time the user click the circle
    if (!p) return;//if the game isn't playing ignore clicks
    score++; //to incriment the score
    st.textContent=score;//to update the current score
    moveCircle();//to move the circle on each click
});//no loop needed cause we used the addEventlistner which works on each click
sb.addEventListener("click",startGame);//when clicking on start button the game will start
