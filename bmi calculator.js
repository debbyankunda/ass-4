let bmi = weight (height * height);
let category = "";
if (bmi < 18.5) {
    category = "underweight";
}else if ( bmi < 25 ) {
    category = "normal weight";
}else if (bmi < 30 ) {
    category = "overweight";
}else {
    category = "obese";
}
console.log('BMI: ')