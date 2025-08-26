import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      <Toaster/>
      <div className='flex justify-center items-center min-h-screen my-5'>
        <App />
      </div>
      
    </>
  </StrictMode>,
)
