import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './routes/App.jsx';
import '@fontsource-variable/archivo/wdth.css';
import './main.css';
import { UsuarioProvider } from './context/UsuarioContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UsuarioProvider>
      <App />
    </UsuarioProvider>
  </StrictMode>,
)
