// Mock data for SMS history
export const mockHistoryData = [
  {
    id: 1,
    sender: 'admin',
    sendDate: '2024-12-20',
    sendTime: '10:30:00',
    totalRecipients: 150,
    successCount: 145,
    failedCount: 5,
    message: 'Chúc mừng năm mới 2024! Chúc {name} và gia đình thật nhiều sức khỏe và hạnh phúc.',
    status: 'completed',
    details: [
      { phone: '0123456789', name: 'Nguyễn Văn A', status: 'success', timestamp: '10:30:01' },
      { phone: '0987654321', name: 'Trần Thị B', status: 'success', timestamp: '10:30:02' },
      { phone: '0345678901', name: 'Lê Văn C', status: 'failed', timestamp: '10:30:03', error: 'Invalid phone number' },
      { phone: '0567890123', name: 'Phạm Thị D', status: 'success', timestamp: '10:30:04' },
      { phone: '0789012345', name: 'Hoàng Văn E', status: 'success', timestamp: '10:30:05' },
      { phone: '0901234567', name: 'Vũ Thị F', status: 'failed', timestamp: '10:30:06', error: 'Network timeout' },
    ]
  },
  {
    id: 2,
    sender: 'user1',
    sendDate: '2024-12-19',
    sendTime: '14:15:00',
    totalRecipients: 75,
    successCount: 73,
    failedCount: 2,
    message: 'Khuyến mãi đặc biệt cuối năm! Giảm 50% cho tất cả sản phẩm. Liên hệ {phone} để biết thêm chi tiết.',
    status: 'completed',
    details: [
      { phone: '0123456789', name: 'Nguyễn Văn A', status: 'success', timestamp: '14:15:01' },
      { phone: '0987654321', name: 'Trần Thị B', status: 'success', timestamp: '14:15:02' },
      { phone: '0345678901', name: 'Lê Văn C', status: 'success', timestamp: '14:15:03' },
      { phone: '0567890123', name: 'Phạm Thị D', status: 'failed', timestamp: '14:15:04', error: 'Phone blocked' },
      { phone: '0789012345', name: 'Hoàng Văn E', status: 'success', timestamp: '14:15:05' },
    ]
  },
  {
    id: 3,
    sender: 'admin',
    sendDate: '2024-12-18',
    sendTime: '09:00:00',
    totalRecipients: 200,
    successCount: 198,
    failedCount: 2,
    message: 'Thông báo bảo trì hệ thống vào {date} từ 2:00 - 4:00 sáng. Xin lỗi vì sự bất tiện này.',
    status: 'completed',
    details: [
      { phone: '0123456789', name: 'Nguyễn Văn A', status: 'success', timestamp: '09:00:01' },
      { phone: '0987654321', name: 'Trần Thị B', status: 'success', timestamp: '09:00:02' },
      { phone: '0345678901', name: 'Lê Văn C', status: 'success', timestamp: '09:00:03' },
      { phone: '0567890123', name: 'Phạm Thị D', status: 'success', timestamp: '09:00:04' },
      { phone: '0789012345', name: 'Hoàng Văn E', status: 'failed', timestamp: '09:00:05', error: 'Invalid number' },
    ]
  },
  {
    id: 4,
    sender: 'user1',
    sendDate: '2024-12-17',
    sendTime: '16:45:00',
    totalRecipients: 50,
    successCount: 45,
    failedCount: 5,
    message: 'Chào {name}! Cảm ơn bạn đã sử dụng dịch vụ của chúng tôi. Liên hệ hotline {hotline} nếu cần hỗ trợ.',
    status: 'completed',
    details: [
      { phone: '0123456789', name: 'Nguyễn Văn A', status: 'success', timestamp: '16:45:01' },
      { phone: '0987654321', name: 'Trần Thị B', status: 'failed', timestamp: '16:45:02', error: 'Network error' },
      { phone: '0345678901', name: 'Lê Văn C', status: 'success', timestamp: '16:45:03' },
      { phone: '0567890123', name: 'Phạm Thị D', status: 'success', timestamp: '16:45:04' },
      { phone: '0789012345', name: 'Hoàng Văn E', status: 'failed', timestamp: '16:45:05', error: 'Phone off' },
    ]
  }
];

// Function to get history data
export const getHistoryData = (userId = null) => {
  if (userId) {
    return mockHistoryData.filter(item => item.sender === userId);
  }
  return mockHistoryData;
};

// Function to get history detail by ID
export const getHistoryDetail = (id) => {
  return mockHistoryData.find(item => item.id === id);
};