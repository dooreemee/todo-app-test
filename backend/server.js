const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

let todos = [
    {
        id: 1,
        title: "Learn AWS ECS"
    },
    {
        id: 2,
        title: "Complete CloudFormation task"
    }
];


app.get("/health", (req, res) => {

    res.status(200).json({
        status: "healthy"
    });

});


app.get("/api/todos", (req, res) => {

    res.json(todos);

});


app.post("/api/todos", (req, res) => {

    const newTodo = {

        id: Date.now(),

        title: req.body.title

    };

    todos.push(newTodo);

    res.status(201).json(newTodo);

});


app.delete("/api/todos/:id", (req, res) => {

    const id = Number(req.params.id);

    todos = todos.filter(todo => todo.id !== id);

    res.json({
        message: "Todo deleted"
    });

});


app.listen(PORT, "0.0.0.0", () => {

    console.log(`Backend API running on port ${PORT}`);

});