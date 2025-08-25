import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import ClockLogic from './components/ClockLogic';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ClockLogic />
    </React.StrictMode>,
)
