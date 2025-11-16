import { useState } from "react"
import './Components.css'

import RadixCounter from "../../../w005 Components/RadixCounter"
import Value from "../../../w005 Components/Value"
import Add from "../../../w005 Components/Add/Add"
import Adder from "../../../w005 Components/Adder"
import Timer from "../../../w005 Components/Timer"
import Temperatures from "../../../w005 Components/Temperatures/Temperatures"
const Components = () => {

  const [counter, setCounter] = useState(0)

  return (
    <div className="components-container">
      <h1 className="main-title">
        <span className='badge bg-dark'>REACT COMPONENTS</span>
      </h1>

      <div className="left">
        <Value name={'COUNTER'} value={counter} setValue={setCounter} />
        <Timer />
      </div>

      <div className="right">
        <Add aValue={10} bValue={20} />
        <Adder />
      </div>

      <div className="bottom">
        <Temperatures />
      </div>

      <h1 className="footer">
        <span className='badge bg-dark'>67185651 วีรวัฒน์ แสงสว่าง</span>
      </h1>
    </div>

  )
}

export default Components