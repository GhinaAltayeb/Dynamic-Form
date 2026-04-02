import './App.css'
import FormBuilder from './component/FormBuilder'
import { formConfig } from './util/config'

function App() {
  return (
    <div className='content'>
      <FormBuilder config={formConfig}/>
    </div>
  )
}

export default App
