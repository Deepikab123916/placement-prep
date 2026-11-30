const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    language: {
      type: String,
      enum: ["cpp", "python", "java"],
      required: true,
    },
    sourceCode: {
      type: String,
      required: true,
    },
    stdin: {
      type: String,
      default: "",
    },
    output: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      default: "Unknown",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", submissionSchema);