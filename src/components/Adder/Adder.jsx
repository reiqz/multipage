import { useState } from "react"
import Variable from "../Variable/Variable"

const Adder = ({ name }) => {

    const [a, setA] = useState(0)
    const [b, setB] = useState(0)

    return (
        <div className="adder-container">
        <h1 className="text-center text-primary">{name || 'ADDER'}</h1>
        <div className="d-flex justify-content-between align-items-center">
            <div className="badge bg-secondary">A = {a}</div>
            <div className="badge bg-primary">A + B = {a + b}</div>
            <div className="badge bg-secondary">B = {b}</div>
        </div>
        <div className="d-flex gap-2">
            <Variable name={'A'} value={a} setValue={setA} type="int" />
            <Variable name={'B'} value={b} setValue={setB} type="int"/>
        </div>
        </div>
    )
}

export default Adder
