const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let namelist = [];//creat an empty array
let n=0//this iscounter,used to record how many times you ave asked

function askName() {//def
  rl.question("What is your name? ", (name) => {
    console.log(`Welcome, ${name}!`);
    console.log("We are happy you are here.");
    namelist.push(name);//the above is the code for asking for a name
    n++;//counter+1,means you ask times +1
  if (n <= 10) {
        askName(); //times <10 continue ask
      }  else {
        console.log(namelist);//>10,display list
        rl.close();//close the platform of asking
      }
  });
}

askName();
