require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`ElectroTask API running on http://localhost:${PORT}/api`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log('\nDefault credentials:');
  console.log('  Email:    user@example.com');
  console.log('  Password: password123');
});
