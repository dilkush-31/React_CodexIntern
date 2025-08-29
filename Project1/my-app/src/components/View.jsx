import React, { useState } from 'react'
import axios from 'axios'
import {LoaderCircle} from 'lucide-react'
function View() {
  const[inputText,setText]=useState("");
  const[change,setLanguage]=useState("");
  const[translatedText,SetText]=useState("");
  const[loading,setLoading]=useState(false);
  console.log(inputText)
  console.log(change)
  //  Translation logic
  const handleTranslate = async () => {
    setLoading(true)
    try {
      const options = {
  method: 'POST',
  url: 'https://ai-translate.p.rapidapi.com/translate',
  headers: {
    'x-rapidapi-key': 'bd5962b0c8mshc3977fdb5335458p13af13jsn902c492ecfa7',
    'x-rapidapi-host': 'ai-translate.p.rapidapi.com',
    'Content-Type': 'application/json'
  },
  data: {
    texts:[`${inputText}`],
    tl: `${change}`,
    sl: 'en'
  }
};
const response=await axios.request(options)
setLoading(false)
console.log(response?.data?.texts?.[Number(0)])
SetText(response?.data?.texts?.[Number(0)])
    } catch (error) {
      console.log(error?.data)
    }
  }
  return (
    <div className="flex flex-col justify-center items-center " > 
    {/* //box 1 */}
    <h1 className='text-gray-500 mt-30.5 font-extrabold text-3xl'>Text Translater</h1>
      <div className=" h-40 w-100 border-2 border-black text-black  rounded-lg mt-3.5">
      <textarea 
      value={inputText}
      onChange={(e)=> setText(e.target.value)}
      className="w-full h-full p-2 rounded focus:outline-0 text-black font-bold text-lg placeholder-gray-200 resize-none"
    ></textarea>
      
       </div> 

       {/* box 2 */}
 <div className=" h-40 w-100 border-2 border-black text-black   rounded-lg mt-4.5">
      <textarea 
    value={translatedText}
    readOnly
      className="w-full h-full p-2 rounded focus:outline-0 text-black font-bold text-lg placeholder-gray-200 resize-none"
    ></textarea>

    {/* below 2nd box */}

<div className='flex flex-col justify-center items-center space-y-4'>
<div className='flex items-center space-x-2 '>
<h1 className='text-black font-black'>Converted into:</h1>
      <select className="mt-4  border-2 border-black text-black py-2 px-4 rounded-lg font-bold focus:outline-none"
      value={change}
      onChange={(e)=>setLanguage(e.target.value)}
      >
        <option value="en">English</option>
        <option value="hi">Hindi</option>
        <option value="gu">Gujarati</option>
   </select> 
</div>
     <button 
     onClick={handleTranslate}
     disabled={loading}
     className='h-10 w-100 bg-black rounded-2xl text-white font-bold flex items-center justify-center '>
      {loading? (<LoaderCircle className="animate-spin w-5 h-5 mr-2" />) :("Translate ")}</button>
     </div>
       </div> 

    </div>
  )
}

export default View
