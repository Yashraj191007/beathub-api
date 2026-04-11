const request = require('supertest');
const path = require('path');
const fs = require('fs');
const app = require('../app');

describe('API integration tests', () => {
  beforeAll(() => {
    const assetsDir = path.join(__dirname, 'assets');
    if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });
    const samplePath = path.join(assetsDir, 'sample.jpg');
    if (!fs.existsSync(samplePath)) {
      const jpgMinimal = Buffer.from([0xFF, 0xD8, 0xFF, 0xD9]);
      fs.writeFileSync(samplePath, jpgMinimal);
    }
  });

  describe('Health Check', () => {
    test('GET /health returns 200 and { status: "UP" }', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body).toEqual({ status: 'UP' });
    });
  });

  describe('File Upload', () => {
    test('POST /api/user/upload accepts profilePic and returns 201', async () => {
      const filePath = path.join(__dirname, 'assets', 'sample.jpg');
      const res = await request(app)
        .post('/api/user/upload')
        .attach('profilePic', filePath);
      expect(res.status).toBe(201);
    });
  });
});
