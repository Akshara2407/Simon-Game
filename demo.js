const max = prompt("Enter the max number");


const random = Math.floor(Math.random()*max)+1;
console.log(random);

let guess = prompt("Guess the number");

while(true){
    if(guess == "quite"){
        console.log("User quite");
        break;
    }
    if(guess == random){
        console.log("You are right ! congrats! random number was",random);
        break;
    }else if(guess<random)
        {
            guess = prompt("hint : Your guess was too small.Please try again");


        }
    else{
        guess = prompt("hint : Your guess was too large.Please try again.");

    }

}