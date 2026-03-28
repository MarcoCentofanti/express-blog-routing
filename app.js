const express = require(`express`);
const app = express();
const port = 3000;
const blogsRouter = require(`./routers/posts`);

app.use(`/blogs`, blogsRouter);

app.listen(port, () => {
  console.log(`server attivo su port: ${port}`);
});
