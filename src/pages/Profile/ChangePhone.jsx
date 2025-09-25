import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment
} from '@mui/material';
import {
  Phone,
  ArrowBack
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const ChangePhone = () => {
  const [newPhone, setNewPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { updatePhone, user } = useAuth();
  const navigate = useNavigate();

  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10,11}$/;
    return phoneRegex.test(phone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    if (!newPhone) {
      setError('Vui lòng nhập số điện thoại mới');
      setLoading(false);
      return;
    }

    if (!validatePhone(newPhone)) {
      setError('Số điện thoại không hợp lệ (10-11 số)');
      setLoading(false);
      return;
    }

    if (newPhone === user.phone) {
      setError('Số điện thoại mới giống số hiện tại');
      setLoading(false);
      return;
    }

    const result = updatePhone(newPhone);
    
    if (result.success) {
      setMessage('Đổi số điện thoại thành công!');
      setNewPhone('');
    } else {
      setError('Có lỗi xảy ra, vui lòng thử lại');
    }
    
    setLoading(false);
  };

  return (
    <Container component="main" maxWidth="sm">
      <Box sx={{ marginTop: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/send-one')}
          sx={{ mb: 2 }}
        >
          Quay lại
        </Button>
        
        <Paper elevation={3} sx={{ padding: 4, borderRadius: 2 }}>
          <Typography component="h1" variant="h4" color="primary" gutterBottom>
            Đổi số điện thoại
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
            Tài khoản: <strong>{user?.username}</strong>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Số điện thoại hiện tại: <strong>{user?.phone}</strong>
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {message && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {message}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Số điện thoại mới"
              type="tel"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="0123456789"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Phone color="action" />
                  </InputAdornment>
                ),
              }}
              helperText="Nhập số điện thoại gồm 10-11 chữ số"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, py: 1.5 }}
              disabled={loading}
            >
              {loading ? 'Đang cập nhật...' : 'Đổi số điện thoại'}
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default ChangePhone;