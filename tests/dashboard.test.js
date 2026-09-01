const request = require('supertest');
const app = require('../server');

describe('GET /dashboard', () => {
  it('retourne les statistiques avec un code 200', async () => {
    const res = await request(app).get('/dashboard');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('nb_entreprises');
    expect(res.body).toHaveProperty('nb_prospects');
  });
});

describe('POST /campagnes', () => {
  it('rejette une requête sans secteur avec un code 400', async () => {
    const res = await request(app).post('/campagnes').send({
      pays: 'Madagascar',
      ville: 'Nosy Be',
    });
    expect(res.statusCode).toBe(400);
  });
});
const pool = require('../config/pool');

afterAll(async () => {
  await pool.end();
});