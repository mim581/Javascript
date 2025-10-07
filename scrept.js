let num = 23
if (num%2 ===0){
    console.log("2");
    
}
else{
    console.log("1");
    
}
//positive,negative or zero 
let num_1 = 10
if (num_1>0){
    console.log("7");
    
}
else if (num_1<0){
    console.log("2");
    
}
else{
    console.log("0");
    
}
//voting eligibility
let age=20
if (age>=18){
    console.log("ami vot dite parbo");
    
}
else{
    console.log("ami vot dite parbo na");
    
}
// Maximum Between Two Numbers
let num1 = 5
let num2 = 4
if (num1>num2){
    console.log("big");
    
}
else if (num2 > num1){
    console.log("smoll");
    
}
else{
    console.log("soman");
    
}
//Maximum Between Three Numbers
let num3 = 2
let num4 = 4
let num5 = 1
if (num3>= num4 && num3>=num5){
    console.log("enter the velu of num3");
    
}
else if (num4>=num3 && num4 >= num5){
    console.log("enter the velu of num4");
    
}
else {
    console.log("enter the velu of num5");
    
}
//  Pass or Fail
let marks= 80

if  (marks >= 40){
    console.log("pass");
    
}
else{
    console.log("Fail");
    
}
//  Grade System
let ruselt = 85

if (marks>= 80 && marks <= 100){
    console.log("A+");
    
}
else if (marks >=70 && marks <= 79){
    console.log("A");
}
else if (marks >=60 && marks <= 69){
    console.log("A-");
}
else if (marks >=50 && marks <= 59){
    console.log("B");
}
else if (marks >=40 && marks <= 49){
    console.log("c");
}
else if (marks >=33 && marks <= 39){
    console.log("d");
}
else if (marks >=32 && marks <= 1){
    console.log("F");
}
else{
    console.log("not valid");
    
}
// Simple Calculator
let Numbers = 5
let Numbers2 = 10
let operator = '+'
if (operator === "+"){
    console.log("Numbers + Numbers2");
    
}
else if (operator === "-"){
    console.log("Numbers - Numbers2");
}
else if (operator === "*"){
    console.log("Numbers * Numbers2");
}
else if (operator === "/"){
    if (num2 !== 0)
    console.log("Numbers / Numbers2");
}
    else{
        console.log("not divided");
        
    }
else {
    console.log("incorrect");
    
}
// Ticket Price Discount
let ticketPrice = 500
let age1 = 28 
let finelPrice
if (age1<10){
    finalPrice = 0;
}
else if (age1>= 10 && age1 <=17){
    finelPrice = ticketPrice * 0.5;
}
else if (age1 >= 18 && age1 <=59){
    finelPrice=ticketPrice;
}
else if (age1 >= 60){
    finelPrice = ticketPrice * 0.6;
}
else{
    console.log("invalid age1");
    
}
// Leap Year Checker

let year = 2032;
if(year % 4 === 0 && year % 100 !==0){
    console.log("not lipyear")
}
else if (year % 4 === 0 && year % 400 == 0){
    console.log("lipyear")
}
else{
    console.log("lipyear hoba na")
}