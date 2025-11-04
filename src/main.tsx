import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HelloWorld } from './components/helloWorld'

const obj:{name:string, age:number, color:string} = {
  name:'mexico',
  age:20,
  color:'red'
}
const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Root element #root no encontrado');

createRoot(rootEl).render(
  <React.StrictMode>
    <div className="flex items-center gap-4 w-full">
      <HelloWorld obj={obj}/>
      hola
    </div>
  </React.StrictMode>,
);
