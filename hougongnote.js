console.log("****************************");
console.log("【欢迎来到后宫笔记，写进笔记的人会变成您的性奴!】");
console.log("****************************");

const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let xingnulist =[]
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
                        rl .question('请输入您的年龄: ', checkage);
                    } else {
                        console.log("用户名或密码错误！");
                        account();
                    }
                });
            });
        }
        else if (choice ="111"){
            console.log("暗号通过。");
            rl .question('请输入您的年龄: ', checkage);

        }
        else {
            console.log("无效的选择，请输入“注册”或“登录”。");
            account();
        }
    });
}
account();



function hougongnote() {
    rl.question('【尊贵的主人，您想收服谁为后宫？】: ', (name) => {
       if (name === "肾虚了") {
        console.log(" 您的所有x奴如下："+ xingnulist);
      for (let i = 0; i < xingnulist.length; i++) {
        console.log("【性奴的名字是: ", xingnulist[i]+'】');
      }
      rl.close();
    } else {
      xingnulist.push(name);
      console.log(`【已经收服：${name}】`);
      hougongnote();
    }
  })
}
function checkage(answer) {
    let age = parseInt(answer);
    console.log(`您输入的年龄是: ${age}`);
        if (age < 18) {
            console.log('抱歉,您未满18岁。无法使用后宫笔记。');
            rl.close();
        }
        else {
            console.log('ADULT!');
            console.log("现在的后宫里有: ", xingnulist);
            hougongnote();
        }
    }

