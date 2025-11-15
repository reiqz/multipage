import './Animation.css'

function Animation() {
    const src = encodeURI('/w004 Animation/index.html')

    return (
        <div className='animation-container'>
            <h1>ANIMATION</h1>

            <div className='animation-frame-wrap'>
                <iframe
                    title='Embedded Animation'
                    src={src}
                    className='animation-frame'
                    frameBorder='0'
                    sandbox='allow-scripts allow-same-origin allow-forms'
                />
            </div>
        </div>
    )
}

export default Animation