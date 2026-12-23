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
function printReceipt() {//define the function of printReceipt
  console.log("================================================================================");
  console.log(`Small Car: ${x} x $${carPrice[0]} x ${days} days = $${x * carPrice[0] * days}`);
  console.log(`Sedan: ${y} x $${carPrice[1]} x ${days} days = $${y * carPrice[1] * days}`);
  console.log(`SUV: ${z} x $${carPrice[2]} x ${days} days = $${z * carPrice[2] * days}`);
  console.log(`Luxury Car: ${m} x $${carPrice[3]} x ${days} days = $${m * carPrice[3] * days}`);
  console.log(`Van: ${n} x $${carPrice[4]} x ${days} days = $${n * carPrice[4] * days}`);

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
  console.log("Thank you!)
  rl.close()//close the platform of asking
}

console.log("Welcome to CityDrive Car Rental!");

rl.question("How many Small Cars? ", function (ans) {
  x = Number(ans);

  rl.question("How many Sedans? ", function (ans) {
    y = Number(ans);

    rl.question("How many SUVs? ", function (ans) {
      z = Number(ans);

      rl.question("How many Luxury Cars? ", function (ans) {
        m = Number(ans);

        rl.question("How many Vans? ", function (ans) {
          n = Number(ans);

          rl.question("How many days do you want to rent? ", function (ans) {
            days = Number(ans);

            rl.question("Do you want GPS Navigation? (1=Yes,0=No): ", function (ans) {
              if (Number(ans) === 1) {
                a = 10;
              }

              rl.question("Do you want Child Seat? (1=Yes,0=No): ", function (ans) {
                if (Number(ans) === 1) {
                  b = 8;
                }

                rl.question("Do you want Insurance? (1=Yes,0=No): ", function (ans) {
                  if (Number(ans) === 1) {
                    c = 15;
                  }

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
                  function askPayment() {
                    rl.question("Enter payment amount: $", function (ans) {
                      payment = Number(ans);
                      if (payment < finalAmount) {
                        console.log("Insufficient payment, please enter again.");
                        askPayment();
                      } else {
                        change = payment - finalAmount;
                        printReceipt();
                      }
                    });
                  }
                  askPayment();
                });
              });
            });
          });
        });
      });
    });
  });
});
