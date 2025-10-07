var m1 = 88
var m2 = 90
var m3 = 99
var m4 = 89
var m5 = 90
var total = m1 + m2 + m3 + m4 + m5;
var percentage = total / 5;

console.log("Total", total);
console.log("Percentage", percentage);

if (percentage >= 90) {
    console.log("Grade A");
}
else if (percentage >= 80) {
    console.log("Grade B");

}
else if (percentage >= 70) {
    console.log("Grade C");
}
else if (percentage >= 60) {
    console.log("Grade D");

}
else {
    console.log("Fail");
} 
