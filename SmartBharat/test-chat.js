const axios = require('axios');

async function test() {
  try {
    // login first
    const loginRes = await axios.post('http://localhost:8080/api/auth/login', {
      email: 'citizen123@smartbharat.gov.in',
      password: 'password123'
    });
    const token = loginRes.data.data.token;
    
    // chat call
    const chatRes = await axios.post('http://localhost:8080/api/chat', 
      { question: 'How to apply for PM Kisan scheme?' },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log("Chat Success:", chatRes.data);
  } catch (err) {
    console.log("Chat Error:", err.response ? err.response.data : err.message);
  }
}
test();
