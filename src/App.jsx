import { useState } from "react"
import { Translatorapp } from "./Components/Translatorapp"
import { Translatorstart } from "./Components/Translatorstart"



function App() {
  const [showTranslatorApp, setShowTranslatorApp] = useState(false);
  return (
    <>
      <div className="w-full h-screen bg-gradient-to-l from-[#fceabb] to-[#ba42c0] flex justify-center items-center">
        <div className="w-[90%] max-w-lg  bg-[#2d2d2d] rounded-xl shadow-2xl shadow-gray-800 flex flex-col">
          {showTranslatorApp ? (<Translatorapp  onClose={()=>setShowTranslatorApp(false)}/>) : (<Translatorstart onStart={()=>setShowTranslatorApp(true)} />)}
        </div>
      </div>
    </>
  )
}

export default App
