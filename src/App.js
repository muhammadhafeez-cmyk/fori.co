import React ,{useState}from "react";
import './App.css'
import Home from './pages/Home/Home'
import {BrowserRouter as Router, Route,Routes} from "react-router-dom"; 
import {AppContext} from './context/Context' 


const App = () => {
  const [activeNav, setActiveNav] = useState('#')
  return (
    <AppContext.Provider value={{activeNav, setActiveNav}}>


    <Router>
    <div className='app'>

      <Routes>
      <Route path="/" element={<Home />}></Route>
      </Routes>

    </div>
    
    </Router>
    </AppContext.Provider>

  )

}

export default App