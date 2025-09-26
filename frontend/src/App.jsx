import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Adlogin from './Pages/Adlogin';
import Admindash from './Admin/Admindash';
import Addoc from './Admin/Addoc';
import Viewdoc from './Admin/Viewdoc';
import Adpatient from './Admin/Adpatient';
import Viewpatient from './Admin/Viewpatient';
import Viewapp from './Admin/Viewapp';
import Viewfeed from './Admin/Viewfeed';
import Adnews from './Admin/Adnews';
import Viewenquiry from './Admin/Viewenquiry';
import Reg from './Pages/Reg';
import Login from './Pages/Login';
import Ddash from './Doctor/Ddash';
import Pdash from './Patient/Pdash';
import Pappointment from './Patient/Pappointment';
import Preqapp from './Patient/Preqapp';
import Editdoc from './Pages/Editdoc';
import Editpatient from './Pages/Editpatient';
import Dappointment from './Doctor/Dappointment';
import Dconapp from './Doctor/Dconapp';
import Dcanapp from './Doctor/Dcanapp';
import Dcomapp from './Doctor/Dcomapp';
import Home from './Pages/Home';
import AOS from 'aos';
import 'aos/dist/aos.css'
import Pviewfeed from './Patient/Pviewfeed';
import Pfeed from './Patient/Pfeed';
import FindDoctor from './Doctor/FindDoctor';



function App() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    AOS.init({
      duration: 800,  // animation speed (ms)
      once: true,     // ek hi baar chale scroll karne pe
    });
  }, []);
  
  return (
    <>
      <div className="container-fluid">
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/reg' element={<Reg/>}></Route>
            <Route path='/login' element={<Login/>}></Route>
            <Route path='/admin' element={<Adlogin/>}></Route>
            <Route path='/ddash' element={<Ddash/>}></Route>
            <Route path='/penapp' element={<Dappointment/>}></Route>
            <Route path='/finddoc' element={<FindDoctor/>}></Route>
            <Route path='/conapp' element={<Dconapp/>}></Route>
            <Route path='/canapp' element={<Dcanapp/>}></Route>
            <Route path='/comapp' element={<Dcomapp/>}></Route>
            <Route path='/pdash' element={<Pdash/>}></Route>
            <Route path='/preqapp' element={<Preqapp/>}></Route>
            <Route path='/papp' element={<Pappointment/>}></Route>
            <Route path='/pfeed' element={<Pfeed/>}></Route>
            <Route path='/pviewfeed' element={<Pviewfeed/>}></Route>
            <Route path='/admindash' element={<Admindash/>}></Route>
            <Route path='/addoc' element={<Addoc/>}></Route>
            <Route path='/viewdoc' element={<Viewdoc/>}></Route>
            <Route path='/editdoc' element={<Editdoc/>}></Route>
            <Route path='/editpatient' element={<Editpatient/>}></Route>
            <Route path='/adpatient' element={<Adpatient/>}></Route>
            <Route path='/viewpatient' element={<Viewpatient/>}></Route>
            <Route path='/viewapp' element={<Viewapp/>}></Route>
            <Route path='/viewfeed' element={<Viewfeed/>}></Route>
            <Route path='/adnews' element={<Adnews/>}></Route>
            <Route path='/viewenquiry' element={<Viewenquiry/>}></Route>

          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
