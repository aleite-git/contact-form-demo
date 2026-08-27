/**
 * Contact form demo — an intentionally-insecure sample app used to demonstrate
 * AugmentaSec. DO NOT DEPLOY. See README.md for the catalogue of planted issues.
 */

const express = require('express');
const path = require('path');
const { insertContact, allContacts, searchContacts } = require('./db');
const { ADMIN_TOKEN } = require('./config');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Public endpoint: anyone can submit contact details.
app.post('/contact', (req, res) => {
  const { name, email, phone, message } = req.body;

  console.log(`New contact from ${name} <${email}> (${phone})`);

  const row = insertContact(name, email, phone, message);
  res.json({ ok: true, id: row.id });
});

// Admin list of everyone who has submitted the form.
app.get('/contacts', (req, res) => {
  if (req.query.token !== ADMIN_TOKEN) {
    return res.status(401).json({ error: 'unauthorized' });
  }
  res.json(allContacts());
});

// Public search over stored contacts.
app.get('/search', (req, res) => {
  const term = req.query.q || '';
  const results = searchContacts(term);
  res.json({ count: results.length, results });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Contact form running on http://localhost:${PORT}`);
});
