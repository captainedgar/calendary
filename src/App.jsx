
import { useReducer, useState } from 'react'
import './App.css'
 
function reducer(state, action){


      switch(action.type){
        case 'incrementarMes':
          return {...state, mes: state.mes + 1}
        case 'restarMes':
          return  {...state, mes: state.mes -1}
        case 'incrementarAño': 
          return {...state, año: state.año + action.payload}
        case 'restarAño':
          return {...state, año: state.año - action.payload}
          default:
            return state;
      }
}


function App() {
  const fecha = new Date();
  
  const initialState = {
    mes : fecha.getMonth(),
    año : fecha.getFullYear()
  }
  const meses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];
const [state, dispatch] = useReducer(reducer, initialState);
const [number, setNumber] = useState(1)
if (state.mes > 11 || state.mes < 0 ){
  state.mes = 0
}else{
  state.mes
}

  return (
    <>
     <div>
      <div style={{color: state.mes > fecha.getMonth() || state.mes < fecha.getMonth() ? 'red': 'green'}}>({meses[state.mes]})</div> <div style={{color: state.año > fecha.getFullYear()|| state.año < fecha.getFullYear() ? 'red' : 'green'}}> ({state.año})</div>
      <div>Mes: <button onClick={()=> dispatch({type: 'restarMes', payload: Number(number)})}>-</button> <button onClick={()=> dispatch ( {type: 'incrementarMes'})}>+</button></div>
       <div >Año:<button onClick={()=> dispatch({type: 'restarAño', payload: Number(number)})}>-</button> <button onClick={()=> dispatch({type: 'incrementarAño', payload: Number(number)})}>+</button></div>  
       <input type='number' value={number} onChange={(e)=>setNumber(e.target.value)}/> 
     </div>
    </>
  )
}

export default App
