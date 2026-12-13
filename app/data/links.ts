// Links shared by the navbar, menu sheet and footer
export const email = "adegbajuoezekiel@gmail.com";

export const resumeUrl =
  "https://drive.google.com/file/d/1W4y28vcXLLpnVJYc_LSzz26_Q0LZRS0h/view?usp=drive_link";

export const socialLinks = [
  {
    label: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/in/tobiloba-adegbaju",
  },
  { label: "GitHub", icon: "github", href: "https://github.com/ade-olu" },
  { label: "Dribbble", icon: "dribbble", href: "https://dribbble.com/ade-olu" },
] as const;

export const navLinks = [
  { id: "work", label: "Work", to: "/#work" },
  { id: "archive", label: "Archive", to: "/#archive" },
  { id: "about", label: "About", to: "/#about" },
  { id: "contact", label: "Contact", to: "#contact" },
] as const;

export type NavLinkId = (typeof navLinks)[number]["id"];
