const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const nameList = [];

for(let i = 1; i <= 10; i++){
  rl.question("what's your name? ", (name) => {
    console.log(`welcome, ${name}`);
    nameList.push(name);
    if(nameList.length === 10){
      console.log("名单：", nameList);
      rl.close();
    }
  });
}
