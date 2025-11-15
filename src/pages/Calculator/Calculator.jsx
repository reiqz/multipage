import './Calculator.css'

function Calculator() {
    // Use encodeURI to handle spaces / non-ASCII characters in folder name
    const src = encodeURI('/w003 Calculator/index.html')

    return (
        <div className='calculator-container'>
            <h1>CALCULATOR</h1>

            <div className='calculator-frame-wrap'>
                <iframe
                    title='Embedded Calculator'
                    src={src}
                    className='calculator-frame'
                    frameBorder='0'
                    sandbox='allow-scripts allow-same-origin allow-forms'
                />
            </div>
        </div>
    )
}

export default Calculator