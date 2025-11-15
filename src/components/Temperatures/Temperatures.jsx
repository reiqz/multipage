import { useState, useEffect } from 'react'
import Variable from '../Variable'
import './Temperatures.css'

function Temperatures() {
  const [celsius, setCelsius] = useState(25)
  const [fahrenheit, setFahrenheit] = useState(77)
  const [kelvin, setKelvin] = useState(298.15)


  useEffect(() => {
    setFahrenheit((celsius * 9) / 5 + 32)
    setKelvin(celsius + 273.15)
  }, [celsius])

  useEffect(() => {
    setCelsius(((fahrenheit - 32) * 5) / 9)
    setKelvin(((fahrenheit - 32) * 5) / 9 + 273.15)
  }, [fahrenheit])

  useEffect(() => {
    setCelsius(kelvin - 273.15)
    setFahrenheit(((kelvin - 273.15) * 9) / 5 + 32)
  }, [kelvin])

  return (
    <div className="temperatures-container">
      <h3 className="temperatures-title">TEMPERATURES</h3>
      <h3>
        <span className="badge bg-primary">{celsius.toFixed(2)}°C</span>{' '}
        <span className="badge bg-primary">{fahrenheit.toFixed(2)}°F</span>{' '}
        <span className="badge bg-primary">{kelvin.toFixed(2)}K</span>
      </h3>

      <div className="temperatures-variables">
        <Variable name={'Celsius'} value={celsius} setValue={setCelsius} />
        <Variable name={'Fahrenheit'} value={fahrenheit} setValue={setFahrenheit} />
        <Variable name={'Kelvin'} value={kelvin} setValue={setKelvin} />
      </div>
    </div>
  )
}

export default Temperatures
