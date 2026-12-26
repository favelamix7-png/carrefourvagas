import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
// Valores públicos (chave publicável) usados quando a hospedagem não define as variáveis VITE_*
const fallback = (name: string, value: string) =>
  JSON.stringify(process.env[name] || value);

export default defineConfig(({ mode }) => ({
  define: {
    "import.meta.env.VITE_SUPABASE_URL": fallback("VITE_SUPABASE_URL", "https://andofwjrherwgzufmvyc.supabase.co"),
    "import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY": fallback("VITE_SUPABASE_PUBLISHABLE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFuZG9md2pyaGVyd2d6dWZtdnljIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4ODQwNTcsImV4cCI6MjA5MTQ2MDA1N30.1Hvw2HnO2pbzqodAVTtddckqA-iWP-LHm7akikOljac"),
    "import.meta.env.VITE_SUPABASE_PROJECT_ID": fallback("VITE_SUPABASE_PROJECT_ID", "andofwjrherwgzufmvyc"),
  },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
