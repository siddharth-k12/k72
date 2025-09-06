import { createContext, useState } from "react"

export let navcontext = createContext()
const Navcontext = ({children}) => {
    
    const [navopen, setnavopen] = useState(false)
  return (
    <div>
       <navcontext.Provider value={[navopen,setnavopen]}>
         
        {children}
       </navcontext.Provider>
    </div>
  )
}

export default Navcontext