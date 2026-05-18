const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(__dirname));

app.post("/api/generate", async (req, res) => {

    try {

        const { role, level, count } = req.body;

        const database = {

            java_core: [
                {
                    question: "Explain OOPs concepts in Java.",
                    answer: "The four main OOP concepts are Encapsulation, Inheritance, Polymorphism, and Abstraction.",
                    tip: "Use real-world examples while explaining."
                },
                {
                    question: "What is JVM?",
                    answer: "JVM stands for Java Virtual Machine. It runs Java bytecode and enables platform independence.",
                    tip: "Mention JDK, JRE, and JVM differences."
                },
                {
                    question: "Difference between Array and ArrayList?",
                    answer: "Arrays have fixed size while ArrayList can grow dynamically.",
                    tip: "Mention performance and flexibility."
                },
                {
                    question: "What is Exception Handling?",
                    answer: "Exception Handling manages runtime errors using try-catch blocks.",
                    tip: "Explain checked vs unchecked exceptions."
                },
                {
                    question: "What is method overloading?",
                    answer: "Method overloading means having multiple methods with same name but different parameters.",
                    tip: "Mention compile-time polymorphism."
                }
            ],

            frontend: [
                {
                    question: "What is Flexbox in CSS?",
                    answer: "Flexbox is a CSS layout system used for responsive alignment and spacing.",
                    tip: "Explain justify-content and align-items."
                },
                {
                    question: "Difference between var, let and const?",
                    answer: "let and const are block-scoped while var is function-scoped.",
                    tip: "Mention hoisting behavior."
                },
                {
                    question: "What is DOM?",
                    answer: "DOM stands for Document Object Model. It represents webpage structure.",
                    tip: "Explain DOM manipulation using JavaScript."
                }
            ],

            react: [
                {
                    question: "What are React components?",
                    answer: "Components are reusable UI building blocks in React.",
                    tip: "Explain functional vs class components."
                },
                {
                    question: "What is useState hook?",
                    answer: "useState is a React hook used for state management.",
                    tip: "Mention re-rendering."
                }
            ],

            sql: [
                {
                    question: "What is normalization?",
                    answer: "Normalization removes redundancy and improves database structure.",
                    tip: "Explain normal forms briefly."
                },
                {
                    question: "Difference between DELETE and TRUNCATE?",
                    answer: "DELETE removes rows one by one while TRUNCATE removes all rows instantly.",
                    tip: "Mention rollback behavior."
                }
            ],

            dsa: [
                {
                    question: "What is time complexity?",
                    answer: "Time complexity measures how runtime grows with input size.",
                    tip: "Discuss Big O notation."
                },
                {
                    question: "Difference between Stack and Queue?",
                    answer: "Stack follows LIFO while Queue follows FIFO.",
                    tip: "Mention real-world examples."
                }
            ],

            system_design: [
                {
                    question: "What is scalability?",
                    answer: "Scalability is the ability of a system to handle increasing load.",
                    tip: "Explain horizontal vs vertical scaling."
                }
            ],

            devops: [
                {
                    question: "What is Git?",
                    answer: "Git is a distributed version control system.",
                    tip: "Mention commit, push, pull, and branch."
                }
            ]
        };

        let questions = database[role] || database["java_core"];

        // Shuffle questions randomly
        questions = questions.sort(() => 0.5 - Math.random());

        // Limit question count
        questions = questions.slice(0, count);

        res.json({
            questions
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            error: "Something went wrong"
        });
    }
});

app.listen(3000, () => {
    console.log("✅ Server running at http://localhost:3000");
});