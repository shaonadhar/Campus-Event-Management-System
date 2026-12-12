
import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import "./App.css";

const Home = lazy(() => import("./Pages/Home"));
const AllEvents = lazy(() => import("./Pages/AllEvents"));
const EventDetails = lazy(() => import("./Pages/EventDetails"));
const Register = lazy(() => import("./Pages/Register"));
const MyRegistrations = lazy(() => import("./Pages/MyRegistrations"));
const StudentDashboard = lazy(() => import("./Pages/StudentDashboard"));
const AdminDashboard = lazy(() => import("./Pages/AdminDashboard"));
const ManageEvents = lazy(() => import("./Pages/ManageEvents"));

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<AllEvents />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-registrations" element={<MyRegistrations />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/manage-events" element={<ManageEvents />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;



