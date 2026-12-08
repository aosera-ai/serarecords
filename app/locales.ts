export const languageCookie = "sera-language";
export const siteMetadata = {
  en: {
    title: "Sera Records — Independent Music Studio",
    description: "An independent music studio for recording, production, mixing, mastering and release.",
  },
  id: {
    title: "Sera Records — Studio Musik Independen",
    description: "Studio musik independen untuk rekaman, produksi, mixing, mastering, dan distribusi.",
  },
};

export type Language = keyof typeof siteMetadata;
