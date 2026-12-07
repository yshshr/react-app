import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Greeting from './Greeting.jsx'
import { Food } from './Food.jsx'
import { Example } from './Example.jsx'
import Props from './props.jsx'
import { ComList } from './render.jsx'
import { MonthList,TodoList } from './TodoList.jsx'
import { Person ,CustomInput} from './state.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <h1>Hello world!</h1> */}
    {/* <Greeting />
    <Food />
    <Example />
    <Props />
    <ComList />
    <MonthList />
    <TodoList /> */}
    <Person />
    <CustomInput />
  </StrictMode>,
)
