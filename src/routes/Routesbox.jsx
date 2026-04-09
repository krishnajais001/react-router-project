import React from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import Courses from "../components/Courses";
import Profile from "../components/Profile";
import Result from "../components/Result";
import NotFoundPage from "../components/NotFoundPage";
import Login from "../components/login";
import SignUp from "../components/signUp";

const Routesbox = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/result" element={<Result />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </div>
  )
}

export default Routesbox
