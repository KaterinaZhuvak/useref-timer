import { useState, useEffect, useRef } from 'react';
import './App.css';
import StartButton from './components/StartBUtton';
import Timer from './components/Timer';

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
 const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const intervalRef = useRef(null);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };
   useEffect(() => {
    document.body.className = theme
  }, [theme]); 

useEffect(() => {
 if(isRunning){
  intervalRef.current = setInterval(() => {
    setSeconds((prevSeconds) => prevSeconds + 1);
  }, 1000);
} else{
  clearInterval(intervalRef.current);
  intervalRef.current = null;
}
return () => clearInterval(intervalRef.current);
  }, [isRunning])

  const handleToggle = () => {
    setIsRunning(prevSeconds => !prevSeconds);
  }

  return (
    <div className="App">
  
     <div className={`${theme}`}>
      <p>Theme : {theme === "light" ? "Light" : "Dark"}</p>
      <button onClick={toggleTheme}>Change Theme</button>
       <Timer seconds ={seconds}/>
        <StartButton isRunning={isRunning} onToggle={handleToggle}/>
     </div>
      
    </div>
  )
}
export default App
