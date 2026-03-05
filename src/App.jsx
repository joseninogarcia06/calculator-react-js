import { useState, useEffect } from 'react'
import './App.css'
import KeypadInput from './KeypadInput';

const keypad = [
  ["1", "2", "3", "+"],
  ["4", "5", "6", "-"],
  ["7", "8", "9", "/"],
  ["C", "0", "x", "="]
];

let operation = [];

function App() {
  const [input, setInput] = useState("0");
  
  useEffect(() => {
    document.title = 'Calculator';
    document.body.classList.add('body-container');
  }, [])

  function handleInput(key){
      if(key === "+" || key === "-" || key === "x" || key === "/"){
        operation.push(input);
        operation.push(key);
        setInput("0");
      }else if(key === "="){
          operation.push(input);
          if(operation.length >= 3){
              let total = 0;
              let operationUsed = "+";
              operation.forEach(num => {
                if(num === "+" || num === "-" || num === "/" || num === "x"){
                  operationUsed = num;
                }else{
                  const this_number = Number(num);
                  if(operationUsed === "+"){
                    total = total + this_number;
                  }

                  if(operationUsed === "-"){
                    total = total - this_number;
                  }

                  if(operationUsed === "x"){
                    total = total * this_number;
                  }

                  if(operationUsed === "/"){
                    total = total / this_number;
                  }
                }
              });
              setInput(total);
          }
      }
      else if (key === "C")
      {
        setInput("0");
        operation = [];
      }
      else{
        setInput((prev) => (prev === "0" ? "" : prev) + "" + key);
      }
  }

  return (
    <>
      <div id="calculator-table">
        <div className="calc-input">
          <input type="text" disabled={true} value={input} />
        </div>
         {
            keypad.map((row, rowIndex) =>(
              <div className="calc-layer">
                {
                    row.map((col, colIndex) => (
                        col && <KeypadInput key={colIndex} inputFunc={() => handleInput(col)} styleName="calc-sub-layer">{col}</KeypadInput>
                    ))
                }
              </div>
            ))
         }
      </div>
    </>
  )
}

export default App
