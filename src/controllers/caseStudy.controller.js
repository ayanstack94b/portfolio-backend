import {
  getPublishedCaseStudies,
  getPublishedCaseStudyBySlug,
  getAllCaseStudies,
  getCaseStudyById,
  createCaseStudy,
  updateCaseStudy,
  deleteCaseStudy,
  publishCaseStudy,
  unpublishCaseStudy,
} from "../services/caseStudy.service.js";

// PUBLIC: Get all published case studies
export const getPublicCaseStudies = async (req, res, next) => {
  try {
    const caseStudies = await getPublishedCaseStudies();

    res.status(200).json({
      success: true,
      message: "Published case studies fetched successfully",
      data: {
        caseStudies,
      },
    });
  } catch (error) {
    next(error);
  }
};

// PUBLIC: Get one published case study
export const getPublicCaseStudy = async (req, res, next) => {
  try {
    const caseStudy = await getPublishedCaseStudyBySlug(req.params.slug);

    res.status(200).json({
      success: true,
      message: "Case study fetched successfully",
      data: {
        caseStudy,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN: Get all case studies
export const getAdminCaseStudies = async (req, res, next) => {
  try {
    const caseStudies = await getAllCaseStudies();

    res.status(200).json({
      success: true,
      message: "Case studies fetched successfully",
      data: {
        caseStudies,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN: Get one case study
export const getAdminCaseStudy = async (req, res, next) => {
  try {
    const caseStudy = await getCaseStudyById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Case study fetched successfully",
      data: {
        caseStudy,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN: Create a case study
export const createCaseStudyHandler = async (req, res, next) => {
  try {
    const caseStudy = await createCaseStudy(req.body);

    res.status(201).json({
      success: true,
      message: "Case study created successfully",
      data: {
        caseStudy,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN: Update a case study
export const updateCaseStudyHandler = async (req, res, next) => {
  try {
    const caseStudy = await updateCaseStudy(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Case study updated successfully",
      data: {
        caseStudy,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN: Delete a case study

export const deleteCaseStudyHandler = async (req, res, next) => {
  try {
    const caseStudy = await deleteCaseStudy(req.params.id);

    res.status(200).json({
      success: true,
      message: "Case study deleted successfully",
      data: {
        caseStudy,
      },
    });
  } catch (error) {
    next(error);
  }
};


// ADMIN: Publish a case study
export const publishCaseStudyHandler = async (req, res, next) => {
  try {
    const caseStudy = await publishCaseStudy(req.params.id);

    res.status(200).json({
      success: true,
      message: "Case study published successfully",
      data: {
        caseStudy,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN: Unpublish a case study
export const unpublishCaseStudyHandler = async (req, res, next) => {
  try {
    const caseStudy = await unpublishCaseStudy(req.params.id);

    res.status(200).json({
      success: true,
      message: "Case study unpublished successfully",
      data: {
        caseStudy,
      },
    });
  } catch (error) {
    next(error);
  }
};
