"use client";

import { useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");

  const findAll = async () => setTodos(await client.findAllTodos());
  const findCompleted = async () => setTodos(await client.findCompletedTodos());

  const create = async () => {
    const newTodo = await client.createTodo({ title });
    setTodos([...todos, newTodo]);
  };

  const toggleCompleted = async (todo: Todo) => {
    const updated = { ...todo, completed: !todo.completed };
    await client.updateTodo(updated);
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
  };

  const remove = async (todoId: string) => {
    await client.deleteTodo(todoId);
    setTodos(todos.filter((t) => t._id !== todoId));
  };

  return (
    <div id="wd-lab6-todos">
      <h3>Lab6 todos(Mongo CRUD)</h3>
      <div className="mb-2 flex gap-2">
        <button
          onClick={findAll}
          className="rounded bg-blue-600 px-3 py-1.5 text-white"
        >
          Find All
        </button>
        <button
          onClick={findCompleted}
          className="rounded bg-blue-600 px-3 py-1.5 text-white"
        >
          Find Completed
        </button>
      </div>
      <div className="mb-2 flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <button
          onClick={create}
          className="rounded bg-blue-600 px-3 py-1.5 text-white"
        >
          Create
        </button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleCompleted(todo)}
            />
            <span className={todo.completed ? "line-through" : ""}>
              {todo.title}
            </span>
            <button onClick={() => remove(todo._id)} className="text-red-600">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
