const express = require(`express`);
const router = express.Router();

// Rotta di INDEX
router.get(`/`, (rew, res) => {
  res.send("mostro i post");
});

// Rotta di SHOW
router.get(`/:id`, (req, res) => {
  res.send(`mostro il post con id:${req.params.id}`);
});

// Rotta di STORE
router.post(`/`, (req, res) => {
  res.send("creazione nuovo post");
});

// Rotta di UPDATE
router.put(`/:id`, (req, res) => {
  res.send(`modifico post con id:${req.params.id}`);
});

// Rotta di MODIFY
router.patch(`/:id`, (req, res) => {
  res.send(`modicfico post con id:${req.params.id}`);
});

// Rotta di DESTROY
router.delete(`/:id`, (req, res) => {
  res.send(`elimino post con id:${req.params.id}`);
});

module.exports = router;
