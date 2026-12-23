const readline = require('readline');
const input = readline.createInterface({input: process.stdin, output: process.stdout});
function mark(answer) {
    input.question('请输入您的成绩: ', (answer) => { 
    let n = parseInt(answer);
    if (n >= 90) {
        console.log('成绩优秀！');
    }
    else if (n >= 80) {
        console.log('成绩良好！');
    }
    else if (n >= 70) {
        console.log('成绩中等！');
    } 
    else if (n >= 60) {
        console.log('成绩及格！');
    }
    else {
        console.log('成绩不及格！');
    }
    input.close();
 })
}


console.log(mark(let answer=90));