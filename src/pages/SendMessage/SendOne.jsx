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
  DialogActions
} from '@mui/material';
import {
  ArrowBack,
  Send,
  Upload,
  Science,
  Person,
  Message
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import * as XLSX from 'xlsx';

const SendOne = () => {
  const [message, setMessage] = useState('');
  const [testPhone, setTestPhone] = useState('');
  const [excelData, setExcelData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '', show: false });
  const [confirmDialog, setConfirmDialog] = useState(false);
  const fileInputRef = useRef(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    // Set default test phone to user's phone
    if (user) {
      setTestPhone(user.phone);
    }
  }, [user]);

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
        // Check if it's Excel file
        if (file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.type.includes('spreadsheet')) {
          // Handle Excel file
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          
          if (jsonData.length === 0) {
            showAlert('error', 'File Excel không có dữ liệu');
            return;
          }

          setExcelData(jsonData);
          showAlert('success', `Đã tải lên ${jsonData.length} dòng dữ liệu từ Excel`);
        } else {
          // Handle CSV file
          const text = e.target.result;
          const lines = text.split('\n').filter(line => line.trim());
          
          if (lines.length < 2) {
            showAlert('error', 'File không có đủ dữ liệu (cần ít nhất 2 dòng)');
            return;
          }

          const headers = lines[0].split(',').map(h => h.trim());
          const data = lines.slice(1).map(line => {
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

          setExcelData(data);
          showAlert('success', `Đã tải lên ${data.length} dòng dữ liệu từ CSV`);
        }
      } catch (error) {
        showAlert('error', 'Lỗi đọc file. Vui lòng kiểm tra định dạng file Excel hoặc CSV.');
      }
    };
    
    // Read as ArrayBuffer for Excel files, as Text for CSV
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
      result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), data[key]);
    });
    return result;
  };

  const handleTestSend = () => {
    if (!message.trim()) {
      showAlert('error', 'Vui lòng nhập nội dung tin nhắn');
      return;
    }

    if (!testPhone.trim()) {
      showAlert('error', 'Vui lòng nhập số điện thoại test');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let testMessage = message;
      if (excelData.length > 0) {
        // Use first row data for testing
        testMessage = replaceVariables(message, excelData[0]);
      }

      console.log('Test SMS sent:', {
        phone: testPhone,
        message: testMessage,
        user: user.username
      });

      showAlert('success', `Test SMS đã được gửi đến ${testPhone}`);
      setIsLoading(false);
    }, 2000);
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

    // Simulate bulk sending
    setTimeout(() => {
      const totalCount = excelData.length;
      const successCount = Math.floor(totalCount * 0.95); // 95% success rate
      const failedCount = totalCount - successCount;

      console.log('Bulk SMS sent:', {
        total: totalCount,
        success: successCount,
        failed: failedCount,
        message,
        user: user.username
      });

      showAlert('success', 
        `Gửi SMS hàng loạt thành công! Tổng: ${totalCount}, Thành công: ${successCount}, Thất bại: ${failedCount}`
      );
      setIsLoading(false);
    }, 5000);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/send-one')}
          sx={{ mb: 2 }}
        >
          Trang chủ
        </Button>
        <Typography variant="h4" color="primary" gutterBottom>
          Gửi tin nhắn
        </Typography>
      </Box>

      {alert.show && (
        <Alert severity={alert.type} sx={{ mb: 3 }}>
          {alert.message}
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Message Content Box */}
        <Grid item xs={12} md={12} sx={{width: '100%'}}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Message color="primary" sx={{ mr: 1 }} />
              <Typography variant="h6" color="primary">
                Nội dung tin nhắn
              </Typography>
            </Box>

            <TextField
              fullWidth
              multiline
              rows={6}
              label="Nhập nội dung tin nhắn..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Chào {name}! Bạn có một thông báo mới từ {company}..."
              sx={{ mb: 2 }}
            />

            {getVariables().length > 0 && (
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Các biến có sẵn:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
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
          </Paper>
        </Grid>

        {/* Actions */}
        <Grid item xs={12} md={4} sx={{width: '100%'}}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" color="primary" gutterBottom>
              Hành động
            </Typography>

            {/* Excel Upload */}
            <Box sx={{ mb: 3 }}>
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
                sx={{ mb: 1 }}
              >
                Import Excel/CSV
              </Button>
              <Typography variant="caption" color="text.secondary">
                {excelData.length > 0 
                  ? `Đã tải ${excelData.length} dòng dữ liệu`
                  : 'Chưa có file Excel/CSV nào'
                }
                <br />
                <strong>Định dạng file:</strong> Excel (.xlsx, .xls) hoặc CSV (.csv)
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Test Send */}
            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                label="Số điện thoại test"
                value={testPhone}
                onChange={(e) => setTestPhone(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="0123456789"
                size="small"
                sx={{ mb: 2 }}
              />
              <Button
                fullWidth
                variant="outlined"
                color="secondary"
                startIcon={<Science />}
                onClick={handleTestSend}
                disabled={isLoading}
                sx={{ mb: 1 }}
              >
                {isLoading ? 'Đang gửi...' : 'Gửi test 1 người'}
              </Button>
              <Typography variant="caption" color="text.secondary">
                Gửi tin nhắn mẫu đến số điện thoại test
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Send All */}
            <Button
              fullWidth
              variant="contained"
              startIcon={<Send />}
              onClick={handleSendAll}
              disabled={isLoading || excelData.length === 0}
              size="large"
            >
              {isLoading ? 'Đang gửi...' : 'Gửi hàng loạt'}
            </Button>
          </Paper>
        </Grid>
      </Grid>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={() => setConfirmDialog(false)}>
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
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDialog(false)}>Hủy</Button>
          <Button onClick={confirmSendAll} variant="contained" color="primary">
            Xác nhận gửi
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SendOne;