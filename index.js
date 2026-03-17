const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

const db = new sqlite3.Database('./blog.db', (err) => {
  if (err) console.error(err.message);
  console.log('Connected to the blog SQLite database.');
});

// Initialize database with a table and a default record
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS pages (route TEXT UNIQUE, title TEXT, visitor TEXT)");
  db.run("INSERT OR IGNORE INTO pages (route, title, visitor) VALUES ('/rueckhand', 'Moin aus der DB', 'Datenbank-Besucher !!!')");
});

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.route('/rueckhand').get((req, res) => {
  req.baseUrl = '/rueckhand';
  db.get("SELECT title, visitor FROM pages WHERE route = ?", ['/rueckhand'], (err, row) => {
    if (err) {
      console.error(err.message);
      return res.status(500).send("Server Error");
    }
    res.render('rueckhand', { title: row.title, visitor: row.visitor });
  });
});

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));



app.listen(PORT, () => {
  console.log(`Express-Server läuft auf http://localhost:${PORT}`);
});
