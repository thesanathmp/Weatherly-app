// Simple test script to verify backend endpoints
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testEndpoints() {
  console.log('🧪 Testing Backend Endpoints...\n');

  try {
    // Test 1: Root endpoint
    console.log('1. Testing root endpoint...');
    const rootResponse = await axios.get(BASE_URL);
    console.log('✅ Root:', rootResponse.data);

    // Test 2: Health endpoint
    console.log('\n2. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/api/health`);
    console.log('✅ Health:', healthResponse.data);

    // Test 3: Weather endpoint
    console.log('\n3. Testing weather endpoint with London...');
    const weatherResponse = await axios.get(`${BASE_URL}/api/weather/london`);
    console.log('✅ Weather:', weatherResponse.data);

    console.log('\n🎉 All endpoints working!');
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testEndpoints();