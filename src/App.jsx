import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Theme, Language } from './context/AppContext.jsx'
import Page from './components/Page.jsx'

function App() {

  return (
    <Theme.Provider value = "темна">
        <Language.Provider value = "англійська">
            <Page/>
        </Language.Provider>
    </Theme.Provider>
  )
}

export default App
