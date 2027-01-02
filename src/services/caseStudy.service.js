import CaseStudy from "../models/CaseStudy.js";

const createError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// PUBLIC: Get all published case studies
export const getPublishedCaseStudies = async () => {
  return CaseStudy.find({ status: "published" }).sort({ createdAt: -1 }).lean();
};

// PUBLIC: Get one published case study by slug
export const getPublishedCaseStudyBySlug = async (slug) => {
  const caseStudy = await CaseStudy.findOne({
    slug,
    status: "published",
  }).lean();

  if (!caseStudy) {
    throw createError("Case study not found", 404);
  }

  return caseStudy;
};

// ADMIN: Get all case studies
export const getAllCaseStudies = async () => {
  return CaseStudy.find().sort({ updatedAt: -1 }).lean();
};

// ADMIN: Get one case study by ID
export const getCaseStudyById = async (id) => {
  const caseStudy = await CaseStudy.findById(id).lean();

  if (!caseStudy) {
    throw createError("Case study not found", 404);
  }

  return caseStudy;
};

// ADMIN: Create a case study
export const createCaseStudy = async (payload) => {
  try {
    const caseStudy = await CaseStudy.create(payload);

    return caseStudy;
  } catch (error) {
    if (error.code === 11000) {
      throw createError(
        "A case study with this slug or project already exists",
        409,
      );
    }

    throw error;
  }
};

// ADMIN: Update a case study
export const updateCaseStudy = async (id, payload) => {
  try {
    const caseStudy = await CaseStudy.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!caseStudy) {
      throw createError("Case study not found", 404);
    }

    return caseStudy;
  } catch (error) {
    if (error.code === 11000) {
      throw createError(
        "A case study with this slug or project already exists",
        409,
      );
    }

    throw error;
  }
};

// ADMIN: Delete a case study
export const deleteCaseStudy = async (id) => {
  const caseStudy = await CaseStudy.findByIdAndDelete(id);

  if (!caseStudy) {
    throw createError("Case study not found", 404);
  }

  return caseStudy;
};

// ADMIN: Publish a case study
export const publishCaseStudy = async (id) => {
  const caseStudy = await CaseStudy.findById(id);

  if (!caseStudy) {
    throw createError("Case study not found", 404);
  }

  caseStudy.status = "published";
  await caseStudy.save();

  return caseStudy;
};

// ADMIN: Unpublish a case study
export const unpublishCaseStudy = async (id) => {
  const caseStudy = await CaseStudy.findById(id);

  if (!caseStudy) {
    throw createError("Case study not found", 404);
  }

  caseStudy.status = "draft";
  await caseStudy.save();

  return caseStudy;
};
