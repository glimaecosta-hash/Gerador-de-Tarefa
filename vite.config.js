import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react"; // 👈 LINHA ESSENCIAL ADICIONADA!

export default defineConfig({
  // Certifique-se de usar o plugin do React
  plugins: [react(), tailwindcss()], // 👈 Agora 'react' está definido, e o tailwindcss também foi adicionado
});
