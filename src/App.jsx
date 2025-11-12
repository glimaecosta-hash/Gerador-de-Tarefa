// src/App.jsx
import AppTask from "./Componentes/AddTask.jsx";
import Tasks from "./Componentes/Tasks.jsx";
import { useTasks } from "./Componentes/TasksContext.jsx";

function App() {
  const { tasks, onTaskClick, onDeleteTask, onAddTaskSubmit } = useTasks();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-400 to-slate-600 p-4">
      <div className="bg-slate-200 rounded-xl shadow-xl w-full max-w-md p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center text-slate-700">
          Gerenciador de Tarefas
        </h1>

        {/* Campo de adição de tarefas */}
        <AppTask onAddTaskSubmit={onAddTaskSubmit} />

        {/* Lista de tarefas */}
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </div>
  );
}

export default App;
