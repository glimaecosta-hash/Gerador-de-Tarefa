import { createContext, useState, useContext } from "react";
import PropTypes from "prop-types";

// 🧩 Cria e exporta o contexto
export const TasksContext = createContext();

// 📋 Dados de exemplo iniciais
const DUMMY_TASKS = [
  {
    id: 1,
    text: "Estudar React",
    description: "Estudar o framework React.js",
    isCompleted: false,
  },
  {
    id: 2,
    text: "Fazer Exercícios",
    description: "Resolver exercícios de JavaScript",
    isCompleted: true,
  },
  {
    id: 3,
    text: "Ler um Livro",
    description: "Ler 'Clean Code'",
    isCompleted: false,
  },
];

// 🧠 Provedor de contexto (envolve o app e compartilha o estado global)
export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(DUMMY_TASKS);

  // ✅ Alterna o status de conclusão de uma tarefa
  const onTaskClick = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };

  // 🗑️ Remove uma tarefa pelo ID
  const onDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  // ➕ Adiciona uma nova tarefa
  const onAddTaskSubmit = (title, description) => {
    const maxId = tasks.reduce((max, task) => Math.max(max, task.id), 0);
    const newTask = {
      id: maxId + 1,
      text: title,
      description,
      isCompleted: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  // 🔁 Valor compartilhado via Contexto
  const contextValue = {
    tasks,
    setTasks,
    onTaskClick,
    onDeleteTask,
    onAddTaskSubmit,
  };

  return (
    <TasksContext.Provider value={contextValue}>
      {children}
    </TasksContext.Provider>
  );
}

// 📘 Validação das props
TasksProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// ⚙️ Hook personalizado para consumir o contexto
export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks deve ser usado dentro de um TasksProvider");
  }
  return context;
}
