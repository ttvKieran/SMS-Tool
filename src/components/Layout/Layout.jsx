import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Menu,
    MenuItem,
    IconButton,
    Avatar
} from '@mui/material';
import {
    AccountCircle,
    ExitToApp,
    Send,
    History,
    Lock,
    Phone,
    Person
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const Layout = ({ children }) => {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
        handleClose();
    };

    const handleNavigation = (path) => {
        navigate(path);
        handleClose();
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <AppBar position="static" elevation={2}>
                <Toolbar sx={{ justifyContent: 'end' }}>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Button
                            color="inherit"
                            startIcon={<Send />}
                            onClick={() => navigate('/send-one')}
                            sx={{
                                backgroundColor: isActive('/send-one') ? 'rgba(255,255,255,0.1)' : 'transparent',
                                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                            }}
                        >
                            Gửi SMS
                        </Button>

                        <Button
                            color="inherit"
                            startIcon={<Send />}
                            onClick={() => navigate('/send-all')}
                            sx={{
                                backgroundColor: isActive('/send-all') ? 'rgba(255,255,255,0.1)' : 'transparent',
                                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                            }}
                        >
                            Gửi hàng loạt
                        </Button>

                        <Button
                            color="inherit"
                            startIcon={<History />}
                            onClick={() => navigate('/history')}
                            sx={{
                                backgroundColor: isActive('/history') ? 'rgba(255,255,255,0.1)' : 'transparent',
                                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                            }}
                        >
                            Lịch sử
                        </Button>

                        <Button
                            color="inherit"
                            startIcon={<Person />}
                            onClick={() => navigate('/profile')}
                            sx={{
                                backgroundColor: isActive('/profile') ? 'rgba(255,255,255,0.1)' : 'transparent',
                                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
                            }}
                        >
                            Hồ sơ
                        </Button>

                        <IconButton
                            size="large"
                            aria-label="account of current user"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={handleMenu}
                            color="inherit"
                        >
                            <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 32, height: 32 }}>
                                <AccountCircle />
                            </Avatar>
                        </IconButton>

                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorEl}
                            anchorOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            keepMounted
                            transformOrigin={{
                                vertical: 'top',
                                horizontal: 'right',
                            }}
                            open={Boolean(anchorEl)}
                            onClose={handleClose}
                        >
                            <MenuItem onClick={() => handleNavigation('/profile')}>
                                <Person sx={{ mr: 1 }} /> Hồ sơ cá nhân
                            </MenuItem>
                            <MenuItem onClick={() => handleNavigation('/change-password')}>
                                <Lock sx={{ mr: 1 }} /> Đổi mật khẩu
                            </MenuItem>
                            <MenuItem onClick={() => handleNavigation('/change-phone')}>
                                <Phone sx={{ mr: 1 }} /> Đổi số điện thoại
                            </MenuItem>
                            <MenuItem onClick={handleLogout}>
                                <ExitToApp sx={{ mr: 1 }} /> Đăng xuất
                            </MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>

            <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
                {children}
            </Box>
        </Box>
    );
};

export default Layout;