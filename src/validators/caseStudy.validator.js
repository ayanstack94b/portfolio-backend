import { body, param, validationResult } from "express-validator";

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

const CASE_STUDY_STATUSES = ["draft", "published"];

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const isValidSlug = (value) =>
  typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);

const validateStringArray = (value) =>
  Array.isArray(value) &&
  value.every((item) => typeof item === "string" && item.trim().length > 0);

const validateCaseStudyBody = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  next();
};

const validateSections = (sections) => {
  if (!Array.isArray(sections)) {
    throw new Error("Sections must be an array");
  }

  const sectionIds = new Set();

  sections.forEach((section, index) => {
    const field = `sections[${index}]`;

    if (!isPlainObject(section)) {
      throw new Error(`${field} must be an object`);
    }

    if (typeof section.id !== "string" || !section.id.trim()) {
      throw new Error(`${field}.id is required`);
    }

    const sectionId = section.id.trim();

    if (sectionIds.has(sectionId)) {
      throw new Error(`Duplicate section id: ${sectionId}`);
    }

    sectionIds.add(sectionId);

    if (!SECTION_TYPES.includes(section.type)) {
      throw new Error(
        `${field}.type must be one of: ${SECTION_TYPES.join(", ")}`,
      );
    }

    if (section.enabled !== undefined && typeof section.enabled !== "boolean") {
      throw new Error(`${field}.enabled must be a boolean`);
    }

    if (section.title !== undefined && typeof section.title !== "string") {
      throw new Error(`${field}.title must be a string`);
    }

    if (
      section.description !== undefined &&
      typeof section.description !== "string"
    ) {
      throw new Error(`${field}.description must be a string`);
    }

    if (section.blocks !== undefined && !Array.isArray(section.blocks)) {
      throw new Error(`${field}.blocks must be an array`);
    }
  });

  return true;
};

const validateMetadata = (value) => {
  if (!isPlainObject(value)) {
    throw new Error("Metadata must be an object");
  }

  if (value.category !== undefined && !validateStringArray(value.category)) {
    throw new Error("Metadata category must be an array of non-empty strings");
  }

  if (
    value.technologies !== undefined &&
    !validateStringArray(value.technologies)
  ) {
    throw new Error(
      "Metadata technologies must be an array of non-empty strings",
    );
  }

  for (const field of ["client", "role", "timeline"]) {
    if (
      value[field] !== undefined &&
      value[field] !== null &&
      typeof value[field] !== "string"
    ) {
      throw new Error(`Metadata ${field} must be a string or null`);
    }
  }

  for (const field of ["liveUrl", "githubUrl"]) {
    if (
      value[field] !== undefined &&
      value[field] !== null &&
      typeof value[field] !== "string"
    ) {
      throw new Error(`Metadata ${field} must be a string or null`);
    }
  }

  return true;
};

const validateHero = (value) => {
  if (!isPlainObject(value)) {
    throw new Error("Hero must be an object");
  }

  for (const field of ["eyebrow", "title", "description"]) {
    if (value[field] !== undefined && typeof value[field] !== "string") {
      throw new Error(`Hero ${field} must be a string`);
    }
  }

  return true;
};

const validateOptionalObject = (fieldName) => (value) => {
  if (!isPlainObject(value)) {
    throw new Error(`${fieldName} must be an object`);
  }

  return true;
};

const validateSlugField = (fieldName, required = false) => {
  const validator = body(fieldName);

  if (!required) {
    validator.optional();
  }

  return validator
    .isString()
    .withMessage("Slug must be a string")
    .bail()
    .custom(isValidSlug)
    .withMessage(
      "Slug must contain lowercase letters, numbers and single hyphens",
    );
};

export const validateCaseStudyId = [
  param("id").isMongoId().withMessage("Invalid case study ID"),
  validateCaseStudyBody,
];

export const validateCreateCaseStudy = [
  body().custom((value) => {
    if (!isPlainObject(value)) {
      throw new Error("Request body must be an object");
    }

    return true;
  }),

  validateSlugField("slug", true),

  body("title")
    .exists()
    .withMessage("Title is required")
    .bail()
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 150 })
    .withMessage("Title cannot exceed 150 characters"),

  body("status")
    .optional()
    .isIn(CASE_STUDY_STATUSES)
    .withMessage("Invalid case study status"),

  body("metadata").custom(validateMetadata),

  body("hero").custom(validateHero),

  body("hero.title")
    .exists()
    .withMessage("Hero title is required")
    .bail()
    .isString()
    .withMessage("Hero title must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Hero title is required"),

  body("hero.description")
    .exists()
    .withMessage("Hero description is required")
    .bail()
    .isString()
    .withMessage("Hero description must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Hero description is required"),

  body("sections").custom(validateSections),

  body("navigation").optional().custom(validateOptionalObject("Navigation")),

  body("seo").optional().custom(validateOptionalObject("SEO")),

  validateCaseStudyBody,
];

export const validateUpdateCaseStudy = [
  param("id").isMongoId().withMessage("Invalid case study ID"),

  body().custom((value) => {
    if (!isPlainObject(value) || Object.keys(value).length === 0) {
      throw new Error("Update body cannot be empty");
    }

    return true;
  }),

  validateSlugField("slug"),

  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 150 })
    .withMessage("Title cannot exceed 150 characters"),

  body("status")
    .optional()
    .isIn(CASE_STUDY_STATUSES)
    .withMessage("Invalid case study status"),

  body("metadata").optional().custom(validateMetadata),

  body("hero").optional().custom(validateHero),

  body("sections").optional().custom(validateSections),

  body("navigation").optional().custom(validateOptionalObject("Navigation")),

  body("seo").optional().custom(validateOptionalObject("SEO")),

  validateCaseStudyBody,
];

export const validatePublishCaseStudy = [
  param("id").isMongoId().withMessage("Invalid case study ID"),
  validateCaseStudyBody,
];
