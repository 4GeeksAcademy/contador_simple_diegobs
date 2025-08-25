import React from 'react'
import ReactDOM from 'react-dom/client'
import { useState, useEffect, useRef } from 'react'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../../styles/index.css'

//components
function ClockDisplay({ hours, minutes, seconds, addSeconds, stopClock, resumeClock, alarmClock, alertInputValue, setAlertInputValue, reverseClock }) {

    return (
        <div className="container">
            <div className="buttons mb-5">
                <button type="button" class="btn btn-light" onClick={addSeconds}><img src="src\img\+10s.png" alt="Añadir 10 Segundos" /></button>
                <button type="button" class="btn btn-light" onClick={stopClock}><img src="src\img\pause.png" alt="Pausar Contador" /></button>
                <button type="button" class="btn btn-light" onClick={resumeClock}><img src="src\img\play.png" alt="Reanudar Contador" /></button>
                <button type="button" class="btn btn-light" onClick={reverseClock}><img src="src\img\backwards.png" alt="Contador Regresivo" /></button>
                <button type="button" class="btn btn-light" onClick={() => alarmClock(alertInputValue)}><img src="src\img\alarm.png" alt="Añadir Alarma" /></button>
            </div>
            <div className="valueForAlarm">
                <input type="number" placeholder=" Seg. para Alarma" value={alertInputValue} onChange={(e) => setAlertInputValue(e.target.value)} />
            </div>
            <div className="clock">
                <div className="hours">
                    H {hours}
                </div>
                <div className="minutes">
                    M {minutes}
                </div>
                <div className="seconds">
                    S {seconds}
                </div>
            </div>
        </div>
    )
}
export default ClockDisplay;