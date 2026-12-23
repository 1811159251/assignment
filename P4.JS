const readline = require('readline');
const input = readline.createInterface({input: process.stdin, output: process.stdout});
function checkage(answer) {
    let age = parseInt(answer);
    console.log(`您输入的年龄是: ${age}`);
        if (age < 18) {
            console.log('抱歉,您未满18岁。');
            input.close();
        }
        else {
            console.log('ADULT!');
            input.close();
        }
    }
input.question('请输入您的年龄: ', checkage);