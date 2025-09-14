function message(name, currentYear, birthYear) {
    let age = currentYear - birthYear;
    return name + ", you are " + age + " years old.";
}

let name = prompt("Enter your name");
let currentYear = +prompt("Enter the current year");
let birthYear = +prompt("Enter your birth year");
message(name, currentYear, birthYear);
