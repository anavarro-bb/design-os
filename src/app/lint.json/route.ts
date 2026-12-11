import {
  DEFAULT_POLICY,
  LINT_MANIFEST_DESCRIPTION,
  LINT_PRESETS,
  LINT_RULES,
  LINT_SCOPES,
} from "@/lib/lint-rules";

/** The lint policy as data, so an agent can check its own output against the
 *  rules this system ships before writing them. */
export function GET() {
  return Response.json(
    {
      description: LINT_MANIFEST_DESCRIPTION,
      rules: LINT_RULES.map(({ id, title, detail, category }) => ({
        id,
        title,
        detail,
        category,
        severity: DEFAULT_POLICY.severity[id] ?? "warn",
        locked: Boolean(DEFAULT_POLICY.locked[id]),
      })),
      presets: LINT_PRESETS.map((preset) => preset.label),
      scopes: LINT_SCOPES,
      restyling: DEFAULT_POLICY.restyling,
    },
    { headers: { "cache-control": "public, max-age=3600" } },
  );
}
