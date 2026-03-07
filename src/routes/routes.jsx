import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Profile from '../pages/profile'
import Ekspertbulish from '../pages/ekspertbulish'
import Kirish from '../pages/kirish'
import Royxat from '../pages/royxat'
import Tolovqaytarish from '../pages/tolovqaytarish'
import Boglanish from '../pages/boglanish'
import Mahfiylik from '../pages/mahfiylik'
import Koproq from '../pages/koproq'
import Etopish from '../pages/etopish'
import '../css/style1.css'
import '../css/style2.css'
import '../css/style3.css'
import '../css/style4.css'
import '../css/style5.css'
import '../css/style6.css'
import '../css/style7.css'
import '../css/style8.css'
import '../css/style9.css'


export default function routes() {
  return (
    
     <BrowserRouter>
     
      <Routes>
            <Route path="/" element={<Profile/>} />
            <Route path="/ekspertbulish" element={<Ekspertbulish/>} />
            <Route path="/kirish" element={<Kirish/>} />
            <Route path="/royxat" element={<Royxat/>} />
            <Route path="/tolovqaytarish" element={<Tolovqaytarish/>} />
            <Route path="/boglanish" element={<Boglanish/>} />
            <Route path="/mahfiylik" element={<Mahfiylik/>} />
            <Route path="/koproq" element={<Koproq/>} />
            <Route path="/etopish" element={<Etopish/>} />
      </Routes>

     </BrowserRouter>
     
  )
}