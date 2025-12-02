import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    // <React.StrictMode> // StrictMode can cause issues with some DnD libraries in dev, but hello-pangea handles it well.
    // Keeping it off for now to avoid double-mount confusion in logs, but can be enabled.
    <App />
    // </React.StrictMode>,
)
