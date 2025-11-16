import { useState } from "react"

const RadixCounter = () => {

    const [value, setValue] = useState(0)

    const plusClicked = () => {
        if (value >= 4095) {   // 4095 = FFF
            setValue(0)
        } else {
            setValue(prev => prev + 1)
        }
    }

    const minusClicked = () => {
        if (value <= 0) {
            setValue(4095)
        } else {
            setValue(prev => prev - 1)
        }
    }

    const resetClicked = () => {
        setValue(0)
    }

    return (
        <div className='border border-2 border-black rounded-3 p-3 m-auto' style={{ width: '420px' }}>
            <div className='text-center fw-bold fs-4'>RADIX COUNTER</div>

            <div className='d-flex justify-content-between mt-3'>
                {/* HEX */}
                <div className='text-center'>
                    <span className='fw-bold'>[HEX]</span><br />
                    <div className='font-monospace fw-bold'>
                        {value.toString(16).toUpperCase().padStart(3, "0")}
                    </div>
                </div>

                {/* DEC */}
                <div className='text-center'>
                    <span className='fw-bold'>[DEC]</span><br />
                    <div className='font-monospace fw-bold'>
                        {value.toString(10).padStart(4, "0")}
                    </div>
                </div>

                {/* OCT */}
                <div className='text-center'>
                    <span className='fw-bold'>[OCT]</span><br />
                    <div className='font-monospace fw-bold'>
                        {value.toString(8).padStart(4, "0")}
                    </div>
                </div>

                {/* BIN */}
                <div className='text-center'>
                    <span className='fw-bold'>[BIN]</span><br />
                    <div className='font-monospace fw-bold'>
                        {value.toString(2).padStart(12, "0")}
                    </div>
                </div>
            </div>

            <div className='mt-3 d-flex justify-content-around'>
                <button className='btn btn-danger px-4' onClick={minusClicked}>&minus;</button>
                <button className='btn btn-secondary px-4' onClick={resetClicked}>RESET</button>
                <button className='btn btn-success px-4' onClick={plusClicked}>+</button>
            </div>
        </div>
    )
}

export default RadixCounter
