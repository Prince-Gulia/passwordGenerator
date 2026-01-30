import { useState , useCallback , useEffect , useRef } from "react";


function App () {

  // Variables we need for our work

  const [length , setLength] = useState(8) //Using 8 as a defualt password length
  const [isNumberAllowed , setIsNumberAllowed] = useState(false) //Using bool value to check are numbers to be used or not in the password and false by default so we can choose it
  const [isSpecialCharacterAllowed , setIsSpecialCharacterAllowed] = useState(false) //same as numbers
  const [password , setPassword] = useState("") //For setting the password

  // Password reference for showing the copy button working
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback( () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"; //For alphabets only

    if (isNumberAllowed) str += "1234567890"; //if numeric values are allowed we will add this part
    if (isSpecialCharacterAllowed) str+= "~!@#$%^&*_?|"; //if special characters are allowed we will add this part as well

    for (let i = 1 ; i <= length ; i++) {
      let index = Math.floor( Math.random() * str.length + 1 )

      pass += str[index]
    }

    setPassword(pass)

  } , [length , isNumberAllowed , isSpecialCharacterAllowed , setPassword]) 

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0,14)
    window.navigator.clipboard.writeText(password)
  } , [password] )

  useEffect( () => {
    passwordGenerator()
  } , [length , isNumberAllowed , isSpecialCharacterAllowed , passwordGenerator] )
  
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-3 my-8 text-cyan-500 bg-gray-800">
        <h1 className="text-white text-center text-3xl">Password Generator</h1>
        <div className="flex items-center shadow rounded-lg overflow-hidden mb-4 mt-4">
          <input 
            type="text" 
            value={password}
            className="outline-none w-full px-3 py-2 bg-white text-black"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />

          <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 font-medium" onClick={copyPasswordToClipboard}>
            Copy
          </button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input 
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {setLength(e.target.value)}}
            />
            <label>Length : {length}</label>
          </div>

          <div className="flex items-cover gap-x-1">
            <input 
              type="checkbox"
              defaultChecked={isNumberAllowed}
              id="numberInput"  
              onChange={() => {
                setIsNumberAllowed((prev) => !prev)
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-cover gap-x-1">
            <input 
              type="checkbox"
              defaultChecked={isNumberAllowed}
              id="characterInput"  
              onChange={() => {
                setIsSpecialCharacterAllowed((prev) => !prev)
              }}
            />
            <label htmlFor="characterInput">Special Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App