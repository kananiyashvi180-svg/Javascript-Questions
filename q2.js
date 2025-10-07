var units = 548;
var bill = 0;
if(units<100) {
bill=units*5 }
else if(units<200)
{
    bill=100*5+(units-100)*7
} 
else 
{
    bill=100*5+200*7+(units-100)*10
} 
console.log("Units:",units);
console.log("Total Bill:",bill);