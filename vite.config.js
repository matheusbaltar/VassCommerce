import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
// Tudo que começar com /api é repassado para a API Spring Boot.
// Para o navegador, front e API estão na mesma origem: sem CORS.
const proxyDaApi = {
  '/api': {
    target: 'http://localhost:8080',
    configure: (proxy) => {
      // A API só aceita Origin da porta do dev (5173). O proxy remove o
      // cabeçalho para a chamada valer também no preview (4173).
      proxy.on('proxyReq', (proxyReq) => {
        proxyReq.removeHeader('origin')
      })
    },
  },
}
// https://vite.dev/config/
export default defineConfig({
plugins: [react()],
resolve: {
alias: {
'@': path.resolve(import.meta.dirname, './src'),
},
},
server: { proxy: proxyDaApi },
preview: { proxy: proxyDaApi },
})
