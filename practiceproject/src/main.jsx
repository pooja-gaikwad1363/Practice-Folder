import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Form from './components/Form.jsx'
import Toggle from './components/Toggle.jsx'
import ConditionalRendering from './components/ConditionalRendering.jsx'
import Props from './components/Props.jsx'
import ProductApi from './components/ProductApi.jsx'
import Checkbox from './components/Checkbox.jsx'
import Styling from './components/Styling.jsx'
import ModuleCss from './components/ModuleCss.jsx'
import FormComparison from './components/FormComparison.jsx'
import DeletedData from './components/DeletedData.jsx'
import TableForm from './components/TableForm.jsx'
import TodoList from './components/TodoList.jsx'
import ApiFetch from './components/ApiFetch.jsx'
import ObjectUpdate from './components/objupdate/ObjectUpdate.jsx'
import Array from './components/arrayUpdate/Array.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Form/> */}
    {/* <Toggle/> */}
    {/* <ConditionalRendering/> */}
    {/* <Props/> */}
    {/* <ProductApi/> */}
      {/* <Checkbox/> */}
      {/* <Styling/> */}
      {/* <ModuleCss/> */}
      {/* <FormComparison/> */}
      {/* <DeletedData/> */}
      {/* <TableForm/> */}
      {/* <TodoList/> */}
      {/* <ApiFetch/> */}
      {/* <ObjectUpdate/> */}
      <Array/>

  </StrictMode>,
)
