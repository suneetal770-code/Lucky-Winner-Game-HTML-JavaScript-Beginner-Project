const name = prompt("Enter You Name:");
let luckyNum = [12,10,9,7,2,1,0];
let userNum = Math.floor(Math.random()*13);
console.log("Juwari Name:",name.toUpperCase());
console.log("Lucky Num:", userNum);
if(userNum === luckyNum[0]){
    console.log("You win 1000 rupees");
}
else if(userNum === luckyNum[1]){
    console.log("150 rupiya dega!");
}
else if(userNum === luckyNum[2]){
    console.log("2 rupiya wala chocholate");
}
else if(userNum === luckyNum[3]){
    console.log("Global ke canteen mai ek chai");
}
else if(userNum === luckyNum[4]){
    console.log("You win 3000 rupees");
}
else{
    console.log("Kuch bhi nhi");
}