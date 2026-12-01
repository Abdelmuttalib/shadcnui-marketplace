import fs from "node:fs"
import path from "node:path"
import postcss from "postcss"
import { Node, Project, SyntaxKind, type SourceFile } from "ts-morph"

// ============================================================
// CONFIGURATION
// ============================================================

const ROOT = process.cwd()

const STYLES_ROOT = path.join(ROOT, "registry/bases/base/styles")

const DEFAULT_STYLE = "default"

const DEFAULT_CSS = path.join(ROOT, "registry/css/style-vega.css")

const DEFAULT_UI_ROOT = path.join(STYLES_ROOT, DEFAULT_STYLE, "ui")

const REPORT_ROOT = path.join(ROOT, "reports/css")

const EXTENSIONS = [".tsx", ".ts", ".jsx", ".js"]

const MIN_MATCH_SCORE = 35
const AMBIGUITY_MARGIN = 8

// ============================================================
// TYPES
// ============================================================

type Confidence = "HIGH" | "MEDIUM" | "LOW" | "AMBIGUOUS" | "UNMATCHED"

type Status = "MODIFIED" | "UNCHANGED" | "AMBIGUOUS" | "UNMATCHED"

interface CssRule {
  className: string
  selector: string
  line: number
  utilities: string[]
}

interface StructuralContext {
  file: string
  relativeFile: string

  line: number
  column: number

  start: number
  end: number

  rawText: string

  className?: string

  anchor: string
  path: string[]

  owner: string
  property: string

  expressionKind: string

  utilities: string[]

  source: "AST" | "TEXT"
}

interface MatchCandidate {
  location: StructuralContext
  score: number
  evidence: string[]
}

interface Difference {
  unchanged: string[]
  added: string[]
  removed: string[]
}

interface Result {
  className: string

  cssSelector: string
  cssLine: number
  cssUtilities: string[]

  component: string

  defaultLocation?: StructuralContext
  styledLocation?: StructuralContext

  confidence: Confidence
  status: Status

  score?: number

  evidence: string[]

  candidates?: MatchCandidate[]

  effectiveDefault: string[]
  effectiveStyled: string[]

  unchanged: string[]
  added: string[]
  removed: string[]
}

interface Report {
  style: string
  generatedAt: string

  summary: {
    totalClasses: number
    modified: number
    unchanged: number
    ambiguous: number
    unmatched: number
    highConfidence: number
    mediumConfidence: number
    lowConfidence: number
  }

  results: Result[]
}

// ============================================================
// GENERAL UTILITIES
// ============================================================

function exists(file: string): boolean {
  return fs.existsSync(file)
}

function normalize(file: string): string {
  return file.split(path.sep).join("/")
}

function unique<T>(items: T[]): T[] {
  return [...new Set(items)]
}

function sort(items: string[]): string[] {
  return [...new Set(items)].sort((a, b) => a.localeCompare(b))
}

function relative(file: string): string {
  return normalize(path.relative(DEFAULT_UI_ROOT, file))
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function containsClass(value: string, className: string): boolean {
  const regex = new RegExp(`(^|[^\\w-])${escapeRegExp(className)}(?=$|[^\\w-])`)

  return regex.test(value)
}

function getPosition(sourceFile: SourceFile, position: number) {
  const result = sourceFile.getLineAndColumnAtPos(position)

  return {
    line: result.line,
    column: result.column,
  }
}

// ============================================================
// TAILWIND TOKENIZER
// ============================================================

function tokenize(input: string): string[] {
  const tokens: string[] = []

  let current = ""
  let square = 0
  let round = 0
  let quote: string | null = null
  let escaped = false

  for (const char of input.trim()) {
    if (escaped) {
      current += char
      escaped = false
      continue
    }

    if (char === "\\") {
      current += char
      escaped = true
      continue
    }

    if (quote) {
      current += char

      if (char === quote) {
        quote = null
      }

      continue
    }

    if (char === '"' || char === "'") {
      quote = char
      current += char
      continue
    }

    if (char === "[") square++
    if (char === "]") square--

    if (char === "(") round++
    if (char === ")") round--

    if (/\s/.test(char) && square === 0 && round === 0) {
      if (current.trim()) {
        tokens.push(current.trim())
      }

      current = ""
      continue
    }

    current += char
  }

  if (current.trim()) {
    tokens.push(current.trim())
  }

  return unique(tokens)
}

function extractUtilities(value: string): string[] {
  return tokenize(value).filter((token) => !token.includes("cn-"))
}

// ============================================================
// CSS DISCOVERY
//
// CSS IS ALWAYS THE ENTRY POINT.
//
// Extract:
// - Every cn-* selector.
// - Its @apply utilities.
// - Its source line.
// ============================================================

function extractCssRules(cssFile: string): CssRule[] {
  const css = fs.readFileSync(cssFile, "utf8")

  const root = postcss.parse(css, {
    from: cssFile,
  })

  const results: CssRule[] = []

  root.walkRules((rule) => {
    const classNames = unique(
      [...rule.selector.matchAll(/\.([a-zA-Z_][\w-]*)/g)]
        .map((match) => match[1])
        .filter((name) => name.startsWith("cn-"))
    )

    if (!classNames.length) return

    const utilities: string[] = []

    rule.walkAtRules("apply", (atRule) => {
      utilities.push(...tokenize(atRule.params))
    })

    for (const className of classNames) {
      results.push({
        className,
        selector: rule.selector,
        line: rule.source?.start?.line ?? 0,
        utilities: unique(utilities),
      })
    }
  })

  return results
}

// ============================================================
// FILE DISCOVERY
// ============================================================

function discoverFiles(directory: string): string[] {
  if (!exists(directory)) return []

  const results: string[] = []

  function walk(current: string) {
    for (const entry of fs.readdirSync(current, {
      withFileTypes: true,
    })) {
      const fullPath = path.join(current, entry.name)

      if (entry.isDirectory()) {
        walk(fullPath)
        continue
      }

      if (EXTENSIONS.some((ext) => entry.name.endsWith(ext))) {
        results.push(fullPath)
      }
    }
  }

  walk(directory)

  return results.sort()
}

// ============================================================
// AST STRUCTURAL INFORMATION
// ============================================================

function getNodeName(node: Node): string | null {
  if (Node.isVariableDeclaration(node)) {
    return node.getName()
  }

  if (Node.isPropertyAssignment(node)) {
    return node.getName()
  }

  if (Node.isPropertyDeclaration(node)) {
    return node.getName()
  }

  if (Node.isMethodDeclaration(node)) {
    return node.getName()
  }

  if (Node.isFunctionDeclaration(node)) {
    return node.getName() ?? null
  }

  if (Node.isMethodSignature(node)) {
    return node.getName()
  }

  if (Node.isParameterDeclaration(node)) {
    return node.getName()
  }

  if (Node.isJsxAttribute(node)) {
    return node.getNameNode().getText()
  }

  if (Node.isJsxOpeningElement(node)) {
    return node.getTagNameNode().getText()
  }

  if (Node.isJsxSelfClosingElement(node)) {
    return node.getTagNameNode().getText()
  }

  if (Node.isCallExpression(node)) {
    return node.getExpression().getText()
  }

  return null
}

function getStructuralPath(node: Node): string[] {
  const result: string[] = []

  const ancestors = [...node.getAncestors()].reverse()

  for (const ancestor of ancestors) {
    const name = getNodeName(ancestor)

    if (name) {
      result.push(name)
    }
  }

  return result
}

function getOwner(node: Node): string {
  for (const ancestor of node.getAncestors()) {
    if (Node.isFunctionDeclaration(ancestor)) {
      return ancestor.getName() ?? ""
    }

    if (Node.isMethodDeclaration(ancestor)) {
      return ancestor.getName()
    }

    if (Node.isVariableDeclaration(ancestor)) {
      if (
        ancestor.getInitializer() &&
        (Node.isArrowFunction(ancestor.getInitializer()!) ||
          Node.isFunctionExpression(ancestor.getInitializer()!))
      ) {
        return ancestor.getName()
      }
    }
  }

  return ""
}

function getProperty(node: Node): string {
  for (const ancestor of node.getAncestors()) {
    if (Node.isPropertyAssignment(ancestor)) {
      return ancestor.getName()
    }

    if (Node.isJsxAttribute(ancestor)) {
      return ancestor.getNameNode().getText()
    }
  }

  return ""
}

function getExpressionKind(node: Node): string {
  for (const ancestor of node.getAncestors()) {
    if (Node.isJsxAttribute(ancestor)) {
      return "JSX_ATTRIBUTE"
    }

    if (Node.isCallExpression(ancestor)) {
      return "CALL_EXPRESSION"
    }

    if (Node.isPropertyAssignment(ancestor)) {
      return "PROPERTY_ASSIGNMENT"
    }

    if (Node.isVariableDeclaration(ancestor)) {
      return "VARIABLE_INITIALIZER"
    }

    if (Node.isConditionalExpression(ancestor)) {
      return "CONDITIONAL"
    }

    if (Node.isArrayLiteralExpression(ancestor)) {
      return "ARRAY"
    }
  }

  return "OTHER"
}

// ============================================================
// STRING EXTRACTION
// ============================================================

function isRelevantString(node: Node): boolean {
  return (
    Node.isStringLiteral(node) ||
    Node.isNoSubstitutionTemplateLiteral(node) ||
    Node.isTemplateExpression(node)
  )
}

function getStringValue(node: Node): string {
  if (Node.isStringLiteral(node)) {
    return node.getLiteralValue()
  }

  if (Node.isNoSubstitutionTemplateLiteral(node)) {
    return node.getLiteralValue()
  }

  if (Node.isTemplateExpression(node)) {
    return node.getText().slice(1, -1)
  }

  return ""
}

// ============================================================
// STYLING EXPRESSION DISCOVERY
//
// Important:
//
// Instead of comparing an isolated string literal,
// identify the larger expression responsible for styling.
//
// Example:
//
// cn(
//   "relative flex",
//   condition && "bg-primary"
// )
//
// The expression is more meaningful than either
// individual string literal.
// ============================================================

function getStylingExpression(node: Node): Node {
  let current = node

  for (let depth = 0; depth < 12; depth++) {
    const parent = current.getParent()

    if (!parent) break

    if (
      Node.isJsxAttribute(parent) &&
      parent.getNameNode().getText() === "className"
    ) {
      return parent
    }

    if (Node.isCallExpression(parent)) {
      const callee = parent.getExpression().getText()

      if (
        /^(cn|clsx|cva|cx|classNames|twMerge|twJoin)$/.test(
          callee.split(".").pop() ?? ""
        )
      ) {
        return parent
      }
    }

    if (Node.isPropertyAssignment(parent)) {
      const name = parent.getName()

      if (/^(className|class|base|compoundVariants|variants)$/.test(name)) {
        return parent
      }
    }

    if (Node.isVariableDeclaration(parent)) {
      if (parent.getInitializer() === current) {
        return parent
      }
    }

    if (
      Node.isConditionalExpression(parent) ||
      Node.isArrayLiteralExpression(parent)
    ) {
      current = parent
      continue
    }

    if (
      Node.isJsxExpression(parent) ||
      Node.isParenthesizedExpression(parent)
    ) {
      current = parent
      continue
    }

    break
  }

  return current
}

// ============================================================
// BUILD STRUCTURAL CONTEXT
// ============================================================

function createContext(
  sourceFile: SourceFile,
  node: Node,
  relativeFile: string,
  className?: string,
  source: "AST" | "TEXT" = "AST"
): StructuralContext {
  const expression = getStylingExpression(node)

  const start = expression.getStart()
  const end = expression.getEnd()

  const position = getPosition(sourceFile, node.getStart())

  const rawText = expression.getText()

  const structuralPath = getStructuralPath(node)

  return {
    file: sourceFile.getFilePath(),
    relativeFile,

    line: position.line,
    column: position.column,

    start,
    end,

    rawText,

    className,

    anchor: structuralPath.join(" > "),
    path: structuralPath,

    owner: getOwner(node),
    property: getProperty(node),

    expressionKind: getExpressionKind(node),

    utilities: extractUtilities(rawText),

    source,
  }
}

// ============================================================
// DEFAULT COMPONENT INDEX
//
// Unlike the previous implementation:
//
// 1. We inspect all source files.
// 2. We index each CSS class independently.
// 3. We use AST string nodes.
// 4. We additionally perform raw source-text discovery.
//
// This prevents AST representation differences from
// silently causing missing classes.
// ============================================================

function buildDefaultIndex(
  files: string[],
  project: Project
): Map<string, StructuralContext[]> {
  const index = new Map<string, StructuralContext[]>()

  for (const file of files) {
    try {
      const sourceFile = project.addSourceFileAtPath(file)

      const relativeFile = relative(file)

      const sourceText = sourceFile.getFullText()

      // ------------------------------------------------------
      // AST DISCOVERY
      // ------------------------------------------------------

      for (const node of sourceFile.getDescendants()) {
        if (!isRelevantString(node)) continue

        const value = getStringValue(node)

        const classNames = [
          ...value.matchAll(/(?:^|[^\\w-])(cn-[a-zA-Z0-9_-]+)(?=$|[^\\w-])/g),
        ].map((match) => match[1])

        for (const className of unique(classNames)) {
          const context = createContext(
            sourceFile,
            node,
            relativeFile,
            className
          )

          const existing = index.get(className) ?? []

          existing.push(context)

          index.set(className, existing)
        }
      }

      // ------------------------------------------------------
      // SOURCE-TEXT FALLBACK
      //
      // Catches references not represented as ordinary
      // string literals, including unusual source constructs.
      //
      // AST locations are preferred whenever available.
      // ------------------------------------------------------

      const discovered = new Set(
        [...index.entries()].flatMap(([name, locations]) =>
          locations
            .filter((location) => location.relativeFile === relativeFile)
            .map((location) => name)
        )
      )

      const classNamesInSource = unique(
        [...sourceText.matchAll(/cn-[a-zA-Z0-9_-]+/g)].map((match) => match[0])
      )

      for (const className of classNamesInSource) {
        if (discovered.has(className)) continue

        const regex = new RegExp(escapeRegExp(className), "g")

        let match: RegExpExecArray | null

        while ((match = regex.exec(sourceText))) {
          const position = match.index

          const node = sourceFile.getDescendantAtPos(position)

          if (!node) continue

          const context = createContext(
            sourceFile,
            node,
            relativeFile,
            className,
            "TEXT"
          )

          const existing = index.get(className) ?? []

          existing.push(context)

          index.set(className, existing)

          break
        }
      }
    } catch (error) {
      console.error(`Failed indexing ${file}:`, error)
    }
  }

  return index
}

// ============================================================
// STYLED COMPONENT INDEX
//
// This indexes ALL styling expressions.
//
// The styled component is not required to contain
// any cn-* selector.
// ============================================================

function buildStyledIndex(
  files: string[],
  project: Project
): Map<string, StructuralContext[]> {
  const index = new Map<string, StructuralContext[]>()

  for (const file of files) {
    try {
      const sourceFile = project.addSourceFileAtPath(file)

      const relativeFile = relative(file)

      const locations: StructuralContext[] = []

      for (const node of sourceFile.getDescendants()) {
        if (!isRelevantString(node)) continue

        const context = createContext(sourceFile, node, relativeFile)

        // Avoid indexing the same styling expression
        // repeatedly when it contains multiple strings.

        const duplicate = locations.some(
          (existing) =>
            existing.start === context.start && existing.end === context.end
        )

        if (!duplicate) {
          locations.push(context)
        }
      }

      index.set(relativeFile, locations)
    } catch (error) {
      console.error(`Failed indexing styled component ${file}:`, error)
    }
  }

  return index
}

// ============================================================
// STRUCTURAL MATCHING
//
// Multiple independent signals are used.
//
// No single signal is sufficient on its own.
// ============================================================

function commonPrefix(first: string[], second: string[]): number {
  let count = 0

  while (
    count < first.length &&
    count < second.length &&
    first[count] === second[count]
  ) {
    count++
  }

  return count
}

function commonSuffix(first: string[], second: string[]): number {
  let count = 0

  while (
    count < first.length &&
    count < second.length &&
    first[first.length - 1 - count] === second[second.length - 1 - count]
  ) {
    count++
  }

  return count
}

function similarity(first: string, second: string): number {
  if (!first || !second) return 0

  if (first === second) return 1

  const a = first.toLowerCase().split(/[^a-z0-9]+/)
  const b = second.toLowerCase().split(/[^a-z0-9]+/)

  const setA = new Set(a.filter(Boolean))
  const setB = new Set(b.filter(Boolean))

  if (!setA.size || !setB.size) return 0

  const intersection = [...setA].filter((item) => setB.has(item)).length

  const union = new Set([...setA, ...setB]).size

  return intersection / union
}

function scoreCandidate(
  baseline: StructuralContext,
  candidate: StructuralContext
): MatchCandidate {
  let score = 0

  const evidence: string[] = []

  // ----------------------------------------------------------
  // Same component file
  // ----------------------------------------------------------

  if (baseline.relativeFile === candidate.relativeFile) {
    score += 30
    evidence.push("Same relative component file")
  }

  // ----------------------------------------------------------
  // Same enclosing owner
  // ----------------------------------------------------------

  if (baseline.owner && candidate.owner && baseline.owner === candidate.owner) {
    score += 20
    evidence.push("Same enclosing function/component")
  } else {
    const ownerSimilarity = similarity(baseline.owner, candidate.owner)

    if (ownerSimilarity > 0.5) {
      score += 10
      evidence.push("Similar enclosing function/component")
    }
  }

  // ----------------------------------------------------------
  // Same property
  // ----------------------------------------------------------

  if (
    baseline.property &&
    candidate.property &&
    baseline.property === candidate.property
  ) {
    score += 20
    evidence.push("Same property or JSX attribute")
  } else {
    const propertySimilarity = similarity(baseline.property, candidate.property)

    if (propertySimilarity > 0.5) {
      score += 8
      evidence.push("Similar property name")
    }
  }

  // ----------------------------------------------------------
  // AST ancestry
  // ----------------------------------------------------------

  const prefix = commonPrefix(baseline.path, candidate.path)

  const suffix = commonSuffix(baseline.path, candidate.path)

  if (prefix > 0) {
    score += Math.min(prefix * 3, 12)
    evidence.push(`Common AST ancestry: ${prefix}`)
  }

  if (suffix > 0) {
    score += Math.min(suffix * 4, 16)
    evidence.push(`Common AST suffix: ${suffix}`)
  }

  // ----------------------------------------------------------
  // Expression type
  // ----------------------------------------------------------

  if (baseline.expressionKind === candidate.expressionKind) {
    score += 10
    evidence.push("Same expression category")
  }

  // ----------------------------------------------------------
  // Structural anchor similarity
  // ----------------------------------------------------------

  const anchorSimilarity = similarity(baseline.anchor, candidate.anchor)

  if (anchorSimilarity > 0) {
    score += Math.round(anchorSimilarity * 12)

    evidence.push(
      `AST anchor similarity: ${Math.round(anchorSimilarity * 100)}%`
    )
  }

  return {
    location: candidate,
    score,
    evidence,
  }
}

// ============================================================
// MATCH SELECTION
//
// Important:
//
// Multiple candidates are retained.
// A candidate is never automatically accepted merely
// because it happens to be the first result.
// ============================================================

interface MatchResult {
  selected?: MatchCandidate
  candidates: MatchCandidate[]
  confidence: Confidence
}

function findBestMatch(
  baseline: StructuralContext,
  candidates: StructuralContext[]
): MatchResult {
  if (!candidates.length) {
    return {
      candidates: [],
      confidence: "UNMATCHED",
    }
  }

  const scored = candidates
    .map((candidate) => scoreCandidate(baseline, candidate))
    .sort((a, b) => b.score - a.score)

  const best = scored[0]
  const second = scored[1]

  if (best.score < MIN_MATCH_SCORE) {
    return {
      candidates: scored.slice(0, 5),
      confidence: "UNMATCHED",
    }
  }

  // Multiple candidates with nearly identical scores
  // should not be silently resolved.

  if (second && best.score - second.score < AMBIGUITY_MARGIN) {
    return {
      candidates: scored.slice(0, 5),
      confidence: "AMBIGUOUS",
    }
  }

  let confidence: Confidence = "LOW"

  if (best.score >= 80) {
    confidence = "HIGH"
  } else if (best.score >= 60) {
    confidence = "MEDIUM"
  }

  return {
    selected: best,
    candidates: scored.slice(0, 5),
    confidence,
  }
}

// ============================================================
// UTILITY COMPARISON
// ============================================================

function compareUtilities(baseline: string[], styled: string[]): Difference {
  const baselineSet = new Set(baseline)
  const styledSet = new Set(styled)

  return {
    unchanged: sort(baseline.filter((item) => styledSet.has(item))),

    added: sort(styled.filter((item) => !baselineSet.has(item))),

    removed: sort(baseline.filter((item) => !styledSet.has(item))),
  }
}

// ============================================================
// RESULT GENERATION
// ============================================================

function createResult(
  cssRule: CssRule,
  baseline: StructuralContext,
  styledLocations: StructuralContext[]
): Result {
  const match = findBestMatch(baseline, styledLocations)

  const styled = match.selected?.location

  const baseUtilities = unique([...cssRule.utilities, ...baseline.utilities])

  const styledUtilities = styled ? styled.utilities : []

  if (match.confidence === "UNMATCHED" || !styled) {
    return {
      className: cssRule.className,

      cssSelector: cssRule.selector,
      cssLine: cssRule.line,
      cssUtilities: cssRule.utilities,

      component: baseline.relativeFile,

      defaultLocation: baseline,

      confidence: match.confidence,
      status: "UNMATCHED",

      evidence: [],

      candidates: match.candidates,

      effectiveDefault: baseUtilities,
      effectiveStyled: [],

      unchanged: [],
      added: [],
      removed: [],
    }
  }

  if (match.confidence === "AMBIGUOUS") {
    return {
      className: cssRule.className,

      cssSelector: cssRule.selector,
      cssLine: cssRule.line,
      cssUtilities: cssRule.utilities,

      component: baseline.relativeFile,

      defaultLocation: baseline,

      confidence: "AMBIGUOUS",
      status: "AMBIGUOUS",

      evidence: [],

      candidates: match.candidates,

      effectiveDefault: baseUtilities,
      effectiveStyled: [],

      unchanged: [],
      added: [],
      removed: [],
    }
  }

  const difference = compareUtilities(baseUtilities, styledUtilities)

  const modified = difference.added.length > 0 || difference.removed.length > 0

  return {
    className: cssRule.className,

    cssSelector: cssRule.selector,
    cssLine: cssRule.line,
    cssUtilities: cssRule.utilities,

    component: baseline.relativeFile,

    defaultLocation: baseline,
    styledLocation: styled,

    confidence: match.confidence,
    status: modified ? "MODIFIED" : "UNCHANGED",

    score: match.selected?.score,

    evidence: match.selected?.evidence ?? [],

    candidates: match.candidates,

    effectiveDefault: baseUtilities,
    effectiveStyled: styledUtilities,

    ...difference,
  }
}

// ============================================================
// ANALYSIS ENGINE
// ============================================================

function analyzeStyle(style: string, cssRules: CssRule[]): Report {
  const styledRoot = path.join(STYLES_ROOT, style, "ui")

  if (!exists(styledRoot)) {
    throw new Error(`Missing style directory: ${styledRoot}`)
  }

  console.log(`\nAnalyzing: ${style}`)

  const defaultFiles = discoverFiles(DEFAULT_UI_ROOT)

  const styledFiles = discoverFiles(styledRoot)

  console.log(`Default files: ${defaultFiles.length}`)

  console.log(`Styled files: ${styledFiles.length}`)

  // One project per tree, so all AST files share
  // a consistent TypeScript environment.

  const defaultProject = new Project({
    skipAddingFilesFromTsConfig: true,

    compilerOptions: {
      allowJs: true,
      jsx: 4,
      target: 99,
      noResolve: true,
    },
  })

  const styledProject = new Project({
    skipAddingFilesFromTsConfig: true,

    compilerOptions: {
      allowJs: true,
      jsx: 4,
      target: 99,
      noResolve: true,
    },
  })

  console.log("Indexing default components...")

  const defaultIndex = buildDefaultIndex(defaultFiles, defaultProject)

  console.log(`Indexed CSS class references: ${defaultIndex.size}`)

  console.log("Indexing styled components...")

  const styledIndex = buildStyledIndex(styledFiles, styledProject)

  console.log(`Indexed styled component files: ${styledIndex.size}`)

  const results: Result[] = []

  // CSS-FIRST:
  // Every CSS selector is the starting point.

  for (const cssRule of cssRules) {
    const defaultLocations = defaultIndex.get(cssRule.className) ?? []

    if (!defaultLocations.length) {
      results.push({
        className: cssRule.className,

        cssSelector: cssRule.selector,
        cssLine: cssRule.line,
        cssUtilities: cssRule.utilities,

        component: "(not found)",

        confidence: "UNMATCHED",
        status: "UNMATCHED",

        evidence: [],

        effectiveDefault: cssRule.utilities,
        effectiveStyled: [],

        unchanged: [],
        added: [],
        removed: [],
      })

      continue
    }

    for (const baseline of defaultLocations) {
      // First preference:
      // Same relative file in the styled tree.

      let candidates = styledIndex.get(baseline.relativeFile) ?? []

      // If the matching file does not exist, do not
      // immediately search unrelated files.
      //
      // The report should preserve this distinction.

      if (!candidates.length) {
        results.push({
          className: cssRule.className,

          cssSelector: cssRule.selector,
          cssLine: cssRule.line,
          cssUtilities: cssRule.utilities,

          component: baseline.relativeFile,

          defaultLocation: baseline,

          confidence: "UNMATCHED",
          status: "UNMATCHED",

          evidence: ["Corresponding styled component file does not exist"],

          effectiveDefault: unique([
            ...cssRule.utilities,
            ...baseline.utilities,
          ]),

          effectiveStyled: [],

          unchanged: [],
          added: [],
          removed: [],
        })

        continue
      }

      const result = createResult(cssRule, baseline, candidates)

      results.push(result)
    }
  }

  // ----------------------------------------------------------
  // SUMMARY
  // ----------------------------------------------------------

  const summary = {
    totalClasses: results.length,

    modified: results.filter((item) => item.status === "MODIFIED").length,

    unchanged: results.filter((item) => item.status === "UNCHANGED").length,

    ambiguous: results.filter((item) => item.status === "AMBIGUOUS").length,

    unmatched: results.filter((item) => item.status === "UNMATCHED").length,

    highConfidence: results.filter((item) => item.confidence === "HIGH").length,

    mediumConfidence: results.filter((item) => item.confidence === "MEDIUM")
      .length,

    lowConfidence: results.filter((item) => item.confidence === "LOW").length,
  }

  return {
    style,
    generatedAt: new Date().toISOString(),
    summary,
    results,
  }
}

// ============================================================
// MARKDOWN REPORT
// ============================================================

function inline(value: string): string {
  return `\`${value.replace(/`/g, "\\`")}\``
}

function renderList(items: string[]): string {
  if (!items.length) return "_None_"

  return items.map((item) => `- ${inline(item)}`).join("\n")
}

function renderLocation(location?: StructuralContext): string {
  if (!location) return "_Not available_"

  return [
    `- File: ${inline(location.relativeFile)}`,
    `- Line: ${location.line}:${location.column}`,
    `- Owner: ${inline(location.owner || "(unknown)")}`,
    `- Property: ${inline(location.property || "(unknown)")}`,
    `- Expression: ${inline(location.expressionKind)}`,
    `- AST: ${inline(location.anchor || "(root)")}`,
    `- Discovery: ${location.source}`,
  ].join("\n")
}

function renderCandidates(candidates: MatchCandidate[] = []): string {
  if (!candidates.length) return "_No candidates._"

  return candidates
    .map((candidate, index) => {
      return [
        `### Candidate ${index + 1}`,
        "",
        `- Score: ${candidate.score}`,
        `- File: ${inline(candidate.location.relativeFile)}`,
        `- Line: ${candidate.location.line}`,
        `- Owner: ${inline(candidate.location.owner || "(unknown)")}`,
        `- Property: ${inline(candidate.location.property || "(unknown)")}`,
        `- AST: ${inline(candidate.location.anchor || "(root)")}`,
        `- Evidence: ${candidate.evidence.join(", ") || "None"}`,
      ].join("\n")
    })
    .join("\n\n")
}

function renderResult(result: Result, index: number): string {
  const lines: string[] = []

  lines.push(`### ${index + 1}. ${result.className}`)

  lines.push("")

  lines.push(`**Status:** ${result.status}`)
  lines.push(`**Confidence:** ${result.confidence}`)

  if (result.score !== undefined) {
    lines.push(`**Match score:** ${result.score}/100`)
  }

  lines.push(`**Component:** ${inline(result.component)}`)

  lines.push(`**CSS selector:** ${inline(result.cssSelector)}`)
  lines.push(`**CSS line:** ${result.cssLine}`)

  lines.push("")

  lines.push("#### Default component location")
  lines.push(renderLocation(result.defaultLocation))

  lines.push("")

  lines.push("#### Styled component location")
  lines.push(renderLocation(result.styledLocation))

  lines.push("")

  lines.push("#### Default CSS utilities")
  lines.push(renderList(result.cssUtilities))

  lines.push("")

  lines.push("#### Effective default utilities")
  lines.push(renderList(result.effectiveDefault))

  lines.push("")

  lines.push("#### Effective styled utilities")
  lines.push(renderList(result.effectiveStyled))

  lines.push("")

  if (result.status === "MODIFIED" || result.status === "UNCHANGED") {
    lines.push("#### Unchanged")
    lines.push(renderList(result.unchanged))

    lines.push("")

    lines.push("#### Added in styled component")
    lines.push(renderList(result.added))

    lines.push("")

    lines.push("#### Removed from default")
    lines.push(renderList(result.removed))

    lines.push("")
  }

  if (result.evidence.length) {
    lines.push("#### Matching evidence")

    for (const evidence of result.evidence) {
      lines.push(`- ${evidence}`)
    }

    lines.push("")
  }

  if (result.status === "AMBIGUOUS" || result.status === "UNMATCHED") {
    lines.push("#### Candidate analysis")
    lines.push(renderCandidates(result.candidates))

    lines.push("")
  }

  lines.push("---")
  lines.push("")

  return lines.join("\n")
}

function generateMarkdown(report: Report): string {
  const lines: string[] = []

  lines.push(`# CSS Style Comparison: ${report.style}`)

  lines.push("")

  lines.push(`Generated: ${report.generatedAt}`)

  lines.push("")

  lines.push("## Summary")
  lines.push("")

  for (const [key, value] of Object.entries(report.summary)) {
    lines.push(`- ${key}: ${value}`)
  }

  lines.push("")

  lines.push("## Analysis results")
  lines.push("")

  const groups: Status[] = ["MODIFIED", "AMBIGUOUS", "UNMATCHED", "UNCHANGED"]

  for (const status of groups) {
    const group = report.results.filter((item) => item.status === status)

    if (!group.length) continue

    lines.push(`## ${status}`)
    lines.push("")

    for (const result of group) {
      lines.push(renderResult(result, report.results.indexOf(result)))
    }
  }

  return lines.join("\n")
}

// ============================================================
// OUTPUT
// ============================================================

function saveReport(report: Report): void {
  fs.mkdirSync(REPORT_ROOT, {
    recursive: true,
  })

  const markdownPath = path.join(REPORT_ROOT, `style-${report.style}.md`)

  const jsonPath = path.join(REPORT_ROOT, `style-${report.style}.json`)

  fs.writeFileSync(markdownPath, generateMarkdown(report), "utf8")

  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), "utf8")

  console.log("\nReports generated:")

  console.log(normalize(path.relative(ROOT, markdownPath)))

  console.log(normalize(path.relative(ROOT, jsonPath)))

  console.log("\nSummary:")

  console.table(report.summary)
}

// ============================================================
// CLI
// ============================================================

function getRequestedStyles(): string[] {
  const args = process.argv.slice(2)

  const stylesArg = args.find((arg) => arg.startsWith("--styles="))

  if (stylesArg) {
    return stylesArg
      .slice("--styles=".length)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)
  }

  const styleArg = args.find((arg) => arg.startsWith("--style="))

  if (styleArg) {
    return [styleArg.slice("--style=".length).trim()]
  }

  return fs
    .readdirSync(STYLES_ROOT, {
      withFileTypes: true,
    })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((style) => style !== DEFAULT_STYLE && style !== "_headless")
    .sort()
}

// ============================================================
// ENTRY POINT
// ============================================================

async function main() {
  console.log("======================================")
  console.log(" CSS STYLE COMPARISON ENGINE")
  console.log("======================================")

  console.log(`Baseline CSS: ${normalize(path.relative(ROOT, DEFAULT_CSS))}`)

  console.log(`Default UI: ${normalize(path.relative(ROOT, DEFAULT_UI_ROOT))}`)

  console.log(`Reports: ${normalize(path.relative(ROOT, REPORT_ROOT))}`)

  if (!exists(DEFAULT_CSS)) {
    throw new Error(`Baseline CSS not found: ${DEFAULT_CSS}`)
  }

  if (!exists(DEFAULT_UI_ROOT)) {
    throw new Error(`Default UI directory not found: ${DEFAULT_UI_ROOT}`)
  }

  const cssRules = extractCssRules(DEFAULT_CSS)

  console.log(`\nCSS classes discovered: ${cssRules.length}`)

  const styles = getRequestedStyles()

  if (!styles.length) {
    throw new Error("No styles available.")
  }

  console.log(`Styles: ${styles.join(", ")}`)

  for (const style of styles) {
    if (style === DEFAULT_STYLE) continue

    const report = analyzeStyle(style, cssRules)

    saveReport(report)
  }

  console.log("\n======================================")
  console.log(" ANALYSIS COMPLETE")
  console.log("======================================")
}

main().catch((error) => {
  console.error("\nFatal error:")
  console.error(error)

  process.exitCode = 1
})
