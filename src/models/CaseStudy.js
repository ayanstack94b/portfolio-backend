import mongoose from "mongoose";

const { Schema } = mongoose;

const SECTION_TYPES = [
  "introduction",
  "business-context",
  "audience",
  "design-decisions",
  "experience-planning",
  "features",
  "development",
  "showcase",
  "reflection",
];

const metadataSchema = new Schema(
  {
    category: {
      type: [String],
      default: [],
    },

    client: {
      type: String,
      trim: true,
      default: "",
    },

    role: {
      type: String,
      trim: true,
      default: null,
    },

    timeline: {
      type: String,
      trim: true,
      default: null,
    },

    technologies: {
      type: [String],
      default: [],
    },

    liveUrl: {
      type: String,
      trim: true,
      default: null,
    },

    githubUrl: {
      type: String,
      trim: true,
      default: null,
    },
  },
  { _id: false },
);

const heroSchema = new Schema(
  {
    eyebrow: {
      type: String,
      trim: true,
      default: "PROJECT CASE STUDY",
    },

    title: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    // Supports the image fields used by the existing JSON versions.
    coverImage: {
      type: Schema.Types.Mixed,
      default: null,
    },

    desktopImage: {
      type: Schema.Types.Mixed,
      default: null,
    },

    mobileImage: {
      type: Schema.Types.Mixed,
      default: null,
    },

    backgroundImage: {
      type: Schema.Types.Mixed,
      default: null,
    },
  },
  { _id: false },
);

// Each section has common fields and its own type-specific content.
// strict: false preserves fields such as details, audiences, colors,
// typography, items, layers, deliverables and future section fields.
const sectionSchema = new Schema(
  {
    id: {
      type: String,
      required: [true, "Section ID is required"],
      trim: true,
    },

    type: {
      type: String,
      required: [true, "Section type is required"],
      enum: SECTION_TYPES,
    },

    enabled: {
      type: Boolean,
      default: true,
    },

    title: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    blocks: {
      type: [Schema.Types.Mixed],
      default: [],
    },
  },
  {
    _id: false,
    strict: false,
  },
);

const navigationSchema = new Schema(
  {
    previousProject: {
      type: String,
      trim: true,
      default: null,
    },

    nextProject: {
      type: String,
      trim: true,
      default: null,
    },
  },
  { _id: false },
);

const seoSchema = new Schema(
  {
    metaTitle: {
      type: String,
      trim: true,
      default: "",
    },

    metaDescription: {
      type: String,
      trim: true,
      default: "",
    },

    ogImage: {
      type: Schema.Types.Mixed,
      default: null,
    },
  },
  { _id: false },
);

const caseStudySchema = new Schema(
  {
    slug: {
      type: String,
      required: [true, "Case study slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    title: {
      type: String,
      required: [true, "Case study title is required"],
      trim: true,
      maxlength: 150,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    metadata: {
      type: metadataSchema,
      default: () => ({}),
    },

    hero: {
      type: heroSchema,
      default: () => ({}),
    },

    sections: {
      type: [sectionSchema],
      default: [],
    },

    navigation: {
      type: navigationSchema,
      default: () => ({}),
    },

    seo: {
      type: seoSchema,
      default: () => ({}),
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
