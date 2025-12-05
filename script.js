const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const logo = document.querySelector('.logo');


logo.addEventListener('click', () =>{
  location.reload
})
app.use(bodyParser.json());

let users = [];

app.post('/signup', (req, res) => {
  const { name, email, password } = req.body;
  users.push({ name, email, password });
  res.send({ message: 'Account created successfully!' });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.send({ message: 'Login successful!' });
  } else {
    res.status(401).send({ message: 'Invalid credentials' });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));

