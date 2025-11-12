// src/pages/TaskPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../Componentes/TasksContext.jsx";

function TaskPage() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { tasks, onTaskClick } = useTasks();

  const task = tasks.find((t) => String(t.id) === String(taskId));

  if (!task) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-200">
        <div className="bg-white p-6 rounded-xl shadow-lg w-[400px] text-center">
          <h1 className="text-2xl font-bold text-slate-700 mb-4">
            Tarefa não encontrada 😕
          </h1>
          <button
            onClick={() => navigate(-1)}
            className="bg-slate-600 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-400 to-slate-600 p-6">
      <div className="bg-slate-100 rounded-xl shadow-xl w-[450px] p-6 space-y-4">
        <h1 className="text-2xl font-semibold text-center text-slate-700">
          {task.title || task.text}
        </h1>

        <p
          className={`text-center ${
            task.isCompleted ? "text-green-600" : "text-yellow-600"
          }`}
        >
          {task.isCompleted ? "✅ Concluída" : "🕒 Pendente"}
        </p>

        <div className="bg-white p-4 rounded-lg border border-slate-300 shadow-inner">
          <h2 className="font-semibold text-slate-700 mb-2">Descrição:</h2>
          <p className="text-slate-600">
            {task.description || "Sem descrição disponível."}
          </p>
        </div>

        <div className="flex justify-between mt-4">
          <button
            onClick={() => navigate(-1)}
            className="bg-slate-500 text-white px-4 py-2 rounded-lg hover:bg-slate-600 transition"
          >
            Voltar
          </button>

          <button
            onClick={() => onTaskClick(task.id)}
            className={`px-4 py-2 rounded-lg transition text-white ${
              task.isCompleted
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {task.isCompleted ? "Desmarcar" : "Concluir"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
