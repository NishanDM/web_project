import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import axios from 'axios';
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
import MyJobsForTechnician from '../components/for_technician/MyJobsForTechnician';
import EditProfile from '../components/EditProfile';
import MacGRN from '../stock_GRN/MacGRN';
import MacStock from '../stock_GRN/MacStock';
import TharinduPerformance from '../performance/TharinduPerformance';
import AutoRefresh from '../components/AutoRefresh';
import MacStockEdit from '../stock_GRN/MacStockEdit';
import AssetGRN from '../stock_GRN/AssetGRN';
import ViewAssetStock from '../stock_GRN/ViewAssetStock';
import FullStockModalForTharindu from '../components/Tharindu_Folder/FullStockModalForTharindu';

const socket = io(import.meta.env.VITE_API_URL);
const DRAWER_WIDTH = 220;

const TechnicianProfile = () => {
  const navigate = useNavigate();
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTab, setActiveTab] = useState('welcome');
  const [showRefreshPopup, setShowRefreshPopup] = useState(false);
  const [unreadChatCount, setUnreadChatCount] = useState(0);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const user = JSON.parse(localStorage.getItem('user'));
  const handleCloseGRN = () => setActiveTab('welcome');
  const handleCloseAssetGRN = () => setActiveTab('welcome');
  const handleCloseTharinduPerformance = () => setActiveTab('welcome');
  const handleCloseStock = () => setActiveTab('welcome');
  const handleCloseAssetStock = () => setActiveTab('welcome');
  const handleCloseStockEdit = () => setActiveTab('welcome');
  const handleCloseFullStockModalForTharindu = () => setActiveTab('welcome');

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

  useEffect(() => {
    if (!user || user.type !== 'technician') navigate('/');
  }, [user, navigate]);

  useEffect(() => {
    if (!user?.username) return;

    socket.emit('join', user.username);

    const handleNewChat = (chat) => {
      if (chat.to === user.username && activeTab !== 'contactCreator') {
        setUnreadChatCount((prev) => prev + 1);
      }
    };
    socket.on('newMessage', handleNewChat);

    const handleNewNotif = () => setUnreadNotifications((prev) => prev + 1);
    socket.on(`notificationToTech-${user.username}`, handleNewNotif);

    const pollInterval = setInterval(async () => {
      try {
        const [chatRes, notifRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_URL}/api/chat/unread/${user.username}`),
          axios.get(`${import.meta.env.VITE_API_URL}/api/notifications/unread/${user.username}`),
        ]);
        setUnreadChatCount(chatRes.data.count || 0);
        setUnreadNotifications(notifRes.data.count || 0);
      } catch (err) {
        console.error('Polling error:', err);
      }
    }, 10000);

    return () => {
      socket.off('newMessage', handleNewChat);
      socket.off(`notificationToTech-${user.username}`, handleNewNotif);
      clearInterval(pollInterval);
    };
  }, [user?.username, activeTab]);

  useEffect(() => {
    if (activeTab === 'contactCreator' && user?.username) {
      const markRead = async () => {
        try {
          await axios.post(`${import.meta.env.VITE_API_URL}/api/chat/mark-read`, {
            from: '',
            to: user.username,
          });
          setUnreadChatCount(0);
        } catch (err) {
          console.error(err);
        }
      };
      markRead();
    }
  }, [activeTab, user?.username]);

  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to log out?');
    if (confirmLogout) {
      localStorage.removeItem('user');
      navigate('/');
    }
  };

  const navItems =
    user?.username === 'Tharindu Sandaruwan'
      ? [
          { id: 'refresh', label: 'Refresh' },
          { id: 'viewJobs', label: 'My Jobs' },
          { id: 'editProfile', label: 'Edit Profile' },
          { id: 'mac_grn', label: 'Mac GRN' },
          { id: 'asset_grn', label: 'Asset GRN' },
          { id: 'tharindu_performance', label: 'Performance' },
          { id: 'mac_stock', label: 'Mac Stock' },
          { id: 'asset_stock', label: 'Asset Stock' },
          { id: 'full_stock', label: 'Full Stock' },
          { id: 'mac_stock_edit', label: 'Mac Stock Edit' },
        ]
      : [
          { id: 'refresh', label: 'Refresh' },
          { id: 'viewJobs', label: 'My Jobs' },
          { id: 'editProfile', label: 'Edit Profile' },
        ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      <AppBar position="fixed">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" fontWeight={700}>
            Technician Dashboard
          </Typography>

          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2" sx={{ display: { xs: 'none', md: 'block' } }}>
              {user?.email}
            </Typography>
            <Typography variant="body2" sx={{ display: { xs: 'none', md: 'block' } }}>
              {user?.type}
            </Typography>
            <Avatar sx={{ cursor: 'pointer' }} onClick={() => setActiveTab('editProfile')}>
              {user?.username?.[0] || 'T'}
            </Avatar>
            <Button variant="contained" color="error" onClick={handleLogout}>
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
            <Typography variant="h4" fontWeight={700} textAlign="center">
              Welcome, {user?.username}!
            </Typography>
            <Typography color="text.secondary" textAlign="center">
              Move your cursor to left open the navigation bar.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Unread chat: {unreadChatCount} | Notifications: {unreadNotifications}
            </Typography>
          </Stack>
        )}
        {activeTab === 'viewJobs' && <MyJobsForTechnician />}
        {activeTab === 'editProfile' && <EditProfile />}
        {activeTab === 'mac_grn' && <MacGRN onClose={handleCloseGRN} />}
        {activeTab === 'asset_grn' && <AssetGRN onClose={handleCloseAssetGRN} />}
        {activeTab === 'tharindu_performance' && <TharinduPerformance onclose={() => handleCloseTharinduPerformance(false)} />}
        {activeTab === 'mac_stock' && <MacStock onClose={handleCloseStock} />}
        {activeTab === 'asset_stock' && <ViewAssetStock onClose={handleCloseAssetStock} />}
        {activeTab === 'full_stock' && <FullStockModalForTharindu onClose={handleCloseFullStockModalForTharindu} />}
        {activeTab === 'mac_stock_edit' && <MacStockEdit onClose={handleCloseStockEdit} />}
      </Box>

      {showRefreshPopup && <AutoRefresh onClose={() => setShowRefreshPopup(false)} />}
    </Box>
  );
};

export default TechnicianProfile;
