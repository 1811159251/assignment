const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// array stores the price of each car type
const carPrice = [45, 60, 85, 120, 100];

// quantities and fees
let x = 0;
let y = 0;
let z = 0;
let m = 0;
let n = 0;
let days = 0;
let a = 0; // GPS fee
let b = 0; // Child Seat fee
let c = 0; // Insurance fee
let vehicleSubtotal = 0;
let serviceTotal = 0;
let discount = 0;
let finalAmount = 0;
let payment = 0;
let change = 0;

// show the receipt
function printReceipt() {
  console.log("============================");
  console.log(`Small Car: ${x} × ${carPrice[0]} × ${days} days = $${x * carPrice[0] * days}`);
  console.log(`Sedan: ${y} × ${carPrice[1]} × ${days} days = $${y * carPrice[1] * days}`);
  console.log(`SUV: ${z} × ${carPrice[2]} × ${days} days = $${z * carPrice[2] * days}`);
  console.log(`Luxury Car: ${m} × ${carPrice[3]} × ${days} days = $${m * carPrice[3] * days}`);
  console.log(`Van: ${n} × ${carPrice[4]} × ${days} days = $${n * carPrice[4] * days}`);
  console.log("Additional Services:");
  console.log(`GPS Navigation: $${a}`);
  console.log(`Child Seat: $${b}`);
  console.log(`Insurance: $${c}`);
  console.log(`Vehicle rental total: $${vehicleSubtotal}`);
  console.log(`Additional services: $${serviceTotal}`);
  console.log(`Discount: $${discount}`);
  console.log(`Final amount: $${finalAmount}`);
  console.log(`Payment received: $${payment}`);
  console.log(`Change: $${change}`);
  console.log("Thank you!");
  rl.close(); // close the platform of asking
}

console.log("Welcome to CityDrive Car Rental!");

// quantity and days: only accept numbers, otherwise ask again
rl.question("How many Small Cars? ", function askCar1(ans) {
  x = Number(ans);
  if (isNaN(x)) {
    console.log("Invalid input! Please enter a number.");
    return askCar1();
  }
  rl.question("How many Sedans? ", function askCar2(ans) {
    y = Number(ans);
    if (isNaN(y)) {
      console.log("Invalid input! Please enter a number.");
      return askCar2();
    }
    rl.question("How many SUVs? ", function askCar3(ans) {
      z = Number(ans);
      if (isNaN(z)) {
        console.log("Invalid input! Please enter a number.");
        return askCar3();
      }
      rl.question("How many Luxury Cars? ", function askCar4(ans) {
        m = Number(ans);
        if (isNaN(m)) {
          console.log("Invalid input! Please enter a number.");
          return askCar4();
        }
        rl.question("How many Vans? ", function askCar5(ans) {
          n = Number(ans);
          if (isNaN(n)) {
            console.log("Invalid input! Please enter a number.");
            return askCar5();
          }
          rl.question("How many days do you want to rent? ", function askDays(ans) {
            days = Number(ans);
            if (isNaN(days)) {
              console.log("Invalid input! Please enter a number.");
              return askDays();
            }

            // GPS: only accept 1 or 0, otherwise ask again
            rl.question("Do you want GPS Navigation? (1=Yes,0=No): ", function askGps(ans) {
              let num = Number(ans);
              if (num !== 1 && num !== 0) {
                console.log("Invalid input! Please enter only 1 or 0.");
                return askGps();
              }
              a = num === 1 ? 10 : 0;

              // Child Seat: only accept 1 or 0, otherwise ask again
              rl.question("Do you want Child Seat? (1=Yes,0=No): ", function askChild(ans) {
                let num2 = Number(ans);
                if (num2 !== 1 && num2 !== 0) {
                  console.log("Invalid input! Please enter only 1 or 0.");
                  return askChild();
                }
                b = num2 === 1 ? 8 : 0;

                // Insurance: only accept 1 or 0, otherwise ask again
                rl.question("Do you want Insurance? (1=Yes,0=No): ", function askIns(ans) {
                  let num3 = Number(ans);
                  if (num3 !== 1 && num3 !== 0) {
                    console.log("Invalid input! Please enter only 1 or 0.");
                    return askIns();
                  }
                  c = num3 === 1 ? 15 : 0;

                  // calculate vehicle subtotal
                  vehicleSubtotal =
                    x * carPrice[0] * days +
                    y * carPrice[1] * days +
                    z * carPrice[2] * days +
                    m * carPrice[3] * days +
                    n * carPrice[4] * days;

                  // apply discount rule
                  if (vehicleSubtotal >= 300) {
                    discount = 30;
                  }
                  serviceTotal = a + b + c;
                  finalAmount = vehicleSubtotal + serviceTotal - discount;

                  // keep asking for payment
                  rl.question("Enter payment amount: $", function askPay(ans) {
                    payment = Number(ans);
                    if (payment < finalAmount) {
                      console.log("Insufficient payment, please enter again.");
                      return askPay();
                    }
                    change = payment - finalAmount;
                    printReceipt();
                  });
                });
              });
            });
          });
        });
      });
    });
  });
});
