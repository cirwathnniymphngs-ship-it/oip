const express = require('express');
const app = express();  
const PORT = 3000;

app.get('/', (req, res) => { 
    res.send('Hello');
})
app.get('/about', (req, res) => {
    res.send('Information Technology');
});


app.get('/profile', (req, res) => {
    res.json({ name: 'จิรวัฒน์',department: 'Information Technology',level: 'ปวช.2'});
});
app.get('/address', (req, res) => {
    res.json({
        house_number: "123/4",      
        village_number: "5",
        road: "เพชรเกษม",
        alley: "ซอย 3",
        sub_district: "สนามจันทร์",
        district: "เมืองนครปฐม", 
        province: "นครปฐม",
        postal_code: "73000"
    });
});

app.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
});