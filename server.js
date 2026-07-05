const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Lấy API Key từ biến môi trường (QUAN TRỌNG!)
const API_KEY = process.env.SMAIL_API_KEY || '85c0287154msh55bbcae0f065001p12e225jsn7770b94568bb';
const BASE_URL = 'https://api.sonjj.com/v1';

app.use(cors());
app.use(express.json());

// Phục vụ file tĩnh từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// API tạo email Gmail
app.get('/api/gmail/random', async (req, res) => {
    try {
        const response = await fetch(`${BASE_URL}/gmail/random`, {
            headers: { 
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Lỗi tạo Gmail:', error);
        res.status(500).json({ error: error.message });
    }
});

// API tạo email Outlook
app.get('/api/outlook/random', async (req, res) => {
    try {
        const response = await fetch(`${BASE_URL}/outlook/random`, {
            headers: { 
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Lỗi tạo Outlook:', error);
        res.status(500).json({ error: error.message });
    }
});

// API kiểm tra inbox
app.get('/api/inbox', async (req, res) => {
    try {
        const email = req.query.email;
        if (!email) {
            return res.status(400).json({ error: 'Thiếu email' });
        }
        
        const response = await fetch(`${BASE_URL}/inbox?email=${encodeURIComponent(email)}`, {
            headers: { 
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error('Lỗi kiểm tra inbox:', error);
        res.status(500).json({ error: error.message });
    }
});

// Route mặc định cho React Router (nếu dùng)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`✅ Server đang chạy tại: http://localhost:${PORT}`);
    console.log(`📧 API Key: ${API_KEY ? 'Đã cấu hình' : 'CHƯA CẤU HÌNH!'}`);
});
