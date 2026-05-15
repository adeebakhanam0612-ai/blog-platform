const express = require("express");
const Comment = require("../models/Comment");

const router = express.Router();

router.post("/", async (req, res) => {
  const comment = new Comment(req.body);

  await comment.save();

  res.json({ message: "Comment Added" });
});

router.get("/", async (req, res) => {
  const comments = await Comment.find();

  res.json(comments);
});

module.exports = router;