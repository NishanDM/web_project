import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import EditProfile from '../components/EditProfile';
import StockModal from '../stock_GRN/StockModal';
import BillDashboard from '../stock_GRN/BillDashboard';
import BillsModal from '../stock_GRN/BillsModal';
import GRNManager from '../stock_GRN/GRNManager';
import AllJobsForAccountant from '../components/AllJobsForAccountant';
import BillEdit from '../stock_GRN/BillEdit';
import CashHandeling from '../components/cash_handeling/CashHandeling';
import AutoRefresh from '../components/AutoRefresh';
import ManualStock from '../stock_GRN/ManualStock';
import DamagedParts from '../components/DamagedParts';
import AdvancedPayments from '../components/AdvancedPayments';
import CustomerEdit from '../components/customer/CustomerEdit';

const DRAWER_WIDTH = 220;

const AccountProfile = () => {
  const handleCloseStock = () => setActiveTab('welcome');
  const handleCloseBillDashboard = () => setActiveTab('welcome');
  const handleCloseBillsModal = () => setActiveTab('welcome');
  const handleCloseGRNManager = () => setActiveTab('welcome');
  const handleCloseBillEdit = () => setActiveTab('welcome');
  const handleCloseCashHandeling = () => setActiveTab('welcome');
  const handleCloseManualStock = () => setActiveTab('welcome');
  const handleCloseDamagedParts = () => setActiveTab('welcome');
  const handleCloseAdvance = () => setActiveTab('welcome');
  const handleCloseCustomerEdit = () => setActiveTab('welcome');
  const [showRefreshPopup, setShowRefreshPopup] = useState(false);
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTab, setActiveTab] = useState('welcome');
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to log out?');
    if (confirmLogout) {
      localStorage.removeItem('user');
      navigate('/');
    }
  };

  const navItems = [
    { id: 'refresh', label: 'REFRESH' },
    { id: 'stock', label: 'STOCK' },
    { id: 'billdashboard', label: 'DASHBOARD' },
    { id: 'invoices', label: 'INVOICE' },
    { id: 'grnManager', label: 'GRN-MANAGER' },
    { id: 'allJobs', label: 'ALL-JOBS' },
    { id: 'bill_edit', label: 'BILL-EDIT' },
    { id: 'cash_handeling', label: 'TRANSACTIONS' },
    { id: 'stock_edit', label: 'STOCK-EDIT' },
    { id: 'damaged_parts', label: 'DAMAGE' },
    { id: 'advanced_payments', label: 'ADV-PAY' },
    { id: 'edit_customer', label: 'EDIT-CUTOMER' },
  ];

  useEffect(() => {
    const blockBack = () => {
      window.history.pushState(null, '', window.location.href);
      alert('Back navigation is disabled on this page!');
    };

    window.history.pushState(null, '', window.location.href);
    window.addEventListener('popstate', blockBack);

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('popstate', blockBack);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      <AppBar position="fixed">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>
            Accountant Dashboard
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2" sx={{ display: { xs: 'none', md: 'block' } }}>
              {user?.email}
            </Typography>
            <Avatar sx={{ cursor: 'pointer' }} onClick={() => setActiveTab('editProfile')}>
              {user?.username?.[0] || 'A'}
            </Avatar>
            <Button color="error" variant="contained" onClick={handleLogout}>
              Logout
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box sx={{ position: 'fixed', top: 64, left: 0, width: 8, height: '100vh', zIndex: 1300 }} onMouseEnter={() => setShowSidebar(true)} />

      <Drawer
        variant="persistent"
        open={showSidebar}
        onMouseLeave={() => setShowSidebar(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            top: 64,
            height: 'calc(100% - 64px)',
            p: 1.5,
          },
        }}
      >
        <List>
          {navItems.map(({ id, label }) => (
            <ListItemButton
              key={id}
              selected={activeTab === id}
              onClick={() => (id === 'refresh' ? setShowRefreshPopup(true) : setActiveTab(id))}
              sx={{ borderRadius: 1, mb: 0.5 }}
            >
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ pt: 10, px: 3, pb: 3 }}>
        {activeTab === 'welcome' && (
          <Stack spacing={1} alignItems="center" sx={{ mt: 4 }}>
            <Typography variant="h4" fontWeight={700}>
              Welcome, {user?.username}!
            </Typography>
            <Typography color="text.secondary" textAlign="center">
              Manage invoices, expenses, salaries, and reports from your dashboard.
            </Typography>
          </Stack>
        )}
        {activeTab === 'editProfile' && <EditProfile />}
        {activeTab === 'stock' && <StockModal onClose={handleCloseStock} />}
        {activeTab === 'billdashboard' && <BillDashboard onClose={handleCloseBillDashboard} />}
        {activeTab === 'invoices' && <BillsModal onClose={handleCloseBillsModal} />}
        {activeTab === 'grnManager' && <GRNManager onClose={handleCloseGRNManager} />}
        {activeTab === 'allJobs' && <AllJobsForAccountant />}
        {activeTab === 'bill_edit' && <BillEdit onClose={handleCloseBillEdit} />}
        {activeTab === 'cash_handeling' && <CashHandeling onClose={handleCloseCashHandeling} />}
        {activeTab === 'stock_edit' && <ManualStock onClose={handleCloseManualStock} />}
        {activeTab === 'damaged_parts' && <DamagedParts onClose={handleCloseDamagedParts} />}
        {activeTab === 'advanced_payments' && <AdvancedPayments onClose={handleCloseAdvance} />}
        {activeTab === 'edit_customer' && <CustomerEdit onClose={handleCloseCustomerEdit} />}
      </Box>

      {showRefreshPopup && <AutoRefresh onClose={() => setShowRefreshPopup(false)} />}
    </Box>
  );
};

export default AccountProfile;
