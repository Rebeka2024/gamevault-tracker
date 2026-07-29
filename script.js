const addButton = document.getElementById("addButton");

const gameContainer = document.getElementById("gameContainer");


let games = [

{
name:"Elden Ring",
genre:"RPG",
completed:false
},

{
name:"Madden NFL",
genre:"Sports",
completed:true
}

];



function displayGames(){


gameContainer.innerHTML="";


games.forEach((game,index)=>{


let card=document.createElement("div");

card.className="card";


card.innerHTML=`

<h3>${game.name}</h3>

<p>Genre: ${game.genre}</p>

<p class="${game.completed ? "completed":""}">

${game.completed ? "✅ Completed" : "🎮 Playing"}

</p>

<button onclick="completeGame(${index})">

Change Status

</button>

`;



gameContainer.appendChild(card);


});


}




function completeGame(index){

games[index].completed = !games[index].completed;

displayGames();

}




addButton.addEventListener("click",function(){


let name=document.getElementById("gameName").value;

let genre=document.getElementById("genre").value;


if(name===""){

alert("Please enter a game name");

return;

}



games.push({

name:name,
genre:genre,
completed:false

});


displayGames();


});



displayGames();
