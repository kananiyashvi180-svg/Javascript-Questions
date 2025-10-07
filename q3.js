var income = 750000;
var tax = 0;
if (income <= 250000) {
    tax = 0;
    console.log("No tax");
} else if (income <= 500000) {
    tax = (income - 250000) * 0.05
    console.log("Tax:", tax);
} else if (income <= 1000000) {
    tax = (500000 - 250000) * 0.05 + (income - 500000) * 0.20;
    console.log("Tax:", tax);
} else {
    tax = (500000 - 250000) * 0.05 + (1000000 - 500000) * 0.20 + (income - 1000000) * 0.30;
    console.log("Tax:", tax);
}