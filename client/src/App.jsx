import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from "./all_routes/Home";
import SignIn from "./all_routes/SignIn";
import SignUp from "./all_routes/SignUp";
import About from "./all_routes/About";
import Profile from "./all_routes/Profile";
import Header from "./Components/Header";
import PrivateRoute from "./Components/PrivateRoute";
import CreateListing from "./all_routes/CreateListing";
import UpdateListing from "./all_routes/UpdateListing";
import Listing from "./all_routes/Listing";
import Search from "./all_routes/Search";

const App = () => {
  return (
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/signin" element={<SignIn />}></Route>
      <Route path="/signup" element={<SignUp />}></Route>
      <Route path="/about" element={<About />}></Route>
      <Route path="/listing/:listingId" element={<Listing />} />
      <Route path="/search" element={<Search />} />
      <Route element={<PrivateRoute />}>
        <Route path="/profile" element={<Profile />}></Route>
         <Route path="/create-listing" element={<CreateListing />} />
        <Route path="/update-listing/:listingId" element={<UpdateListing />} />
      </Route>
      
    </Routes>
    </BrowserRouter>
  )
}

export default App
