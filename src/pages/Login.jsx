import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import image from '../assets/idevice-logo-1.jpg';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    type: 'technician',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          email: formData.email,
          password: formData.password,
        }
      );

      if (response.data.type !== formData.type) {
        setError('Incorrect user type selected');
        return;
      }

      localStorage.setItem('user', JSON.stringify(response.data));

      if (response.data.type === 'job_creator') {
        navigate('/job-creator');
      } else if (response.data.type === 'technician') {
        navigate('/technician');
      } else if (response.data.type === 'accountant') {
        navigate('/account-profile');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.68), rgba(15, 23, 42, 0.68)), url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Stack spacing={3} sx={{ width: '100%', maxWidth: 520 }}>
        <Typography variant="h4" textAlign="center" color="common.white" fontWeight={700}>
          Welcome to i Device Solutions Job Management System
        </Typography>

        <Card elevation={8}>
          <CardContent sx={{ p: 4 }}>
            <Stack spacing={3} component="form" onSubmit={handleSubmit}>
              <Typography variant="h5" textAlign="center" fontWeight={700}>
                Login
              </Typography>

              {error && <Alert severity="error">{error}</Alert>}

              <TextField
                type="email"
                label="Email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                fullWidth
              />

              <TextField
                type={showPassword ? 'text' : 'password'}
                label="Password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                fullWidth
                slotProps={{
                  input: {
                    endAdornment: (
                      <IconButton
                        onClick={() => setShowPassword((prev) => !prev)}
                        edge="end"
                        aria-label="toggle password visibility"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    ),
                  },
                }}
              />

              <FormControl>
                <FormLabel>Select User Type</FormLabel>
                <RadioGroup row name="type" value={formData.type} onChange={handleChange}>
                  <FormControlLabel value="technician" control={<Radio />} label="Technician" />
                  <FormControlLabel value="job_creator" control={<Radio />} label="Job Creator" />
                  <FormControlLabel value="accountant" control={<Radio />} label="Accountant" />
                </RadioGroup>
              </FormControl>

              <Button type="submit" variant="contained" size="large">
                Login
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
};

export default Login;
