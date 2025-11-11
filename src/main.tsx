import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HelloWorld } from './components/Seccion1/helloWorld'
import { Counter } from './components/Seccion2/counter/Counter'
import { Invoice } from './components/Seccion3/invoice'

const obj:{name:string, age:number, color:string, title?:string} = {
  name:'mexico',
  age:20,
  color:'red',
  title:'holaa'
}

const objCounter:{counter:number} = {counter:10}
const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element #root no encontrado');

createRoot(rootEl).render(
  <React.StrictMode>
    <div className="flex items-center gap-4 w-full">
      {/* <HelloWorld obj={obj}/> */}
      {/* <Counter counterProps={objCounter}></Counter> */}
      <Invoice></Invoice>
    </div>
  </React.StrictMode>,
);
