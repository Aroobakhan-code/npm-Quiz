
    
const readline = require("readline-sync");
const chalk = require("chalk");


console.log(chalk.blue.bold("================================"));
console.log(chalk.yellow.bold("       DIGITAL QUIZ GAME"));
console.log(chalk.blue.bold("================================"));

console.log("Welcome to our Quiz Game!");
console.log("There are 10 MCQs.");
console.log("Choose A, B, C, or D.\n");


let questions = [
    {
        question: "1. What does HTML stand for?",
        options: ["A. Hyper Text Markup Language", "B. High Text Machine Language", "C. Hyper Tool Markup Language", "D. Home Text Language"],
        answer: "A"
    },
    {
        question: "2. Which language is used for styling webpages?",
        options: ["A. HTML", "B. CSS", "C. Python", "D. Java"],
        answer: "B"
    },
    {
        question: "3. Which symbol is used for comments in JavaScript?",
        options: ["A. ##", "B. <!-- -->", "C. //", "D. **"],
        answer: "C"
    },
    {
        question: "4. Which keyword declares a variable in JavaScript?",
        options: ["A. let", "B. print", "C. show", "D. display"],
        answer: "A"
    },
    {
        question: "5. What does CSS stand for?",
        options: ["A. Computer Style Sheets", "B. Creative Style System", "C. Cascading Style Sheets", "D. Colorful Style Sheets"],
        answer: "C"
    },
    {
        question: "6. Which method displays output in the console?",
        options: ["A. console.log()", "B. console.write()", "C. print()", "D. display()"],
        answer: "A"
    },
    {
        question: "7. Which operator is used for addition?",
        options: ["A. -", "B. +", "C. *", "D. /"],
        answer: "B"
    },
    {
        question: "8. Which HTML tag is used for an image?",
        options: ["A. <p>", "B. <h1>", "C. <img>", "D. <div>"],
        answer: "C"
    },
    {
        question: "9. Which keyword is used to define a function?",
        options: ["A. function", "B. variable", "C. loop", "D. return"],
        answer: "A"
    },
    {
        question: "10. Which company developed JavaScript?",
        options: ["A. Microsoft", "B. Netscape", "C. Google", "D. Apple"],
        answer: "B"
    }
];


let score = 0;


for (let i = 0; i < questions.length; i++) {

    console.log(chalk.cyan.bold("\n" + questions[i].question));

    
    for (let j = 0; j < questions[i].options.length; j++) {
        console.log(questions[i].options[j]);
    }

    
    let userAnswer = readline.question("Enter your answer (A/B/C/D): ");

    userAnswer = userAnswer.toUpperCase();

    
    if (userAnswer === questions[i].answer) {

        console.log(chalk.green("Correct Answer!"));
        score++;

    } else {

        console.log(chalk.red("Wrong Answer!"));
        console.log(chalk.yellow("Correct Answer: " + questions[i].answer));
    }
}


console.log(chalk.blue.bold("\n================================"));
console.log(chalk.yellow.bold("          QUIZ RESULT"));
console.log(chalk.blue.bold("================================"));

console.log(chalk.cyan("Your Score: " + score + "/10"));

if (score >= 8) {

    console.log(chalk.green.bold("Excellent! Great Job!"));

} else if (score >= 5) {

    console.log(chalk.yellow.bold("Good! Keep Practicing!"));

} else {

    console.log(chalk.red.bold("Need More Practice! Try Again!"));

}

console.log(chalk.blue.bold("================================"));
console.log(chalk.magenta("Thank you for playing!"));
