//import node.js's built in readline module
const readline = require("node:readline");
//create input(keyboard)and output(screen)
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

//ask the user to enter a whole number
rl.question("Enter your number:",(answer)=>{
    console.log(Number(answer)%2===0?"Even":"Odd");

    //close the input connection and end the program
    rl.close();
});
