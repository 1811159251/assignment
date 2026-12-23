const readline = require('readline');
const input = readline.createInterface({input: process.stdin, output: process.stdout});
function checkn(answer) {
    let n = parseInt(answer);
    console.log(`您输入的数字是: ${n}`);
        if (n % 2 === 0) {
            console.log('这是一个偶数。');
            input.close();
        }
        else {
            console.log('这是一个奇数。');
            input.close();
        }
    }
input.question('请输入您的数字: ', checkn);