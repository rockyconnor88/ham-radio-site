// import { useState } from 'react'
import { useState } from 'react';
import {Sidebar} from './components/Sidebar';
import MainContent from './components/MainContent';
import Header from './components/Header';

import './App.css'
import { Projects } from './components/Projects';

function App() {
  const [activeTab, setActiveTab] = useState("Home");
  

  return (
    <>
      <Header />
    <div className="App">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} /> 
      {activeTab === "Home" && (
    <MainContent />
  )}
  {activeTab === "Projects" && (
    <Projects />
  )}
    </div>
  </>
  )}


export default App;
