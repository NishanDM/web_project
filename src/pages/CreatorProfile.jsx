import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material';

import JobForm from '../components/JobForm';
import AllJobs from '../components/AllJobs';
import Register from '../components/Register';
import MyJobs from '../components/MyJobs';
import EditProfile from '../components/EditProfile';
import GRN from '../stock_GRN/GRN';
import MakeBill from '../components/MakeBill';
import StockModal from '../stock_GRN/StockModal';
import BillsModal from '../stock_GRN/BillsModal';
import ManualStock from '../stock_GRN/ManualStock';
import LowItemNotifications from '../components/LowItemNotifications';
import BillEdit from '../stock_GRN/BillEdit';
import DamagedParts from '../components/DamagedParts';
import AdvancedPayments from '../components/AdvancedPayments';
import CashHandeling from '../components/cash_handeling/CashHandeling';
import AutoRefresh from '../components/AutoRefresh';
import CustomerEdit from '../components/customer/CustomerEdit';
import MakeWarrantyBill from '../components/MakeWarrantyBill';
import MakeBillForWalkingCustomer from '../components/MakeBillForWalkingCustomer';
import ViewGRN from '../stock_GRN/ViewGRN';
import OnlyTradeItem from '../components/Trade_Items/OnlyTradeItem';

const DRAWER_WIDTH = 220;

const CreatorProfile = () => {
  useEffect(() => {
    const TAB_ID_KEY = 'job_creator_tab_id';

    function generateUUID() {
      return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = crypto.getRandomValues(new Uint8Array(1))[0] % 16;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }

    let tabId = sessionStorage.getItem(TAB_ID_KEY);
    if (!tabId) {
      tabId = generateUUID();
      sessionStorage.setItem(TAB_ID_KEY, tabId);
    }

    console.log("This tab's ID:", tabId);
  }, []);

  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTab, setActiveTab] = useState('welcome');
  const [showRefreshPopup, setShowRefreshPopup] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));
  const handleCloseGRN = () => setActiveTab('welcome');
  const handleCloseViewGRN = () => setActiveTab('welcome');
  const handleCloseMakeBill = () => setActiveTab('welcome');
  const handleCloseMakeBillForWalkingCustomer = () => setActiveTab('welcome');
  const handleCloseMakeWarrantyBill = () => setActiveTab('welcome');
  const handleCloseStock = () => setActiveTab('welcome');
  const handleCloseBillsModal = () => setActiveTab('welcome');
  const handleCloseManualStock = () => setActiveTab('welcome');
  const handleCloseBillEdit = () => setActiveTab('welcome');
  const handleCloseCustomerEdit = () => setActiveTab('welcome');
  const handleCloseDamagedParts = () => setActiveTab('welcome');
  const handleCloseAdvance = () => setActiveTab('welcome');
  const handleCloseCashHandeling = () => setActiveTab('welcome');
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinVerified, setPinVerified] = useState(false);
  const [showBillPinPrompt, setShowBillPinPrompt] = useState(false);
  const [billPinInput, setBillPinInput] = useState('');
  const [billPinVerified, setBillPinVerified] = useState(false);

  const handlePinSubmit = () => {
    if (pinInput === '199733') {
      setPinVerified(true);
      setActiveTab('manual_stock');
      setShowPinPrompt(false);
    } else {
      alert('Incorrect PIN! Access denied.');
      setPinInput('');
    }
  };

  const handleBillPinSubmit = () => {
    if (billPinInput === '2883') {
      setBillPinVerified(true);
      setActiveTab('bill_edit');
      setShowBillPinPrompt(false);
    } else {
      alert('Incorrect PIN! Access denied.');
      setBillPinInput('');
    }
  };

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

  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to log out?');
    if (confirmLogout) {
      localStorage.removeItem('user');
      navigate('/');
    }
  };

  const navItems = [
    { id: 'refresh', label: 'REFRESH' },
    { id: 'createJob', label: 'NEW-JOB' },
    { id: 'myJobs', label: 'MY-JOBS' },
    { id: 'allJobs', label: 'ALL-JOBS' },
    { id: 'registerTechnician', label: 'REGISTER' },
    { id: 'grn', label: 'GRN' },
    { id: 'view_grn', label: 'VIEW GRN' },
    { id: 'bill', label: 'BILL' },
    { id: 'warranty_bill', label: 'WRNTY-BILL' },
    { id: 'walking_customer_bill', label: 'WALK-CUST' },
    { id: 'only_trade_item', label: 'TRADE-ITEMS' },
    { id: 'stock', label: 'STOCK' },
    { id: 'invoices', label: 'INVOICE' },
    { id: 'damaged_parts', label: 'DAMAGE' },
    { id: 'advanced_payments', label: 'ADV-PAY' },
    { id: 'cash_handeling', label: 'TRANSACTIONS' },
    { id: 'bill_edit', label: 'BILL-EDIT' },
    { id: 'manual_stock', label: 'STOCK-EDIT' },
    { id: 'edit_customer', label: 'EDIT-CUTOMER' },
  ];

  const onNavClick = (id) => {
    if (id === 'refresh') {
      setShowRefreshPopup(true);
    } else if (id === 'manual_stock') {
      setPinInput('');
      setShowPinPrompt(true);
    } else if (id === 'bill_edit') {
      setBillPinInput('');
      setShowBillPinPrompt(true);
    } else {
      setActiveTab(id);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      <AppBar position="fixed">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>
            Job Creator Dashboard
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2" sx={{ display: { xs: 'none', md: 'block' } }}>
              {user?.email}
            </Typography>
            <Avatar onClick={() => setActiveTab('editProfile')} sx={{ cursor: 'pointer' }}>
              {user?.username?.[0] || 'J'}
            </Avatar>
            <Button onClick={handleLogout} color="error" variant="contained">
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
            <ListItemButton key={id} selected={activeTab === id} onClick={() => onNavClick(id)} sx={{ borderRadius: 1, mb: 0.5 }}>
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ pt: 10, px: 3, pb: 3 }}>
        {activeTab === 'welcome' && (
          <>
            <Stack spacing={1} alignItems="center" sx={{ mb: 3 }}>
              <Typography variant="h4" fontWeight={700} textAlign="center">
                Welcome, {user?.username}!
              </Typography>
              <Typography color="text.secondary" textAlign="center">
                Move your cursor to left to manage jobs, technicians, and your profile.
              </Typography>
            </Stack>
            <LowItemNotifications />
          </>
        )}
        {activeTab === 'createJob' && <JobForm />}
        {activeTab === 'myJobs' && <MyJobs />}
        {activeTab === 'allJobs' && <AllJobs />}
        {activeTab === 'registerTechnician' && <Register />}
        {activeTab === 'editProfile' && <EditProfile />}
        {activeTab === 'grn' && <GRN onClose={handleCloseGRN} />}
        {activeTab === 'view_grn' && <ViewGRN onClose={handleCloseViewGRN} />}
        {activeTab === 'bill' && <MakeBill onClose={handleCloseMakeBill} />}
        {activeTab === 'warranty_bill' && <MakeWarrantyBill onClose={handleCloseMakeWarrantyBill} />}
        {activeTab === 'walking_customer_bill' && <MakeBillForWalkingCustomer onClose={handleCloseMakeBillForWalkingCustomer} />}
        {activeTab === 'only_trade_item' && <OnlyTradeItem open={true} onClose={() => setActiveTab('welcome')} />}
        {activeTab === 'stock' && <StockModal onClose={handleCloseStock} />}
        {activeTab === 'invoices' && <BillsModal onClose={handleCloseBillsModal} />}
        {activeTab === 'manual_stock' && pinVerified && (
          <ManualStock
            onClose={() => {
              handleCloseManualStock();
              setPinVerified(false);
            }}
          />
        )}
        {activeTab === 'bill_edit' && billPinVerified && <BillEdit onClose={() => handleCloseBillEdit()} />}
        {activeTab === 'damaged_parts' && <DamagedParts onClose={handleCloseDamagedParts} />}
        {activeTab === 'advanced_payments' && <AdvancedPayments onClose={handleCloseAdvance} />}
        {activeTab === 'cash_handeling' && <CashHandeling onClose={handleCloseCashHandeling} />}
        {activeTab === 'edit_customer' && <CustomerEdit onClose={handleCloseCustomerEdit} />}
      </Box>

      {showRefreshPopup && <AutoRefresh onClose={() => setShowRefreshPopup(false)} />}

      <Dialog open={showPinPrompt} onClose={() => setShowPinPrompt(false)}>
        <DialogTitle>Enter Security PIN</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            fullWidth
            label="PIN"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowPinPrompt(false)}>Cancel</Button>
          <Button onClick={handlePinSubmit} variant="contained">
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showBillPinPrompt} onClose={() => setShowBillPinPrompt(false)}>
        <DialogTitle>Enter Security PIN for Bill Edit</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            type="password"
            value={billPinInput}
            onChange={(e) => setBillPinInput(e.target.value)}
            fullWidth
            label="PIN"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowBillPinPrompt(false)}>Cancel</Button>
          <Button onClick={handleBillPinSubmit} variant="contained">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CreatorProfile;
