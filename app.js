const express = require('express');
const app = express();
const path = require('path');
const port = 3000;

// นี่คือบรรทัดเดียวที่สำคัญที่สุด
// บอกให้ Express มองหาไฟล์ในโฟลเดอร์ 'public' แล้วส่งออกไป
app.use(express.static(path.join(__dirname, 'public')));

// (Optional) ถ้าหาหน้าไหนไม่เจอ ให้เด้งกลับ Home หรือหน้า 404 ก็ได้
app.use((req, res) => {
    res.status(404).send('<h1>404 Page Not Found</h1><a href="/">กลับหน้าหลัก</a>');
});

app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
    console.log(`📂 วางไฟล์ HTML ไว้ในโฟลเดอร์ public ได้เลย`);
});