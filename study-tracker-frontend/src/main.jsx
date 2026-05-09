import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import { DataProvider } from './context/DataContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <DataProvider>
        <App />
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#1c1c20',
              color: '#f0ede8',
              border: '1px solid #3a3a42',
              fontFamily: 'DM Mono, monospace',
              fontSize: '13px'
            }
          }}
        />
      </DataProvider>
    </BrowserRouter>
  </React.StrictMode>
)
