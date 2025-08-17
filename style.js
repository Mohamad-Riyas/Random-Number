var number = document.getElementById("num");
var para = document.getElementById("pos");
var randomNumber = Math.floor(Math.random()*10) + 1;
var score = document.getElementById("sc");
totalscore = 10
function check()
{
    var enterednumber = number.value;

    if (randomNumber == enterednumber)
    {
        console.log("Right");
        pos.textContent = "Conragulation You Are Right!";
        alert("You won the game and you got " + totalscore +" "+"marks");
    }
    else
    {
        totalscore -= 1
        score.textContent = "Your Score is: " + totalscore
        console.log("Wrong");
        pos.textContent = "Bad Luck Try To Next Step";
    }

}