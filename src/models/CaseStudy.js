import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Section title is required"],
      trim: true,
      maxlength: 120,
    },

    content: {
      type: String,
      required: [true, "Section content is required"],
      trim: true,
    },

    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { _id: true },
);

const caseStudySchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: [true, "A project reference is required"],
      unique: true,
    },

    title: {
      type: String,
      required: [true, "Case study title is required"],
      trim: true,
      maxlength: 150,
    },

    slug: {
      type: String,
      required: [true, "Case study slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    summary: {
      type: String,
      required: [true, "Case study summary is required"],
      trim: true,
      maxlength: 300,
    },

    sections: {
      type: [sectionSchema],
      default: [],
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    publishedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const CaseStudy = mongoose.model("CaseStudy", caseStudySchema);

export default CaseStudy;
