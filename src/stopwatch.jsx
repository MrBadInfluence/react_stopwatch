import React, { useState, useEffect, useRef } from 'react';

function Stopwatch() {

    /* 
    isRunning = a simple ON/OFF switch that tells React whether the 
    stopwatch is currently counting up or paused. Think of it like a 
    light switch: true = light on (counting), false = light off (paused)
    */
    const [isRunning, setIsRunning] = useState(false);
    /*
    elapsedTime stores how many milliseconds have passed. This is the 
    number that actually changes on screen every 10ms
    */
    const [elapsedTime, setElapsedTime] = useState(0);
    /*
    // NEW: laps stores a LIST of saved times, not just one number.
    // Every time the user clicks "Lap," we add the current time to this list.
    // This is our "data source" - it's local data being stored and displayed,
    // which is exactly what the assignment wants us to demonstrate.
    */
    const [laps, setLaps] = useState([]);
    /* 
    useRef is used here instead of useState because we need to remember 
    a value BETWEEN renders without causing React to re-render the page 
    every time it changes (unlike useState, which does trigger a re-render).
    Think of useRef like a sticky note you can update silently in the 
    background without anyone noticing.
    */ 
    const intervalIdRef = useRef(null);
    const startTimeRef = useRef(0);
    /*
    useEffect runs some code automatically whenever something it's 
    "watching" changes. Here, it's watching isRunning - so every time 
    the stopwatch is started or stopped, this block re-runs.
    */
    useEffect(() => {

        if (isRunning) {
            /* setInterval is like setting a tiny alarm that goes off every 
            10 milliseconds. Each time it goes off, we recalculate how 
            much time has passed and update elapsedTime.
            */ 
            intervalIdRef.current = setInterval(() => {
                setElapsedTime(Date.now() - startTimeRef.current);
            }, 10);
        }
        /*
        This "cleanup" function runs automatically when the component 
        stops needing the interval (e.g. when stopped or removed from 
        the page). Without this, the timer would keep running in the 
        background forever, even after you click Stop - like leaving 
        a tap running after you've left the room.
        */
        return () => {
            clearInterval(intervalIdRef.current);
        }

    }, [isRunning]);

    function start() {
        setIsRunning(true);
        /* 
        We subtract the already-elapsed time so that if you Stop and 
        then Start again, it CONTINUES from where it left off instead 
        of restarting from zero.
        */ 
        startTimeRef.current = Date.now() - elapsedTime;
    }

    function stop() {
        setIsRunning(false);
    }

    function reset() {
        setElapsedTime(0);
        setIsRunning(false);
        /* 
        Also wipe the laps list back to empty when resetting, 
        so old lap times don't stick around for a new session.
        */
        setLaps([]);
    }

    /* 
    This function runs when the user clicks "Lap." It takes a 
    "snapshot" of the current time and adds it to the laps list.
    */
    function addLap() {
        /*
        The spread operator (...laps) copies everything already in the 
        // laps list, then we add the new time onto the end of that copy.
        // We NEVER change the original list directly - React needs a 
        brand new list each time so it knows the screen needs updating.
        */
        setLaps([...laps, formatTime()]);
    }

    function formatTime() {

        let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
        let minutes = Math.floor(elapsedTime / (1000 * 60) % 60);
        let seconds = Math.floor(elapsedTime / (1000) % 60);
        let milliseconds = Math.floor((elapsedTime % 1000) / 10);

        hours = String(hours).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");
        milliseconds = String(milliseconds).padStart(2, "0");

        return `${minutes}:${seconds}:${milliseconds}`;
    }

    return (
        <div className="stopwatch">
            <div className="display">{formatTime()}</div>
            <div className="controls">
                <button onClick={start} className="start-button">Start</button>
                <button onClick={stop} className="stop-button">Stop</button>
                {/*Lap button - only makes sense while the watch is running*/}
                <button onClick={addLap} className="lap-button">Lap</button>
                <button onClick={reset} className="reset-button">Reset</button>
            </div>

            {/* 
            This section displays our "data" - the list of saved lap times.
            We use .map() to loop through the laps array and turn each 
            saved time into its own line on the screen. This is the 
            exact same pattern used for displaying data fetched from 
             a real server/database - here it's just local data instead. 
            */}

            <div className="laps">
                <ul>
                    {laps.map((lapTime, index) => (
                        /* 
                        key is required by React so it can track each list 
                        // item individually and update efficiently. Using the 
                        // index as the key is fine here since laps are never 
                        reordered or deleted individually.
                        */
                        <li key={index}>Lap {index + 1}: {lapTime}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
export default Stopwatch;