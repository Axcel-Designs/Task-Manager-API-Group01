require("dotenv").config();
const express = require("express");

const app = express();
const port = process.env.PORT;
app.use(express.json());

let todoData = [
  { id: 100, title: 201, description: "Physics", status: "pending" },
  { id: 101, title: 202, description: "Mathematics", status: "pending" },
  { id: 102, title: 203, description: "Chemistry", status: "pending" },
  { id: 103, title: 204, description: "Computer Science", status: "completed" },
  { id: 104, title: 205, description: "Economics", status: "completed" },
  { id: 105, title: 206, description: "Biology", status: "pending" },
  { id: 106, title: 207, description: "Mechanical", status: "pending" },
  { id: 107, title: 208, description: "Civil Engineering", status: "pending" },
  { id: 108, title: 209, description: "History", status: "completed" },
  { id: 109, title: 210, description: "Philosophy", status: "completed" },
  { id: 110, title: 211, description: "Electrical", status: "pending" },
];

app.get("/", (req, res) => {
  res.status(200).json(todoData);
});

app.get("/pending", (req, res) => {
  const pending = todoData.filter((item) => item.status === "pending");
  res.status(200).json(pending);
});
app.get("/completed", (req, res) => {
  const completed = todoData.filter((item) => item.status === "completed");
  res.status(200).json(completed);
});

app.get("/:id", (req, res) => {
  const id = req.params.id;
  const index = todoData.findIndex((item) => item.id === parseInt(id));
  if (!todoData[index]) {
    res.status(404).json({ message: "not available or couldnt get" });
  }
  res.status(200).json(todoData[index]);
});

app.post("/", (req, res) => {
  const { title, description, status } = req.body;
  const newTodo = {
    id: todoData.length === 0 ? 1 : todoData[todoData.length - 1].id + 1,
    title,
    description,
    status,
  };
  todoData.push(newTodo);
  res.status(200).json(todoData);
});

app.patch("/:id", (req, res) => {
  const id = req.params.id;
  const { title, description, status } = req.body;

  const index = todoData.findIndex((item) => (item.id = parseInt(id)));

  if (!todoData[index]) {
    res.status(404).json({ message: "not available" });
  }

  todoData[index] = {
    ...todoData[index],
    title: title || todoData[index].title,
    description: description || todoData[index].description,
    status: status || todoData[index].status,
  };
  res.status(200).json(todoData[index]);
});

app.delete("/:id", (req, res) => {
  const id = req.params.id;

  const index = todoData.findIndex((item) => (item.id = parseInt(id)));

  if (!todoData[index]) {
    res.status(404).json({ message: "not available" });
  }
  todoData.splice(index, 1);
  res.status(200).json({ message: "sucess in deleting" }).send();
});

app.listen(port, () => {
  console.log(`listening to sever ${port}`);
});
