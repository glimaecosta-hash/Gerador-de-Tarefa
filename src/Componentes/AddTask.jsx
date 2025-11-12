import { useState } from "react";

function AddTask({ onAddTaskSubmit }) {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");

    const handleSubmit = () => {
        // Validação
        if (!title.trim() || !description.trim()) {
            alert("Por favor, preencha todos os campos antes de adicionar a tarefa.");
            return; // <-- ESSENCIAL: BLOQUEIA a execução se a validação falhar
        }

        // 1. Adiciona a Tarefa (SÓ É CHAMADO SE A VALIDAÇÃO PASSAR)
        onAddTaskSubmit(title, description);
        
        // 2. Limpa os campos após a submissão bem-sucedida (Recomendado)
        setTitle("");
        setDescription("");
    };

    return (<div className="space-y-4 p-6 bg-sky-200 rounded-md shadow flex flex-col ">
        <input 
        type="text" 
        placeholder="Digite o Título da Tarefa" 
        className="border border-slate-300 outline-slate-400 px-4 py-2"
        value={title} 
        onChange={(event) => setTitle(event.target.value)}
        />
        
        <input 
        type="text" 
        placeholder="Digite a descrição da tarefa" 
        className="border border-slate-300 outline-slate-400 px-4 py-2"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        />
      
        {/* Chama a nova função handleSubmit */}
        <button onClick={handleSubmit} 
        className="bg-slate-500 text-white px-4 py-2 rounded-md">
            Adicionar
        </button>
    </div>
    
    );  
}

export default AddTask;