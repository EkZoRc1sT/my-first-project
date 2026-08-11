function openLetter(number){

let box=document.getElementById(
"text"+number
);


if(box.style.display==="block"){

box.style.display="none";

}

else{

box.style.display="block";

}

}





// маленькие светящиеся частицы

for(let i=0;i<50;i++){

let star=document.createElement("span");


star.className="star";


star.style.left=Math.random()*100+"%";

star.style.top=Math.random()*100+"%";


document.body.appendChild(star);

}

const envelope =
document.getElementById("envelope");


const button =
document.getElementById("openEnvelope");


const screen =
document.getElementById("envelopeScreen");


const music =
document.getElementById("loveMusic");




button.addEventListener(
"click",
async()=>{


// открываем конверт

envelope.classList.add("open");



// запускаем музыку

try{


music.volume = 0.7;


await music.play();


console.log(
"Музыка играет"
);


}

catch(error){


console.log(
"Ошибка запуска музыки:",
error
);


}




// убираем заставку


setTimeout(()=>{


screen.style.opacity="0";


screen.style.transition="1s";


setTimeout(()=>{


screen.style.display="none";


},1000);



},3500);



});