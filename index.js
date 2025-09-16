//Imports
import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//server handling
const app = express();
const port = 3000;
let postsArray = [];
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})


app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded());




//initailize route handler
app.get("/", (req, res) => {
    res.render("index.ejs", {
        posts: postsArray
    });
})

//Create new posts
app.post('/posts', (req, res) => {
  const { header, body } = req.body;
  const id = postsArray.length ? postsArray[postsArray.length - 1].id + 1 : 1;
  postsArray.push({ id, header, body });
  res.redirect('/');
});

//Edit existing posts
app.get('/posts/:id/edit', (req, res) => {
  const post = postsArray.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).send('Post not found');
  res.render('edit.ejs', { post });
});
app.post('/posts/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = postsArray.find(p => p.id === postId);
  
  post.header = req.body.header;
  post.body = req.body.body;

  res.redirect('/');
});

//Delete a post
app.post('/posts/:id/delete', (req, res) => {
  postsArray = postsArray.filter(p => p.id !== parseInt(req.params.id));
  res.redirect('/');
});


