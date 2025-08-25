module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        colorbackgroundblack: "var(--colorbackgroundblack)",
        "colorbackgroundlight-yellow": "var(--colorbackgroundlight-yellow)",
        colorbackgroundprimary: "var(--colorbackgroundprimary)",
        colorbackgroundsecondary: "var(--colorbackgroundsecondary)",
        "colorbackgroundyellow-85": "var(--colorbackgroundyellow-85)",
        colorstrokegray: "var(--colorstrokegray)",
        colorstrokered: "var(--colorstrokered)",
        "colortextprimary-text": "var(--colortextprimary-text)",
        "colortextsecondary-text": "var(--colortextsecondary-text)",
        colortextwhite: "var(--colortextwhite)",
        "light-background-color": "var(--light-background-color)",
      },
      fontFamily: {
        "desktop-button-text-desktop":
          "var(--desktop-button-text-desktop-font-family)",
        "desktop-h1-desktop": "var(--desktop-h1-desktop-font-family)",
        "desktop-h2-desktop": "var(--desktop-h2-desktop-font-family)",
        "desktop-h3-desktop": "var(--desktop-h3-desktop-font-family)",
        "desktop-h4-desktop": "var(--desktop-h4-desktop-font-family)",
        "desktop-h5-desktop": "var(--desktop-h5-desktop-font-family)",
        "desktop-h6-desktop": "var(--desktop-h6-desktop-font-family)",
        "mobile-body": "var(--mobile-body-font-family)",
        "mobile-bold": "var(--mobile-bold-font-family)",
        "mobile-button-text-mobile":
          "var(--mobile-button-text-mobile-font-family)",
        "mobile-h1-mobile": "var(--mobile-h1-mobile-font-family)",
        "mobile-h2-mobile": "var(--mobile-h2-mobile-font-family)",
        "mobile-h3-mobile": "var(--mobile-h3-mobile-font-family)",
        "mobile-helper-text": "var(--mobile-helper-text-font-family)",
        "mobile-link-mobile": "var(--mobile-link-mobile-font-family)",
      },
    },
  },
  plugins: [],
};
