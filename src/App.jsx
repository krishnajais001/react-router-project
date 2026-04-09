import {  Link } from "react-router-dom";
import Routesbox from "./routes/Routesbox";
import './App.css';

function App() {
  return (
    <div className="app">
     

      <nav className="nav">
         <h1><Link to="/">React Router</Link></h1>
        <ul className="nav-list">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/courses">Courses</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><Link to="/result">Result</Link></li>
        </ul>
        <div>
        <button><Link to="/login">Login</Link></button>
        <button><Link to="/signup">SignUp</Link></button>
      </div>
      </nav>

      <Routesbox />

      

      
    </div>
  );
}

export default App;