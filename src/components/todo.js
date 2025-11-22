import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleTask,deleteTask,addTask } from './redux/redux'

function Todo() {
    const tasks = useSelector(state=>state.todo)
    const [text, setText] = useState("");
    const dispatch = useDispatch()
    const undoneTasks = tasks.filter((t) => t.done === false);
    const handleSubmit = (event)  => {
    event.preventDefault();

    dispatch(addTask(text))

    setText("");
  };
  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6 bg-gray-50 rounded-xl shadow-lg">
  {/* Compteur de tâches */}
  <div className="undoneTasks px-4 py-2 bg-blue-100 text-blue-800 rounded-lg inline-block font-semibold">
    Nombre de tâches non terminées : {undoneTasks.length}
  </div>

  {/* Liste des tâches */}
  <div className="taskList space-y-3">
    {tasks.map((task) => (
      <div
        key={task.id}
        className="flex items-center p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow duration-200 border border-gray-200"
      >
        <label
          id={task.id}
          className="flex items-center space-x-3 flex-grow cursor-pointer"
        >
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => dispatch(toggleTask(task.id))}
            className="h-5 w-5 text-blue-500 rounded focus:ring-blue-400"
          />
          <span
            className={`flex-grow ${
              task.done
                ? "line-through text-gray-400"
                : "text-gray-700 font-medium"
            }`}
          >
            {task.text}
          </span>
        </label>

        {/* Bouton de suppression */}
        <button
          onClick={() => dispatch(deleteTask(task.id))}
          className="p-2 ml-4 text-red-500 hover:bg-red-100 rounded-full transition-colors duration-200"
          title="Supprimer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    ))}
  </div>

  {/* Formulaire d'ajout */}
  <div className="AddNewTask">
    <form onSubmit={handleSubmit}>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Ajouter une tâche"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-grow p-3 border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors duration-200"
        />
        <button
          type="submit"
          disabled={!text.trim()} // Désactivé si le champ est vide ou ne contient que des espaces
          className={`px-6 py-3 rounded-lg focus:ring-2 transition-colors duration-200 ${
            text.trim()
              ? "bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-300 cursor-pointer"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Ajouter
        </button>
      </div>
    </form>
  </div>
</div>
  )
}

export default Todo