export default {
  globs: ["**/*.md"],
  ignores: ["**/node_modules/**", ".changeset/**"],
  config: {
    default: true,
    MD013: false,
    MD033: false,
    MD041: false,
    // Imported scenario documents intentionally repeat labels such as "Sample prompt".
    MD024: false,
    // Preserve both compact and spaced table styles from the source library.
    MD060: false,
  },
};
