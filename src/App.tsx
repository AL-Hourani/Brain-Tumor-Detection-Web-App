


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

import Start from "./Start"
import Home from "./Home"
import Login from "./Login";

function App() {
  return (
     
          <Router>
            <Routes>
              <Route path="/" element={<Start />} />
              <Route path="/home" element={<Home />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </Router>
     
  )
}

export default App
