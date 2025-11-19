import { useState } from "react"
import './Components.css'

import Variable from "../../components/Variable/Variable"
import Add from "../../components/Add/Add"
import Adder from "../../components/Adder/Adder"
import Timer from "../../components/Timer/Timer"
import Temperatures from "../../components/Temperatures/Temperatures"
const Components = () => {

  const [counter, setCounter] = useState(0)

  return (
    <div className="components-container">
      <h1 className="main-title">
        <span className='badge bg-dark'>REACT COMPONENTS</span>
      </h1>

      <div className="left">
        <Variable name={'COUNTER'} value={counter} setValue={setCounter} />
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