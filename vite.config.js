import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  theme: {
  extend: {
    colors: {
      sidebar: "#1e1e1e",
      secondary: "#2a2a2a",
      border: "#3c3c3c",
      foreground: "#ffffff",
      "muted-foreground": "#a5a5a5",
      primary: "#569cd6",
    }
  }
}

})