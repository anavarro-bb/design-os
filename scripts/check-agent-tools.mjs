// Self-check for the Agent tab's tool surface: it must stay derived from the
// modules that implement the operations. A tool list that drifts from the code
// is worse than no tool list, because an agent would call what is not there.
import { registerHooks } from 'node:module';

// Node resolves extensionless relative imports literally; the app's own TS
// imports omit the extension, so add it on the retry.
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (error) {
      if (!specifier.startsWith('.')) throw error;
      return next(`${specifier}.ts`, context);
    }
  },
});

const lib = (name) => import(new URL(`../src/lib/${name}.ts`, import.meta.url).pathname);

const { argSignature, buildAgentTools, agentEndpoints } = await lib('agent-tools');
const { MUTABLE_FIELDS } = await lib('agent-run');
const { buildAgentRegistry } = await lib('agent-export');
const { ICON_SETS } = await lib('icon-sets-manifest');
const { COMPONENTS } = await lib('nav');
const { DEFAULT_SYSTEM } = await lib('system-defaults');
const { decode } = await lib('system-token');
const { LINT_MANIFEST_DESCRIPTION } = await lib('lint-rules');

const problems = [];
const system = { ...DEFAULT_SYSTEM, name: 'Edited', radius: 1, light: { '--primary': 'oklch(0 0 0)' } };
const tools = buildAgentTools(system, { componentSlug: null });
const byName = Object.fromEntries(tools.map((tool) => [tool.name, tool]));

for (const name of ['get_foundation', 'set_foundation', 'set_icons', 'read_component']) {
  if (!byName[name]) problems.push(`${name} is missing from the tool list`);
}

// The foundation read reports exactly the registry:theme item it returns.
const cssVars = buildAgentRegistry(system).items[0].cssVars;
const total =
  Object.keys(cssVars.theme).length +
  Object.keys(cssVars.light).length +
  Object.keys(cssVars.dark).length;
if (!byName.get_foundation?.target.startsWith(`${total} tokens`)) {
  problems.push(`get_foundation should count ${total} tokens: ${byName.get_foundation?.target}`);
}

// The foundation write lists every field a run may actually write.
const written = byName.set_foundation?.args.map((arg) => arg.name) ?? [];
for (const field of MUTABLE_FIELDS) {
  if (!written.includes(field)) problems.push(`set_foundation does not list ${field}`);
}
if (written.length !== MUTABLE_FIELDS.length) {
  problems.push(`set_foundation lists fields no run writes: ${written.join(', ')}`);
}
if (argSignature(byName.set_foundation?.args ?? []) !== '{ radius?: number, spacing?: number }') {
  problems.push(`unexpected set_foundation signature: ${argSignature(byName.set_foundation.args)}`);
}

// set_icons offers the real icon sets and always refuses on this surface.
if (byName.set_icons?.args[0]?.values?.join() !== ICON_SETS.join()) {
  problems.push('set_icons does not offer the icon-set manifest');
}
if (byName.set_icons?.refusal !== 'Nothing applied: set_icons is not available here. Icons are added on the Icons page.') {
  problems.push(`unexpected set_icons refusal: ${byName.set_icons?.refusal}`);
}

// A read refuses only when the page names no component to resolve.
if (byName.read_component?.args[0]?.values?.length !== COMPONENTS.length) {
  problems.push('read_component does not offer every component');
}
if (byName.read_component?.refusal !== 'Nothing read: give the id or the slug.') {
  problems.push(`unexpected read_component refusal: ${byName.read_component?.refusal}`);
}
const resolved = buildAgentTools(system, { componentSlug: 'button' }).find(
  (tool) => tool.name === 'read_component',
);
if (resolved?.refusal) problems.push('read_component refuses even with a slug resolved');
if (resolved?.target !== '/usage/button') {
  problems.push(`read_component should read /usage/button: ${resolved?.target}`);
}

// Every endpoint is one this app serves, and the token URLs round-trip.
const endpoints = agentEndpoints(system);
const paths = endpoints.map((endpoint) => endpoint.path);
for (const expected of ['/registry.json', '/lint.json']) {
  if (!paths.includes(expected)) problems.push(`${expected} is missing from the endpoints`);
}
if (endpoints.find((endpoint) => endpoint.path === '/lint.json')?.description !== LINT_MANIFEST_DESCRIPTION) {
  problems.push('/lint.json is not described the way the route describes itself');
}
for (const prefix of ['/registry/', '/s/']) {
  const path = paths.find((candidate) => candidate.startsWith(prefix));
  if (!path) {
    problems.push(`no ${prefix}<token> endpoint`);
    continue;
  }
  const back = decode(path.slice(prefix.length));
  if (JSON.stringify(back) !== JSON.stringify(system)) {
    problems.push(`${prefix}<token> does not decode back to this system`);
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
console.log(`${tools.length} tools, ${endpoints.length} endpoints, all derived`);
