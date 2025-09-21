import { BrowserRouter, Routes, Route } from 'react-router-dom'
import UserLayout from './components/Layout/UserLayout'
import Hero from './components/Layout/Hero'
//import GenderCollectionSection from './components/Products/GenderCollectionSection'
import {Toaster} from 'sonner'

const App = () => {
  return (
    <BrowserRouter>
    <Toaster position='top-right'/>
      <Routes>
       <Route path='/' element={<UserLayout />}>
       {/* User Layout*/}
       <Route index element={<Hero/>}></Route>
       
       </Route>
       <Route>{/* Admin Layout*/}</Route>
       
      </Routes>
    </BrowserRouter>
    
  )
}

export default App