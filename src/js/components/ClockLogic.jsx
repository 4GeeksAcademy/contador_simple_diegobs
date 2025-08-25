import React from 'react'
import ReactDOM from 'react-dom/client'
import { useState, useEffect, useRef } from 'react'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../../styles/index.css'
import ClockDisplay from './ClockDisplay';

function ClockLogic() {
    const [secondsPassed, setSecondsPassed] = useState(0);
    const intervalConst = useRef(null);         //Esto es para poder llamar a la const que almacena el intervalo en otras funciones (useRef) 
    const [secondsToAlert, setSecondsToAlert] = useState(null);
    // const [savedAlerts, setSavedAlerts] = useState([])  //Guardar varias alarmas en un array y luego eliminarlas cuando suenen
    const [alertInputValue, setAlertInputValue] = useState("");

    useEffect(() => {
        intervalConst.current = setInterval(() => {
            setSecondsPassed(prev => prev + 1)
        }, 1000)
        return () => clearInterval(intervalConst.current)
    }, [])

    const addSeconds = () => {
        setSecondsPassed(prev => prev + 10);
    }

    const stopClock = () => {
        clearInterval(intervalConst.current);
        intervalConst.current = null;
    }

    const resumeClock = () => {
        stopClock();
        intervalConst.current = setInterval(() => {
            setSecondsPassed(prev => prev + 1)
        }, 1000)
    }

    const reverseClock = () => {
        stopClock();
        intervalConst.current = setInterval(() => {
            setSecondsPassed(prev => prev - 1)
        }, 1000)
    }

    const alarmClock = (value) => {
        setSecondsToAlert(Number(value));
    }

    useEffect(() => {
        if (secondsToAlert !== null && secondsPassed >= secondsToAlert) {
            alert("¡Alarma!");
            setSecondsToAlert(null);
        }
    }, [secondsPassed, secondsToAlert]);


    // Esto pasa los SEGUNDOS a minutos y horas
    const hours = Math.floor(secondsPassed / 3600);
    const minutes = Math.floor((secondsPassed % 3600) / 60);
    const seconds = secondsPassed % 60;


    return (
        <ClockDisplay hours={hours} minutes={minutes} seconds={seconds} addSeconds={addSeconds} stopClock={stopClock} resumeClock={resumeClock} alarmClock={alarmClock} alertInputValue={alertInputValue} setAlertInputValue={setAlertInputValue} reverseClock={reverseClock} />
    )
}

export default ClockLogic;

