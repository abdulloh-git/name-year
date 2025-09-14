function getName() {
    let userName = prompt("Enter your name");
    return userName;
}
function getBirthYear() {
    let userBirthYear = prompt("Enter the year you were born");
    return userBirthYear;
}
function getCurrentYear() {
    let userCurrentYear = prompt("Enter the current year");
    return userCurrentYear;
}

alert("Your name is " + getName() + ", you are " + (getCurrentYear()  - getBirthYear()) + " years old.")
