const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const db = require('./database');

const app = express();
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({
    secret: 'gymsecret',
    resave: false,
    saveUninitialized: true
}));

// Routes
app.get('/', (req, res) => res.render('index'));
app.get('/register', (req, res) => res.render('register'));
app.get('/login', (req, res) => res.render('login'));

// Register POST
app.post('/register', async (req, res) => {
    const { name, age, village, membership_amount, username, password, weight, height } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    // Calculate BMI
    const bmi = parseFloat(weight) / (parseFloat(height) * parseFloat(height));

    db.query(
        'INSERT INTO users (name, age, village, membership_amount, username, password, bmi) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, age, village, membership_amount, username, hashedPassword, bmi.toFixed(2)],
        (err, result) => {
            if(err) return res.send(err);
            res.redirect('/login');
        }
    );
});

app.post('/update-bmi', (req, res) => {
    if(!req.session.user) return res.redirect('/login');
    const { weight, height } = req.body;
    const bmi = parseFloat(weight) / (parseFloat(height) * parseFloat(height));
    db.query('UPDATE users SET bmi=? WHERE id=?', [bmi.toFixed(2), req.session.user.id], (err, result) => {
        if(err) return res.send(err);
        req.session.user.bmi = bmi.toFixed(2); // Update session
        res.redirect('/dashboard');
    });
});


// Login POST
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM users WHERE username=?', [username], async (err, results) => {
        if(err) return res.send(err);
        if(results.length > 0){
            const match = await bcrypt.compare(password, results[0].password);
            if(match){
                req.session.user = results[0];
                res.redirect('/dashboard');
            } else {
                res.send('Incorrect password');
            }
        } else {
            res.send('User not found');
        }
    });
});

// Dashboard
app.get('/dashboard', (req, res) => {
    if(!req.session.user) return res.redirect('/login');
    res.render('dashboard', { user: req.session.user });
});

app.listen(3000, () => console.log('Server running on port 3000'));
