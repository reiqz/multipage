import { useState } from 'react';
import './Temperatures.css';

function Temperatures() {
    const [celsius, setCelsius] = useState(0);
    const [fahrenheit, setFahrenheit] = useState(32);

    const handleCelsiusChange = (e) => {
        const c = parseFloat(e.target.value) || 0;
        setCelsius(c);
        setFahrenheit((c * 9/5) + 32);
    };

    const handleFahrenheitChange = (e) => {
        const f = parseFloat(e.target.value) || 0;
        setFahrenheit(f);
        setCelsius((f - 32) * 5/9);
    };

    const incrementCelsius = () => {
        const newC = celsius + 1;
        setCelsius(newC);
        setFahrenheit((newC * 9/5) + 32);
    };

    const decrementCelsius = () => {
        const newC = celsius - 1;
        setCelsius(newC);
        setFahrenheit((newC * 9/5) + 32);
    };

    const incrementFahrenheit = () => {
        const newF = fahrenheit + 1;
        setFahrenheit(newF);
        setCelsius((newF - 32) * 5/9);
    };

    const decrementFahrenheit = () => {
        const newF = fahrenheit - 1;
        setFahrenheit(newF);
        setCelsius((newF - 32) * 5/9);
    };

    return (
        <div className="temperatures-container">
            <h2 className="temperatures-title">Temperatures Converter</h2>
            <div className="input-group">
                <label htmlFor="celsius">Celsius:</label>
                <div className="input-controls">
                    <button className="btn btn-danger" onClick={decrementCelsius}>&minus;</button>
                    <input
                        type="number"
                        id="celsius"
                        value={celsius.toFixed(1)}
                        onChange={handleCelsiusChange}
                    />
                    <button className="btn btn-success" onClick={incrementCelsius}>+</button>
                </div>
            </div>
            <div className="input-group">
                <label htmlFor="fahrenheit">Fahrenheit:</label>
                <div className="input-controls">
                    <button className="btn btn-danger" onClick={decrementFahrenheit}>&minus;</button>
                    <input
                        type="number"
                        id="fahrenheit"
                        value={fahrenheit.toFixed(1)}
                        onChange={handleFahrenheitChange}
                    />
                    <button className="btn btn-success" onClick={incrementFahrenheit}>+</button>
                </div>
            </div>
        </div>
    );
}

export default Temperatures;
