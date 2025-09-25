import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TablePagination,
  TextField,
  InputAdornment
} from '@mui/material';
import {
  Visibility,
  ArrowBack,
  Search,
  CheckCircle,
  Error,
  Pending
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { getHistoryData, getHistoryDetail } from '../../utils/mockData';

const History = () => {
  const [historyData, setHistoryData] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Load history data (can filter by current user if needed)
    const data = getHistoryData();
    setHistoryData(data);
  }, []);

  const handleViewDetail = (historyId) => {
    const detail = getHistoryDetail(historyId);
    setSelectedHistory(detail);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setSelectedHistory(null);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'failed': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle />;
      case 'failed': return <Error />;
      case 'pending': return <Pending />;
      default: return null;
    }
  };

  const filteredData = historyData.filter(item =>
    item.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedData = filteredData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/send-one')}
            sx={{ mb: 2 }}
          >
            Quay lại
          </Button>
          <Typography variant="h4" color="primary" gutterBottom>
            Lịch sử gửi SMS
          </Typography>
        </Box>
      </Box>

      <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
        <Box sx={{ mb: 3 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Tìm kiếm theo người gửi hoặc nội dung..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Người gửi</strong></TableCell>
                <TableCell><strong>Ngày gửi</strong></TableCell>
                <TableCell><strong>Thời gian</strong></TableCell>
                <TableCell><strong>Tổng số</strong></TableCell>
                <TableCell><strong>Thành công</strong></TableCell>
                <TableCell><strong>Thất bại</strong></TableCell>
                <TableCell><strong>Trạng thái</strong></TableCell>
                <TableCell><strong>Hành động</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.sender}</TableCell>
                  <TableCell>{row.sendDate}</TableCell>
                  <TableCell>{row.sendTime}</TableCell>
                  <TableCell>{row.totalRecipients}</TableCell>
                  <TableCell>
                    <Chip 
                      label={row.successCount} 
                      color="success" 
                      size="small"
                      icon={<CheckCircle />}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={row.failedCount} 
                      color="error" 
                      size="small"
                      icon={<Error />}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.status === 'completed' ? 'Hoàn thành' : row.status}
                      color={getStatusColor(row.status)}
                      icon={getStatusIcon(row.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      color="primary"
                      onClick={() => handleViewDetail(row.id)}
                      size="small"
                    >
                      <Visibility />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Số dòng mỗi trang:"
          labelDisplayedRows={({ from, to, count }) => 
            `${from}-${to} của ${count !== -1 ? count : `hơn ${to}`}`
          }
        />
      </Paper>

      {/* Detail Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" color="primary">
            Chi tiết giao dịch SMS
          </Typography>
        </DialogTitle>
        <DialogContent>
          {selectedHistory && (
            <Box>
              <Box sx={{ mb: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Thông tin chung
                </Typography>
                <Typography><strong>Người gửi:</strong> {selectedHistory.sender}</Typography>
                <Typography><strong>Ngày gửi:</strong> {selectedHistory.sendDate} {selectedHistory.sendTime}</Typography>
                <Typography><strong>Tổng số người nhận:</strong> {selectedHistory.totalRecipients}</Typography>
                <Typography><strong>Thành công:</strong> {selectedHistory.successCount}</Typography>
                <Typography><strong>Thất bại:</strong> {selectedHistory.failedCount}</Typography>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Nội dung tin nhắn:
                </Typography>
                <Paper sx={{ p: 2, bgcolor: 'primary.light', color: 'white' }}>
                  <Typography variant="body2">
                    {selectedHistory.message}
                  </Typography>
                </Paper>
              </Box>

              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Chi tiết từng cuộc gọi API:
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Số điện thoại</strong></TableCell>
                      <TableCell><strong>Tên</strong></TableCell>
                      <TableCell><strong>Trạng thái</strong></TableCell>
                      <TableCell><strong>Thời gian</strong></TableCell>
                      <TableCell><strong>Lỗi</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {selectedHistory.details.map((detail, index) => (
                      <TableRow key={index}>
                        <TableCell>{detail.phone}</TableCell>
                        <TableCell>{detail.name}</TableCell>
                        <TableCell>
                          <Chip
                            label={detail.status === 'success' ? 'Thành công' : 'Thất bại'}
                            color={detail.status === 'success' ? 'success' : 'error'}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>{detail.timestamp}</TableCell>
                        <TableCell>{detail.error || '-'}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Đóng</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default History;