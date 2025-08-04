import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Banner from './components/Banner';
import OurMission from './components/OurMission';
import Footer from './components/Footer';
import Form from './components/Form';
import Cards from './components/Cards';

const Home = () => (
  <>
    <Banner />
    <OurMission />
    <Cards />
  </>
);

const App = () => {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/volunteer" element={<Form />} />
        <Route path='/About us' element={<OurMission/>}/>
      </Routes>
      
      <Footer />
    </Router>
  );
};

export default App;
