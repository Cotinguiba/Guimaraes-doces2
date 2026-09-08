import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { execSync } from 'child_process'

// Plugin para copiar os assets 3D e imagens para public durante dev e build
const copyAssetsPlugin = () => ({
  name: 'copy-assets-plugin',
  buildStart() {
    try {
      execSync('node copy-assets.js', { stdio: 'inherit' });
    } catch (e) {
      console.warn('Execução do copy-assets.js finalizada:', e.message);
    }
  }
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), copyAssetsPlugin()],
  server: {
    port: 3000,
    open: true
  }
})

