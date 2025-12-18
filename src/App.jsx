import { useState,useCallback ,useEffect,useRef} from 'react'

import './App.css'

function App() {
  const [length,setLength] = useState(8)
  const [number,setNumber] = useState(false);
  const [char,setChar] =useState(false);
  const [password,setPassword]=useState("")

  //useRef hook
  const passwordRef=useRef(null)
  const passwordgen=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(number) str+="0123456789"
    if(char)  str+="@!#$%^&*(){}"

    for(let i=1;i<=length;i++){
      let character=Math.floor(Math.random()*str.length+1)
      pass+=str.charAt(character)
    }
setPassword(pass)

  },[length,number,char,setPassword])
const copypasswrodtoclip=useCallback(()=>{
  passwordRef.current?.select()
  window.navigator.clipboard.writeText(password)
},[password])


  useEffect(()=>{passwordgen()},[length,number,char,passwordgen])
  return (
    <>
     <div className='w-full text-center   shadow-md rounded-lg px-4 my-8 text-orange bg-gray-800'> 
      <h1 className='text-white text-center '>password generator</h1>
    
   
   <div className=" rounded-lg   bg-amber-50 text-black">
    <input type="text" value={password}
    className='outline-none w-full py-1 px-3'
    placeholder="password"
    ref={passwordRef} />
    <button onClick={copypasswrodtoclip} className='outline-none   text-right bg-blue-700 text-white px-3 py-0.5 shrink-0'> copy</button>
    
    </div>
    <div className='flex-text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>
        <input type="range"
        min={6}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>{setLength(e.target.value)}}
         />
         <label >lenght:{length}</label>
      </div>
      <div className="flex items-center gap-x-1">
        <input type="checkbox"
        defaultChecked={number}
        id="numberInput"
        onChange={()=>{setNumber((prev)=>!prev);}} />
        <label htmlFor="numberInput">Numbers</label> </div>


        <div className="flex items-center gap-x-1">
        <input type="checkbox"
        defaultChecked={char}
        id="charInput"
        onChange={()=>{setChar((prev)=>!prev);}} />
        <label htmlFor="charInput">Characters</label> </div>
    </div>
    
    
    
    
    
    
    
     </div> </>
  )
}

export default App
