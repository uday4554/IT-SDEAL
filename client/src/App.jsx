import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from "./all_routes/Home";
import SignIn from "./all_routes/SignIn";
import SignUp from "./all_routes/SignUp";
import About from "./all_routes/About";
import Profile from "./all_routes/Profile";
import Header from "./Components/Header";

const App = () => {
  return (
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/signIn" element={<SignIn />}></Route>
      <Route path="/signUp" element={<SignUp />}></Route>
      <Route path="/about" element={<About />}></Route>
      <Route path="/profile" element={<Profile />}></Route>

      
    </Routes>
    </BrowserRouter>
  )
}

export default App
