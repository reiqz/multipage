import { useState } from 'react'
import './Counter.css'

const Counter = ({ name = 'COUNTER' }) => {
  const [value, setValue] = useState(0)

  const plusClicked = () => setValue(prev => prev + 1)
  const minusClicked = () => setValue(prev => prev - 1)
  const resetClicked = () => setValue(0)

  return (
    <div className='counter-container border border-2 p-3'>
      <h3 className='title'>{name}</h3>
      <div className='d-flex align-items-center justify-content-center gap-3'>
        <button className='btn btn-danger px-4' onClick={minusClicked}>&minus;</button>
        <span className='value fs-4 fw-bold'>{value}</span>
        <button className='btn btn-success px-4' onClick={plusClicked}>+</button>
      </div>
      <div className='d-flex justify-content-center mt-2'>
        <button className='btn btn-secondary px-4' onClick={resetClicked}>RESET</button>
      </div>
    </div>
  )
}

export default Counter
