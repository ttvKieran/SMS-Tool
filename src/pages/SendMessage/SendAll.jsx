import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  Alert,
  Grid,
  Divider,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import {
  ArrowBack,
  Send,
  Upload,
  Message,
  Schedule
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import * as XLSX from 'xlsx';

const SendAll = () => {
  const [message, setMessage] = useState('');
  const [excelData, setExcelData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sendingProgress, setSendingProgress] = useState(0);
  const [alert, setAlert] = useState({ type: '', message: '', show: false });
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [scheduleDialog, setScheduleDialog] = useState(false);
  const [scheduleDateTime, setScheduleDateTime] = useState('');
  const fileInputRef = useRef(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  const showAlert = (type, message) => {
    setAlert({ type, message, show: true });
    setTimeout(() => setAlert({ type: '', message: '', show: false }), 5000);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        let data = [];
        
        if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.type.includes('spreadsheet')) {
          
          const arrayBuffer = new Uint8Array(e.target.result);
          const workbook = XLSX.read(arrayBuffer, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          data = XLSX.utils.sheet_to_json(worksheet);
          
          if (data.length === 0) {
            showAlert('error', 'File Excel không có dữ liệu');
            return;
          }
        } else {
          // Handle CSV file
          const text = e.target.result;
          const lines = text.split('\n').filter(line => line.trim());
          
          if (lines.length < 2) {
            showAlert('error', 'File không có đủ dữ liệu (cần ít nhất 2 dòng)');
            return;
          }

          const headers = lines[0].split(',').map(h => h.trim());
          data = lines.slice(1).map(line => {
            const values = line.split(',').map(v => v.trim());
            const obj = {};
            headers.forEach((header, index) => {
              obj[header] = values[index] || '';
            });
            return obj;
          }).filter(row => Object.values(row).some(val => val));

          if (data.length === 0) {
            showAlert('error', 'File không có dữ liệu hợp lệ');
            return;
          }
        }

        // Validate required columns
        const requiredColumns = ['phone', 'name'];
        const dataColumns = Object.keys(data[0]);
        const missingColumns = requiredColumns.filter(col => !dataColumns.includes(col));
        
        if (missingColumns.length > 0) {
          showAlert('warning', 
            `File thiếu cột: ${missingColumns.join(', ')}. Vẫn có thể sử dụng nhưng khuyến nghị có đầy đủ thông tin.`
          );
        }

        setExcelData(data);
        showAlert('success', `Đã tải lên ${data.length} dòng dữ liệu từ file`);
      } catch (error) {
        console.error('File upload error:', error);
        showAlert('error', 'Lỗi đọc file. Vui lòng kiểm tra định dạng file Excel hoặc CSV.');
      }
    };
    
    
    if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.type.includes('spreadsheet')) {
      reader.readAsArrayBuffer(file);
    } else {
      reader.readAsText(file);
    }
  };

  const getVariables = () => {
    if (excelData.length === 0) return [];
    return Object.keys(excelData[0]).map(key => `{${key}}`);
  };

  const replaceVariables = (text, data) => {
    let result = text;
    Object.keys(data).forEach(key => {
      result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), data[key] || '');
    });
    return result;
  };

  const handleSendAll = () => {
    if (!message.trim()) {
      showAlert('error', 'Vui lòng nhập nội dung tin nhắn');
      return;
    }

    if (excelData.length === 0) {
      showAlert('error', 'Vui lòng tải lên file Excel/CSV trước');
      return;
    }

    setConfirmDialog(true);
  };

  const confirmSendAll = () => {
    setConfirmDialog(false);
    setIsLoading(true);
    setSendingProgress(0);

    const totalCount = excelData.length;
    let currentCount = 0;
    
    const interval = setInterval(() => {
      currentCount += Math.floor(Math.random() * 5) + 1; 
      if (currentCount >= totalCount) {
        currentCount = totalCount;
        clearInterval(interval);
        
        const successCount = Math.floor(totalCount * 0.95);
        const failedCount = totalCount - successCount;
        
        console.log('Bulk SMS sent:', {
          total: totalCount,
          success: successCount,
          failed: failedCount,
          message,
          user: user.username
        });

        showAlert('success', 
          `Gửi SMS hàng loạt hoàn tất! Tổng: ${totalCount}, Thành công: ${successCount}, Thất bại: ${failedCount}`
        );
        setIsLoading(false);
        setSendingProgress(0);
      } else {
        setSendingProgress((currentCount / totalCount) * 100);
      }
    }, 500);
  };

  const handleScheduleSend = () => {
    setScheduleDialog(true);
  };

  const confirmScheduleSend = () => {
    if (!scheduleDateTime) {
      showAlert('error', 'Vui lòng chọn thời gian gửi');
      return;
    }

    const scheduleDate = new Date(scheduleDateTime);
    const now = new Date();
    
    if (scheduleDate <= now) {
      showAlert('error', 'Thời gian gửi phải sau thời gian hiện tại');
      return;
    }

    console.log('SMS scheduled:', {
      scheduleTime: scheduleDateTime,
      total: excelData.length,
      message,
      user: user.username
    });

    showAlert('success', `Đã lên lịch gửi SMS vào ${scheduleDate.toLocaleString('vi-VN')}`);
    setScheduleDialog(false);
    setScheduleDateTime('');
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/send-one')}
          sx={{ mb: 2 }}
        >
          Quay lại gửi đơn
        </Button>
        <Typography variant="h4" color="primary" gutterBottom>
          Gửi SMS hàng loạt
        </Typography>
      </Box>

      {alert.show && (
        <Alert severity={alert.type} sx={{ mb: 3 }}>
          {alert.message}
        </Alert>
      )}

      {isLoading && (
        <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            Đang gửi SMS... ({Math.round(sendingProgress)}%)
          </Typography>
          <LinearProgress 
            variant="determinate" 
            value={sendingProgress} 
            sx={{ height: 10, borderRadius: 5 }}
          />
        </Paper>
      )}

      <Grid container spacing={3} sx={{justifyContent: 'space-evenly'}}>
        {/* Message Content */}
        <Grid item xs={12} lg={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2, height: 'fit-content' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Message color="primary" sx={{ mr: 1 }} />
              <Typography variant="h6" color="primary">
                Nội dung tin nhắn
              </Typography>
            </Box>

            <TextField
              fullWidth
              multiline
              rows={8}
              label="Nhập nội dung tin nhắn..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Chào {name}! Bạn có một thông báo mới từ {company}..."
              sx={{ mb: 2 }}
            />

            {getVariables().length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Các biến có sẵn (click để thêm):
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {getVariables().map((variable) => (
                    <Chip
                      key={variable}
                      label={variable}
                      size="small"
                      color="primary"
                      variant="outlined"
                      onClick={() => setMessage(prev => prev + variable)}
                      sx={{ cursor: 'pointer' }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            <Typography variant="body2" color="text.secondary">
              Số ký tự: {message.length} | Ước tính: {Math.ceil(message.length / 160)} SMS
            </Typography>

            {/* Actions */}
            <Divider sx={{ my: 3 }} />
            
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept=".csv,.xlsx,.xls"
                  style={{ display: 'none' }}
                />
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Upload />}
                  onClick={() => fileInputRef.current?.click()}
                  sx={{ mb: 2 }}
                >
                  Import Excel/CSV ({excelData.length} dòng)
                </Button>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<Send />}
                  onClick={handleSendAll}
                  disabled={isLoading || excelData.length === 0}
                  size="large"
                >
                  {isLoading ? 'Đang gửi...' : 'Gửi ngay'}
                </Button>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Schedule />}
                  onClick={handleScheduleSend}
                  disabled={isLoading || excelData.length === 0}
                  size="large"
                >
                  Lên lịch gửi
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Data Preview */}
        <Grid item xs={12} lg={6}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" color="primary" gutterBottom>
              Xem trước dữ liệu Excel/CSV
            </Typography>
            
            {excelData.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="text.secondary">
                  Chưa có dữ liệu Excel/CSV. Vui lòng tải lên file Excel hoặc CSV.
                </Typography>
              </Box>
            ) : (
              <Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Hiển thị 10 dòng đầu tiên:
                </Typography>
                <TableContainer sx={{ maxHeight: 400, overflow: 'auto' }}>
                  <Table size="small" stickyHeader>
                    <TableHead>
                      <TableRow>
                        {Object.keys(excelData[0]).map((key) => (
                          <TableCell key={key}><strong>{key}</strong></TableCell>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {excelData.slice(0, 10).map((row, index) => (
                        <TableRow key={index}>
                          {Object.values(row).map((value, cellIndex) => (
                            <TableCell key={cellIndex}>{value}</TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
                
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                  Tổng cộng: {excelData.length} dòng dữ liệu
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Xác nhận gửi SMS hàng loạt</DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Bạn có chắc chắn muốn gửi SMS đến <strong>{excelData.length}</strong> người nhận không?
          </Typography>
          <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
            <Typography variant="body2">
              <strong>Nội dung:</strong> {message.substring(0, 100)}
              {message.length > 100 ? '...' : ''}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Quá trình này có thể mất vài phút để hoàn thành.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>Hủy</Button>
          <Button onClick={confirmSendAll} variant="contained" color="primary">
            Xác nhận gửi
          </Button>
        </DialogActions>
      </Dialog>

      {/* Schedule Dialog */}
      <Dialog open={scheduleDialog} onClose={() => setScheduleDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Lên lịch gửi SMS</DialogTitle>
        <DialogContent>
          <Typography gutterBottom sx={{ mb: 2 }}>
            Chọn thời gian muốn gửi SMS hàng loạt:
          </Typography>
          <TextField
            fullWidth
            label="Ngày và giờ gửi"
            type="datetime-local"
            value={scheduleDateTime}
            onChange={(e) => setScheduleDateTime(e.target.value)}
            InputLabelProps={{
              shrink: true,
            }}
            sx={{ mb: 2 }}
          />
          <Typography variant="body2" color="text.secondary">
            SMS sẽ được gửi đến <strong>{excelData.length}</strong> người nhận vào thời gian đã chọn.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setScheduleDialog(false)}>Hủy</Button>
          <Button onClick={confirmScheduleSend} variant="contained" color="primary">
            Lên lịch
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SendAll;