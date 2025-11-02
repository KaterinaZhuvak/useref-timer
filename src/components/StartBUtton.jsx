
const StartButton = ({isRunning, onToggle}) => {
    return (
    <button onClick={onToggle}>{isRunning ? "Pause" : "Start"}</button>
)
}

export default StartButton;    