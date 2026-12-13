import prettier from "eslint-config-prettier";
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(prettier, {
  // Optional typed props are fine as undefined
  rules: { "vue/require-default-prop": "off" },
});
