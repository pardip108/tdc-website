import "./App.css";
import Navbar from "./components/navbar";
import CodeEditor from "./pages/CodeEditor";
import HomePage from "./pages/HomePage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      
      <Router>
        <Navbar />
        
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/editor" element={<CodeEditor />} />
        </Routes>
      </Router>
    </>
  );
}


export default App;
