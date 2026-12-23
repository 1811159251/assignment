const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  color: "Blue",
  speed: 0
};

// 读取属性（点语法 . 不能丢！）
console.log(car.brand);
console.log(car.model);

// 修改已有属性的值
car.speed = 50;
car.color = "Red";
// 新增之前没有的属性
car.owner = "Sam";

// 拼接文字输出
console.log(car.owner + " drives a " + car.color + " " + car.brand + " " + car.model + ".");
console.log("Speed: " + car.speed + " km/h");
console.log(car);
