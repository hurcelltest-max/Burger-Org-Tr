import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import CustomerLayout from './components/layout/CustomerLayout';
import CustomerHome from './pages/customer/Home';
import LoyaltyCard from './pages/customer/LoyaltyCard';
import Rewards from './pages/customer/Rewards';
import AdminLayout from './components/layout/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminCustomers from './pages/admin/Customers';
import AdminTransactions from './pages/admin/Transactions';
import AdminCampaigns from './pages/admin/Campaigns';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Landing */}
        <Route path="/" element={<Landing />} />

        {/* Customer Portal */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<CustomerHome />} />
          <Route path="card" element={<LoyaltyCard />} />
          <Route path="rewards" element={<Rewards />} />
        </Route>

        {/* Admin Portal */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="transactions" element={<AdminTransactions />} />
          <Route path="campaigns" element={<AdminCampaigns />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
