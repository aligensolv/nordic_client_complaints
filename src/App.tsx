import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import FillComplaint from './pages/FillComplaint';
import { OwnComplaints } from './pages/OwnComplaints';
import ClientLogin from './pages/client_login';
import RequireAuth from './components/RequireAuth';
import { ViewComplaint } from './pages/ViewComplaint';


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/complaints" element={
          <RequireAuth>
            <OwnComplaints />
          </RequireAuth>
        } />
        <Route path="/complaints/clients/login" element={<ClientLogin />} />
        <Route path="/complaints/:id/view" element={<ViewComplaint />} />
        <Route path="/locations/:id/complaints/create" element={<FillComplaint />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  )
}

export default App
