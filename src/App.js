import Keypad from"./keypad"
import './App.css'
import { useState } from "react"
import { evaluate } from "mathjs";
function App(){
 let [input,setInput]= useState("")
function handleClick(value){
setInput(input + value)
}
function calculate() {
    try {
      let outputVal = evaluate(input);
      setInput(outputVal.toString());
    } catch (error) {
      setInput("Error");
    }
  }
function handleClear(){
  setInput("")
}
  return(
<div className="container">
  <h1>Calculator App using react</h1>
  <div className="calculator">
    <input type="text" value={input} className="output"/>
    <Keypad handleClick={handleClick} handleClear={handleClear} calculate={calculate}></Keypad>
  </div>
</div>
  )
}
export default App