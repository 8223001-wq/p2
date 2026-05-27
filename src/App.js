
import './App.css';
import NavBar from './components/NavBar';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import About from './pages/About';
import Home from './pages/Home';
import Customer from './pages/Customer';
import Footer from './components/Footer';
import './styles/Style.css';
import './styles/Menu.css'
import Counter from './pages/Count'
import {BrowserRouter as Router , Routes , Route } from 'react-router-dom';
function App() {
  
  return (
      <div className="App">
      <Router>
        <NavBar /> 
        <Routes>
          <Route path ="/" excat Component={Home}/>          
          <Route path ="/menu" excat Component={Menu}/>
          <Route path ="/about" excat Component={About}/>
          <Route path ="/contact" excat Component={Contact}/>
          <Route path ="/customers" excat Component={Customer}/>
          <Route path ="/counter" excat Component={Counter}/>
        </Routes>
        <Footer />
        </Router>     
    </div>
  );
}

export default App;
