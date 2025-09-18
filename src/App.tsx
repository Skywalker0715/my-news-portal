import {  BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home';
import './App.css';
import Nasional from './pages/nasional';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nasional" element={<Nasional />} />
      </Routes>
    </Router>
  );
}
 /* <div>
      <Home />
    </div>*/

export default App;
