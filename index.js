/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
const lengthEl=document.getElementById("length")
const volumeEl=document.getElementById("volume")
const massEl=document.getElementById("mass")

const targetEl=document.getElementById("target")

Convert.addEventListener("click", function(){
  
  let x=`${targetEl.value} meters = ${(targetEl.value* 3.281).toFixed(2)}feets | ${targetEl.value} feets = ${(targetEl.value/3.281).toFixed(2)} meters`
  lengthEl.innerHTML=x
  volumeEl.innerHTML=`${targetEl.value} Liters = ${(targetEl.value*0.264).toFixed(2)} Gallons | ${targetEl.value} Gallons =${(targetEl.value/0.264).toFixed(2)} Liters`
  
  massEl.innerHTML=`${targetEl.value} Kilogram = ${(targetEl.value*2.204 ).toFixed(2)} Pounds | ${targetEl.value} Pound =${(targetEl.value/2.204 ).toFixed(2)} Kilograms`
})