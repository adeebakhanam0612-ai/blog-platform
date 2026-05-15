const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  text: String,
  postId: String,
});

module.exports =
  mongoose.models.Comment || mongoose.model("Comment", commentSchema);