const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
let users = [];
function account() {
    console.log("注册还是登录？");
    rl.question('请输入您的选择（注册/登录）: ', (choice) => {
        if (choice === "注册") {
            rl.question('请输入用户名: ', (username) => {
                rl.question('请输入密码: ', (password) => {
                    console.log(`注册成功！用户名: ${username}, 密码: ${password}`);
                    users.push({ username, password });
                    account();
                });
            }); 
        }
        else if (choice === "登录") {
            rl.question('请输入用户名: ', (username) => {
                rl.question('请输入密码: ', (password) => {
                    if (users.some(user => user.username === username && user.password === password)) {
                        console.log(`登录成功！欢迎回来，${username}！`);
                        rl.close();
                    } else {
                        console.log("用户名或密码错误！");
                        account();
                    }
                });
            });
        }
        else {
            console.log("无效的选择，请输入“注册”或“登录”。");
            account();
        }
    });
}
account();