import React from 'react'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import MyBookings from './pages/MyBookings'
import Favourits from './pages/Favourits'
import SetLayout from './pages/SetLayout'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
import Layout from './pages/Admin/Layout'
import AddShows from './pages/Admin/AddShows'
import ListShows from './pages/Admin/ListShows'
import ListBooking from './pages/Admin/ListBooking'
import DashBord from './pages/Admin/DashBord'

export default function App() {

  const IsAdminRoute = useLocation().pathname.startsWith('/admin')
  return <>

    <Toaster />
    {!IsAdminRoute && <NavBar />}
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/movies' element={<Movies />} />
      <Route path='/movies/:id' element={<MovieDetails />} />
      <Route path='/movies/:id/:date' element={<SetLayout />} />
      <Route path='/my-bookings' element={<MyBookings />} />
      <Route path='/favorites' element={<Favourits />} />
      <Route path='/admin/*' element={<Layout />} >
        <Route index element={<DashBord />} />
        <Route path='add-shows' element={<AddShows />} />
        <Route path='list-shows' element={<ListShows />} />
        <Route path='list-bookings' element={<ListBooking />} />
      </Route>

    </Routes>
    {!IsAdminRoute && <Footer />}
  </>
}
