// Works out the list behind /components: every file in src/components,
// which folder it's in, and which pages really draw it.
//
//   npm run components
//
// "Really draw" means the page (or something the page draws) uses the
// component in its code. An import whose tag is commented out doesn't
// count, so a section switched off on the home page shows as not used.
// The /components page itself is left out, since it draws everything.
//
// Run it again after adding, removing or switching off a component, and
// commit the file it writes (src/app/components/_showcase/index.json).

import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const COMPONENTS = path.join(SRC, "components");
const SHOWCASE = path.join(SRC, "app", "components");
const OUT = path.join(SHOWCASE, "_showcase", "index.json");

const rel = (file) => path.relative(ROOT, file).split(path.sep).join("/");

function walk(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, found);
    else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith(".d.ts"))
      found.push(full);
  }
  return found;
}

// "@/x" and "./x" to a real file, or nothing (a package, an image, a style).
function resolve(from, spec) {
  let base;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
  else return undefined;
  for (const tail of ["", ".ts", ".tsx", "/index.ts", "/index.tsx"]) {
    const file = base + tail;
    if (fs.existsSync(file) && fs.statSync(file).isFile())
      return /\.(ts|tsx)$/.test(file) ? file : undefined;
  }
  return undefined;
}

const files = walk(SRC).filter((file) => !file.startsWith(SHOWCASE + path.sep));

/** file -> the files it really uses. */
const uses = new Map();
/** file -> what the showcase needs to know about a component file. */
const facts = new Map();

for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  const source = ts.createSourceFile(
    file,
    text,
    ts.ScriptTarget.Latest,
    true,
    file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );

  /** local name -> the file it came from. */
  const bindings = new Map();
  const always = new Set();

  for (const node of source.statements) {
    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      const target = resolve(file, node.moduleSpecifier.text);
      if (!target) continue;
      const clause = node.importClause;
      if (!clause) {
        always.add(target);
        continue;
      }
      if (clause.isTypeOnly) continue;
      if (clause.name) bindings.set(clause.name.text, target);
      const named = clause.namedBindings;
      if (named && ts.isNamespaceImport(named))
        bindings.set(named.name.text, target);
      if (named && ts.isNamedImports(named))
        for (const el of named.elements)
          if (!el.isTypeOnly) bindings.set(el.name.text, target);
    }
    if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier) &&
      !node.isTypeOnly
    ) {
      const target = resolve(file, node.moduleSpecifier.text);
      if (target) always.add(target);
    }
  }

  // Which of those names the code really mentions. Comments aren't code,
  // so a commented-out tag doesn't count.
  const mentioned = new Set();
  const visit = (node) => {
    if (ts.isImportDeclaration(node)) return;
    if (ts.isIdentifier(node) && bindings.has(node.text))
      mentioned.add(node.text);
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      const target = resolve(file, node.arguments[0].text);
      if (target) always.add(target);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);

  const targets = new Set(always);
  for (const name of mentioned) targets.add(bindings.get(name));
  targets.delete(file);
  uses.set(file, targets);

  if (file.startsWith(COMPONENTS + path.sep) && file.endsWith(".tsx")) {
    let name = "";
    const exportsNamed = [];
    for (const node of source.statements) {
      const mods = ts.canHaveModifiers(node)
        ? (ts.getModifiers(node) ?? [])
        : [];
      const exported = mods.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
      const isDefault = mods.some(
        (m) => m.kind === ts.SyntaxKind.DefaultKeyword,
      );
      if (ts.isFunctionDeclaration(node) && exported && node.name) {
        if (isDefault) name = node.name.text;
        else if (/^[A-Z]/.test(node.name.text))
          exportsNamed.push(node.name.text);
      }
      if (ts.isVariableStatement(node) && exported)
        for (const decl of node.declarationList.declarations)
          if (ts.isIdentifier(decl.name) && /^[A-Z][a-z]/.test(decl.name.text))
            exportsNamed.push(decl.name.text);
      if (ts.isExportAssignment(node) && ts.isIdentifier(node.expression))
        name = node.expression.text;
    }
    facts.set(file, {
      name: name || path.basename(file, ".tsx"),
      parts: name ? [] : exportsNamed,
      client: /^\s*["']use client["']/.test(text),
    });
  }
}

// The address a file in src/app answers to, in words.
function routeOf(file) {
  const inApp = path.relative(path.join(SRC, "app"), file).split(path.sep);
  const leaf = inApp.pop();
  const where = "/" + inApp.filter((part) => !/^\(.*\)$/.test(part)).join("/");
  if (leaf === "page.tsx") return where;
  if (leaf === "layout.tsx")
    return where === "/" ? "every page" : `${where}/* (layout)`;
  if (leaf === "route.ts" || leaf === "route.tsx") return `${where} (API)`;
  return `${where === "/" ? "" : where}/${leaf.replace(/\.tsx?$/, "")}`;
}

const starts = files.filter(
  (file) =>
    file.startsWith(path.join(SRC, "app") + path.sep) ||
    file === path.join(SRC, "proxy.ts"),
);

/** component file -> the places that reach it. */
const reachedFrom = new Map();
for (const start of starts) {
  const label = start.endsWith("proxy.ts") ? "every request" : routeOf(start);
  const seen = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const file = queue.pop();
    for (const next of uses.get(file) ?? []) {
      if (seen.has(next)) continue;
      seen.add(next);
      queue.push(next);
      if (facts.has(next)) {
        if (!reachedFrom.has(next)) reachedFrom.set(next, new Set());
        reachedFrom.get(next).add(label);
      }
    }
  }
}

/** component file -> the components that use it directly. */
const insideOf = new Map();
for (const [file, targets] of uses) {
  if (!facts.has(file)) continue;
  for (const target of targets) {
    if (!facts.has(target)) continue;
    if (!insideOf.has(target)) insideOf.set(target, new Set());
    insideOf.get(target).add(facts.get(file).name);
  }
}

// Pages first, shortest address first; layouts and the rest after.
const order = (a, b) => {
  const rank = (s) => (s === "every page" ? 0 : s.includes("(") ? 2 : 1);
  return rank(a) - rank(b) || a.length - b.length || a.localeCompare(b);
};

const list = [...facts.entries()]
  .map(([file, fact]) => {
    const inComponents = path.relative(COMPONENTS, file).split(path.sep);
    return {
      file: rel(file),
      folder: inComponents[0],
      name: fact.name,
      parts: fact.parts,
      client: fact.client,
      usedOn: [...(reachedFrom.get(file) ?? [])].sort(order),
      inside: [...(insideOf.get(file) ?? [])].sort(),
    };
  })
  .sort((a, b) => a.file.localeCompare(b.file));

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ components: list }, null, 2) + "\n");

const unused = list.filter((item) => item.usedOn.length === 0);
console.log(
  `${list.length} components, ${unused.length} not used on any page. Wrote ${rel(OUT)}`,
);
