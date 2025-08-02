const mongoose = require("mongoose");
const { Schema } = mongoose;

const postSchema = new Schema(
  {
    uuid: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      maxlength: 32,
      require: true,
    },

    mobileno: {
      type: Number,
      maxlength: 32,
      trim: true,
      // require: true,
    },
    type: {
      type: String,
      maxlength: 40,
      //required: true,
    },
    detail: {
      type: String,
      maxlength: 200,
      trim: true,
    },
    image: {
      type: Buffer,
      contentType: String,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Post", postSchema);
