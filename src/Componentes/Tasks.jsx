// src/Componentes/Tasks.jsx
import { useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

function Tasks({ tasks = [], onTaskClick, onDeleteTask }) {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-100 rounded-xl shadow-inner p-4 space-y-3">
      {tasks.length === 0 ? (
        <p className="text-center text-slate-500">
          Nenhuma tarefa cadastrada.
        </p>
      ) : (
        tasks.map((task) => {
          const title = task.title ?? task.text;
          return (
            <div
              key={task.id}
              className="flex items-center justify-between bg-slate-200 rounded-lg p-2 hover:bg-slate-300 transition"
            >
              <div
                className={`flex-1 text-slate-700 text-sm cursor-pointer ${
                  task.isCompleted
                    ? "line-through text-slate-400"
                    : "hover:text-slate-900"
                }`}
                onClick={() => onTaskClick(task.id)}
              >
                {title}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => navigate(`/task/${task.id}`)}
                  className="bg-slate-500 text-white rounded-md px-2 py-1 hover:bg-slate-600 transition"
                  title="Ver detalhes"
                >
                  ➜
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteTask(task.id)}
                  className="bg-red-500 text-white rounded-md px-2 py-1 hover:bg-red-600 transition"
                  title="Excluir tarefa"
                >
                  🗑️
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default Tasks;

Tasks.propTypes = {
  tasks: PropTypes.array,
  onTaskClick: PropTypes.func,
  onDeleteTask: PropTypes.func,
};

