/** Max lengths from the @Size rules in CreateNewCvRequest and CvAdjustRequest. Keep in sync with the backend. */
export const CV_FIELD_LIMITS = {
    name: 150,
    title: 150,
    phoneNumber: 50,
    email: 254,
    location: 200,
    url: 500,
    professionalBackground: 2_000,
    technology: 100,
    technologiesCount: 100,
    experienceCount: 20,
    educationCount: 10,
    projectsCount: 20,
    jobTitle: 150,
    company: 150,
    date: 50,
    longDescription: 3_000,
    institution: 200,
    qualification: 200,
    projectName: 150,
    jobListingDescription: 20_000,
} as const;

/** spring.servlet.multipart.max-file-size in application.properties. */
export const MAX_CV_PDF_SIZE_BYTES = 5 * 1024 * 1024;
