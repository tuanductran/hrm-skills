/**
 * Entry point for repository maintenance tooling under `tools/`.
 *
 * Each module serves one dedicated repository maintenance function while
 * keeping Markdown content collections free of runtime code.
 */
export {
  ROOT,
  collectMarkdownFiles,
  extractMarkdownTargets,
  hasText,
  parseFrontmatter,
  parseScalar,
  resolveLocalTarget,
  toPosixRelative,
  walk,
  type Issue,
} from "./utils.js";
