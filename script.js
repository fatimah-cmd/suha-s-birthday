let current=1,score=0,time=15,gameTimer,spawning=false;
const messages={
cake:"Correct. Cake is not a choice. Cake is a constitutional right. 🍰",
gift:"A present! Because obviously you deserve approximately 700 of them. 🎁",
flower:"Flowers for the prettiest girl. Extremely predictable. 🌷"
};
function go(n){
 document.querySelector("#screen"+current).classList.remove("active");
 current=n;document.querySelector("#screen"+current).classList.add("active");
 window.scrollTo({top:0,behavior:"smooth"});
 if(n===2)startGame();
}
function startGame(){
 score=0;time=15;spawning=true;
 document.getElementById("score").textContent=0;
 document.getElementById("timer").textContent=time;
 document.getElementById("gameNext").classList.add("hidden");
 document.getElementById("gameHint").textContent="Click the hearts! ♡";
 const box=document.getElementById("heartGame");
 box.querySelectorAll(".heart").forEach(x=>x.remove());
 clearInterval(gameTimer);clearTimeout(window.spawnTimeout);spawnHeart();
 gameTimer=setInterval(()=>{time--;document.getElementById("timer").textContent=time;if(time<=0)endGame()},1000);
}
function spawnHeart(){
 if(!spawning)return;
 const box=document.getElementById("heartGame"),h=document.createElement("div");
 h.className="heart";h.textContent=["💗","💖","💕","💓"][Math.floor(Math.random()*4)];
 h.style.left=(8+Math.random()*82)+"%";h.style.top=(25+Math.random()*62)+"%";
 h.onclick=()=>{score++;document.getElementById("score").textContent=score;h.remove();if(score>=8)endGame(true);else window.spawnTimeout=setTimeout(spawnHeart,220)};
 box.appendChild(h);
 window.spawnTimeout=setTimeout(()=>{if(h.isConnected)h.remove();spawnHeart()},900);
}
function endGame(won=false){
 spawning=false;clearInterval(gameTimer);clearTimeout(window.spawnTimeout);
 document.querySelectorAll(".heart").forEach(x=>x.remove());
 document.getElementById("gameHint").textContent=won?"Okayyy, you actually did it. ⭐":`Time's up! You caught ${score}. Still cute.`;
 document.getElementById("gameNext").classList.remove("hidden");
}
function openLetter(){
 const env=document.getElementById("envelope");if(env.classList.contains("open"))return;
 env.classList.add("open");document.getElementById("letterHint").textContent="🥹 okay, now read it properly";
 document.getElementById("letterNext").classList.remove("hidden");
}
function choice(type){
 document.getElementById("choiceResult").textContent=messages[type];
 document.getElementById("choiceNext").classList.remove("hidden");
}
function sparkle(){
 const layer=document.getElementById("sparkles"),s=document.createElement("div");
 s.className="spark";s.textContent=["✦","♡","✧","·"][Math.floor(Math.random()*4)];
 s.style.left=Math.random()*100+"vw";s.style.fontSize=(10+Math.random()*16)+"px";
 s.style.animationDuration=(3+Math.random()*5)+"s";layer.appendChild(s);setTimeout(()=>s.remove(),8000);
}
setInterval(sparkle,420);
function celebrate(){
 document.getElementById("finalMessage").textContent="I hope you smiled at least a little. Happy birthday, Suha. ♡";
 for(let i=0;i<90;i++){
  const c=document.createElement("div");c.className="confetti";
  c.textContent=["♡","✦","🎀","✨","🌷"][Math.floor(Math.random()*5)];
  c.style.left=Math.random()*100+"vw";c.style.fontSize=(12+Math.random()*22)+"px";
  c.style.animationDelay=Math.random()*0.8+"s";document.body.appendChild(c);
  setTimeout(()=>c.remove(),3500);
 }
}
