
import './App.css';
  
import Hero from './components/hero/hero';
import Navbar from './components/navbar/navbar';
import Experience from './components/experience/experience';
import Project from './components/projects/project';
import Contact from './components/contact/contact';
function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Experience />
      <Project />
      <Contact />
      </div>
  )
}

export default App;
