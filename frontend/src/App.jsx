import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'
import Orders from './pages/Orders'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import AIStudio from './pages/AIStudio'

export default function App(){
 return <Routes>
  <Route path="/login" element={<Login/>}/>
  <Route path="/register" element={<Register/>}/>
  <Route element={<ProtectedRoute/>}>
   <Route element={<Layout/>}>
    <Route path="/" element={<Dashboard/>}/>
    <Route path="/users" element={<Users/>}/>
    <Route path="/orders" element={<Orders/>}/>
    <Route path="/analytics" element={<Analytics/>}/>
    <Route path="/ai" element={<AIStudio/>}/>
    <Route path="/settings" element={<Settings/>}/>
   </Route>
  </Route>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>
}
