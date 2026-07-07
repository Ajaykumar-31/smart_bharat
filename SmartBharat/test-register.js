const axios = require('axios');

async function test() {
  try {
    const res = await axios.post('http://localhost:8080/api/auth/register', {
      name: 'Ajay Kumar',
      email: 'citizen123@smartbharat.gov.in',
      password: 'password123'
    });
    console.log("Success:", res.data);
  } catch (err) {
    console.log("Error:", err.response ? err.response.data : err.message);
  }
}
test();
