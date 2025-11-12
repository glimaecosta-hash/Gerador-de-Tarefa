// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// ✅ Importa o Provedor de Contexto
import { TasksProvider } from "./Componentes/TasksContext.jsx";

// ✅ Importa as páginas principais
import App from "./App.jsx"; // Página inicial (lista de tarefas)
import TaskPage from "./pages/TaskPage.jsx"; // Página de detalhes da tarefa
import "./index.css";

// ✅ Define as rotas da aplicação
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/task/:taskId",
    element: <TaskPage />,
  },
]);

// ✅ Renderização principal
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TasksProvider>
      <RouterProvider router={router} />
    </TasksProvider>
  </React.StrictMode>
);
