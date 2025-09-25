import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip
} from '@mui/material';
import {
  ArrowBack,
  Person,
  Phone,
  Lock,
  Email,
  AccountCircle,
  SecurityOutlined,
  PhoneAndroid,
  Edit,
  AdminPanelSettings
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleChangePassword = () => {
    navigate('/change-password');
  };

  const handleChangePhone = () => {
    navigate('/change-phone');
  };

  const getInitials = (username) => {
    if (!username) return 'U';
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/send-one')}
          sx={{ mb: 2 }}
        >
          Quay lại
        </Button>
        <Typography variant="h4" color="primary" gutterBottom>
          Hồ sơ người dùng
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{justifyContent: 'space-evenly'}}>
        {/* User Info Card */}
        {/* <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.main',
                fontSize: '2rem',
                mb: 2,
                mx: 'auto'
              }}
            >
              {getInitials(user?.username)}
            </Avatar>
            <Typography variant="h5" color="primary" gutterBottom>
              {user?.username}
            </Typography>
            <Chip
              icon={<AdminPanelSettings />}
              label={user?.username === 'admin' ? 'Quản trị viên' : 'Người dùng'}
              color={user?.username === 'admin' ? 'primary' : 'secondary'}
              sx={{ mb: 2 }}
            />
            <Typography variant="body2" color="text.secondary">
              Thành viên từ tháng 12/2024
            </Typography>
          </Paper>
        </Grid> */}

        {/* User Details */}
        <Grid item xs={12} md={8} sx={{width: '100%'}}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" color="primary" gutterBottom>
              Thông tin chi tiết
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <List>
              <ListItem>
                <ListItemIcon>
                  <Person color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Tên đăng nhập"
                  secondary={user?.username || 'Không xác định'}
                />
              </ListItem>
              
              <ListItem>
                <ListItemIcon>
                  <Phone color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Số điện thoại"
                  secondary={user?.phone || 'Chưa cập nhật'}
                />
                <Button
                  startIcon={<Edit />}
                  onClick={handleChangePhone}
                  size="small"
                >
                  Thay đổi
                </Button>
              </ListItem>

              <ListItem>
                <ListItemIcon>
                  <Email color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Email"
                  secondary={user?.email || 'Chưa cập nhật'}
                />
              </ListItem>

              <ListItem>
                <ListItemIcon>
                  <Lock color="primary" />
                </ListItemIcon>
                <ListItemText
                  primary="Mật khẩu"
                  secondary="••••••••••"
                />
                <Button
                  startIcon={<Edit />}
                  onClick={handleChangePassword}
                  size="small"
                >
                  Thay đổi
                </Button>
              </ListItem>
            </List>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} sx={{width: '100%', justifyContent: 'space-between'}}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" color="primary" gutterBottom>
              Hành động nhanh
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={2} sx={{justifyContent: 'center'}}>
              <Grid item xs={12} sm={6} md={3}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', pb: 1 }}>
                    <SecurityOutlined 
                      color="primary" 
                      sx={{ fontSize: 40, mb: 1 }} 
                    />
                    <Typography variant="h6" gutterBottom>
                      Bảo mật
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Thay đổi mật khẩu để bảo vệ tài khoản
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'center', pt: 0 }}>
                    <Button 
                      onClick={handleChangePassword}
                      variant="contained"
                      size="small"
                    >
                      Đổi mật khẩu
                    </Button>
                  </CardActions>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', pb: 1 }}>
                    <PhoneAndroid 
                      color="primary" 
                      sx={{ fontSize: 40, mb: 1 }} 
                    />
                    <Typography variant="h6" gutterBottom>
                      Liên lạc
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Cập nhật số điện thoại liên lạc
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'center', pt: 0 }}>
                    <Button 
                      onClick={handleChangePhone}
                      variant="contained"
                      size="small"
                    >
                      Đổi số ĐT
                    </Button>
                  </CardActions>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', pb: 1 }}>
                    <AccountCircle 
                      color="primary" 
                      sx={{ fontSize: 40, mb: 1 }} 
                    />
                    <Typography variant="h6" gutterBottom>
                      Lịch sử
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Xem lịch sử gửi SMS của bạn
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'center', pt: 0 }}>
                    <Button 
                      onClick={() => navigate('/history')}
                      variant="outlined"
                      size="small"
                    >
                      Xem lịch sử
                    </Button>
                  </CardActions>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card variant="outlined" sx={{ height: '100%' }}>
                  <CardContent sx={{ textAlign: 'center', pb: 1 }}>
                    <Person 
                      color="primary" 
                      sx={{ fontSize: 40, mb: 1 }} 
                    />
                    <Typography variant="h6" gutterBottom>
                      SMS Tool
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Bắt đầu gửi tin nhắn ngay
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'center', pt: 0 }}>
                    <Button 
                      onClick={() => navigate('/send-one')}
                      variant="outlined"
                      size="small"
                    >
                      Gửi SMS
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

      </Grid>
    </Container>
  );
};

export default Profile;