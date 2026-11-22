export const IMAGE_PURPOSES = ["scenes", "sprites", "expressions"] as const;
export type ImagePurpose = (typeof IMAGE_PURPOSES)[number];
