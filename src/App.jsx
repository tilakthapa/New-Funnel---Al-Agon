import React from 'react';
import { Home, Form } from './pages';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';

function App() {

  return (
    <Router>
      <Routes>
        <Route exact path='/' element={<Home />}></Route>
        <Route exact path='/form' element={<Form />}></Route>
      </Routes>
    </Router>
  )
}

export default App   // hero bg color #FFF5EE
