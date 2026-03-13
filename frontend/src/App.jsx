import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import NavbarComponents from './Components/NavbarComponents';
import AdminPanel from './Admin/AdminPanel';
import AdminLogin from './Admin/AdminLogin';
import Hero from './Components/Hero';
import AboutSection from './Components/AboutSection'; 
import WhyChooseUs from './Components/WhyChooseUs';
import ExcellenceSection from './Components/ExcellenceSection';
import ProductSection from './Components/ProductSection';
import GroupSection from './Components/GroupSection';
import ProcessCircle from './Components/ProcessCircle';
import AboutUs from './Components/AboutUs'; 
import ContactPage from './Components/ContactPage';
import ProductPage from './Components/ProductPage';
import ProductDetail from './Components/ProductDetail'; 
import HomeContact from './Components/HomeContact';
import BranchPage from './Components/BranchPage';
import Footer from './Components/Footer';
import PaymentTracking from './Components/Paymenttracking';
import FloatingIcon from './Components/FloatingIcon';

// --- NEW PROTECTED ROUTE COMPONENT ---
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* --- ADMIN ROUTES --- */}
        <Route path="/admin-login" element={<AdminLogin />} />
        
        {/* Admin Panel is now protected */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          } 
        />

        {/* PUBLIC ROUTES */}
        <Route path="/" element={
            <>
              <NavbarComponents /> <Hero /> <AboutSection /> <WhyChooseUs/>
              <ExcellenceSection/> <ProductSection/> <GroupSection/>
              <ProcessCircle/> <HomeContact /> <FloatingIcon /><Footer/>
            </>
          } 
        />

        
        
        <Route path="/about" element={<><NavbarComponents /><AboutUs /><FloatingIcon /><Footer /></>} />
        <Route path="/product" element={<><NavbarComponents /><ProductPage /><FloatingIcon /><Footer /></>} />
        <Route path="/product/:id" element={<><NavbarComponents /><ProductDetail /><FloatingIcon /><Footer /></>} />
        <Route path="/contact" element={<><NavbarComponents /><div style={{paddingTop: '50px'}}><ContactPage /></div><FloatingIcon /><Footer /></>} />
        
        <Route path="/branches" element={<><NavbarComponents /><BranchPage /><FloatingIcon /><Footer /></>} />
        
        <Route path="/payment-tracking" element={<><NavbarComponents /><PaymentTracking /><FloatingIcon /><Footer /></>} />

        <Route path="/AboutSection" element={<Navigate to="/about" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;