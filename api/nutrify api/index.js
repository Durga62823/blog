const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const cors = require('cors');
const userModel = require('./models/userSchema');
const Comment = require('./models/foodSchema');

mongoose.connect('mongodb://localhost:27017/users')
  .then(() => {
    console.log('Database connection successful');
  })
  .catch((error) => {
    console.log('Database connection error', error);
  });

const app = express();
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173'
}));

app.post('/register', (req, res) => {

  let user = req.body;
  bcrypt.genSalt(10, (err, salt) => {
    if (!err) {
      bcrypt.hash(user.password, salt, async (err, hpass) => {
        if (!err) {
          user.password = hpass;
          try {
            let doc = await userModel.create(user);
            console.log(doc)
            res.send({ message: "User Registered" })
          }
          catch (err) {
            console.log(err)
          }
        }

      })

    }


  })
})


app.post("/login", async (req, res) => {

  let userCred = req.body;

  try {
    const user = await userModel.findOne({ email: userCred.email });
    if (user !== null) {
      bcrypt.compare(userCred.password, user.password, (err, success) => {
        if (success == true) {
          jwt.sign({ email: userCred.email }, "nutrifyapp", (err, token) => {
            if (!err) {
              res.send({ message: "Login Success", token: token });
            }
          })
        }
        else {
          res.status(403).send({ message: "Incorrect password" })
        }
      })
    }
    else {
      res.status(404).send({ message: "User not found" })
    }


  }
  catch (err) {
    console.log(err);
    res.status(500).send({ message: "Some Problem" })
  }
})

app.post('/comments',(req, res) => {
  const { content } = req.body;

  Comment.create({
    content,
    createdAt: new Date()
  })
    .then(newComment => {
      res.status(201).json(newComment);
      console.log(newComment);
    })
    .catch(error => {
      console.error(error);
      res.status(500).json({ error: 'Failed to create comment' });
    });
  
});



app.get('/comments', async (req, res) => {
  try {
    const comments = await Comment.find();
    res.json(comments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

app.listen(8000, (req, res) => {
  console.log({ message: "Running succesfully" })

})