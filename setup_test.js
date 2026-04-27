const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');

async function setup() {
  try {
    // 1. Register Admin User
    const registerRes = await axios.post('http://localhost:5001/api/auth/register', {
      email: 'test@email.com',
      password: 'Admin@123',
      role: 'admin'
    });
    const token = registerRes.data.token;
    console.log('Admin registered. Token:', token);

    // 2. Upload CSV
    const form = new FormData();
    form.append('file', fs.createReadStream('/Users/abhinav/Documents/Assessment/course_template.csv'));
    
    const uploadRes = await axios.post('http://localhost:5001/api/courses/upload', form, {
      headers: {
        ...form.getHeaders(),
        Authorization: `Bearer ${token}`
      }
    });
    console.log('Upload success:', uploadRes.data);
  } catch (err) {
    if (err.response) {
      console.error('Error:', err.response.data);
    } else {
      console.error(err);
    }
  }
}

setup();
