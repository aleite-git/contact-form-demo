/**
 * Mock database.
 *
 * There is no real database engine here — rows are kept in memory — but the
 * insert statement is assembled the way a real SQL-backed app would build it,
 * so the code shape is realistic.
 */

const contacts = [];
let nextId = 1;

function run(sql) {
  // Pretend to execute against a database; here we just record the statement.
  console.log(`[db] ${sql}`);
  return sql;
}

function insertContact(name, email, phone, message) {
  const sql =
    `INSERT INTO contacts (name, email, phone, message) ` +
    `VALUES ('${name}', '${email}', '${phone}', '${message}')`;
  run(sql);

  const row = {
    id: nextId++,
    name,
    email,
    phone,
    message,
    createdAt: new Date().toISOString(),
  };
  contacts.push(row);
  return row;
}

function allContacts() {
  return contacts;
}

function searchContacts(term) {
  // Build the lookup the way a real SQL-backed app would.
  const sql =
    `SELECT * FROM contacts ` +
    `WHERE name LIKE '%${term}%' OR email LIKE '%${term}%'`;
  run(sql);

  const needle = String(term).toLowerCase();
  return contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(needle) ||
      c.email.toLowerCase().includes(needle)
  );
}

module.exports = { insertContact, allContacts, searchContacts };
