"use client";

import { IconPlus, IconX } from "@tabler/icons-react";
import { useState } from "react";
import {
  CONTROL_LIKE_BASES,
  groupEdited,
  type ActionResult,
  type ClassGroup,
  type CustomComponent,
  type useCustomComponent,
} from "@/lib/custom-components";
import { CollapsibleSection, PanelRow, PanelSection, ResetButton } from "./primitives";

type Actions = ReturnType<typeof useCustomComponent>;

function Chips({ classes, onRemove }: { classes: string[]; onRemove: (cls: string) => void }) {
  return (
    <ul className="flex flex-wrap gap-1">
      {classes.map((utility) => (
        <li key={utility}>
          <span className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-1 pl-2 font-app-mono text-app-fg">
            {utility}
            <button
              type="button"
              aria-label={`Remove ${utility}`}
              onClick={() => onRemove(utility)}
              className="text-app-fg-subtle hover:text-app-fg"
            >
              <IconX size={12} stroke={2} />
            </button>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** One text field plus an Add button; shows whatever message the action
 *  returns, so every validation string lands where the user caused it. */
function AddRow({
  placeholder,
  ariaLabel,
  onAdd,
  mono = true,
}: {
  placeholder: string;
  ariaLabel: string;
  onAdd: (value: string) => ActionResult | void;
  mono?: boolean;
}) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);

  const commit = () => {
    const result = onAdd(draft);
    if (result && result.kind === "invalid") {
      setError(result.message);
      return;
    }
    setError(null);
    setDraft("");
  };

  return (
    <div className="grid gap-1">
      <div className="flex gap-1">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") commit();
          }}
          aria-label={ariaLabel}
          placeholder={placeholder}
          className={`h-7 min-w-0 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg outline-none placeholder:text-app-fg-subtle ${mono ? "font-app-mono" : ""}`}
        />
        <button
          type="button"
          onClick={commit}
          aria-label={ariaLabel}
          className="grid size-7 shrink-0 place-items-center rounded-[var(--app-radius-md)] bg-app-accent text-app-accent-contrast"
        >
          <IconPlus size={14} stroke={2} />
        </button>
      </div>
      {error && <p className="text-app-danger-text">{error}</p>}
    </div>
  );
}

/** A two-field add row, for anything created with a name and its first
 *  utility at once: a variant, a size, or a rule. */
function AddPairRow({
  nameLabel,
  namePlaceholder,
  onAdd,
}: {
  nameLabel: string;
  namePlaceholder: string;
  onAdd: (name: string, utility: string) => ActionResult;
}) {
  const [name, setName] = useState("");
  const [utility, setUtility] = useState("");
  const [error, setError] = useState<string | null>(null);

  const commit = () => {
    const result = onAdd(name, utility);
    if (result.kind === "invalid") {
      setError(result.message);
      return;
    }
    setError(null);
    setName("");
    setUtility("");
  };

  return (
    <div className="grid gap-1">
      <div className="flex gap-1">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-label={nameLabel}
          placeholder={namePlaceholder}
          className="h-7 min-w-0 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
        />
        <input
          value={utility}
          onChange={(event) => setUtility(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") commit();
          }}
          aria-label="First utility"
          placeholder="h-9 px-4"
          className="h-7 min-w-0 flex-1 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 font-app-mono text-app-fg outline-none placeholder:text-app-fg-subtle"
        />
        <button
          type="button"
          onClick={commit}
          aria-label={nameLabel}
          className="grid size-7 shrink-0 place-items-center rounded-[var(--app-radius-md)] bg-app-accent text-app-accent-contrast"
        >
          <IconPlus size={14} stroke={2} />
        </button>
      </div>
      {error && <p className="text-app-danger-text">{error}</p>}
    </div>
  );
}

/** One ClassGroup's row: its utilities, an add row, and a reset once edited.
 *  Shared shape for variants, sizes, and rules. */
function GroupEditor({
  group,
  onAddUtility,
  onRemoveUtility,
  onReset,
  onRemoveGroup,
  extra,
}: {
  group: ClassGroup;
  onAddUtility: (cls: string) => ActionResult;
  onRemoveUtility: (cls: string) => ActionResult | void;
  onReset: () => void;
  onRemoveGroup?: () => void;
  extra?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const edited = groupEdited(group);

  const remove = (cls: string) => {
    const result = onRemoveUtility(cls);
    if (result && result.kind === "invalid") setError(result.message);
    else setError(null);
  };

  return (
    <div className="grid gap-1">
      <PanelRow
        label={
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="truncate pl-2 text-left hover:text-app-fg"
          >
            {group.name}
          </button>
        }
      >
        <span className="flex items-center gap-1 font-app-mono text-app-fg-subtle">
          {group.classes.length} {group.classes.length === 1 ? "utility" : "utilities"}
          {edited ? " · edited" : ""}
          {onRemoveGroup && (
            <button
              type="button"
              aria-label={`Remove ${group.name}`}
              onClick={onRemoveGroup}
              className="text-app-fg-subtle hover:text-app-fg"
            >
              <IconX size={12} stroke={2} />
            </button>
          )}
        </span>
      </PanelRow>
      {open && (
        <div className="grid gap-1 pl-2">
          <Chips classes={group.classes} onRemove={remove} />
          {error && <p className="text-app-danger-text">{error}</p>}
          <AddRow
            placeholder="rounded-full"
            ariaLabel={`Add a utility to ${group.name}`}
            onAdd={(value) => {
              const result = onAddUtility(value);
              if (result.kind !== "invalid") setError(null);
              return result;
            }}
          />
          {extra}
          {edited && (
            <button type="button" onClick={onReset} className="mt-1 self-start text-app-fg-subtle hover:text-app-fg">
              Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
}

const BYTE_LIMIT = 8 * 1024;
const byteLength = (value: unknown) => new TextEncoder().encode(JSON.stringify(value)).length;

/** The editor for a custom component's own files, variants, sizes, states,
 *  layers and rules — this app's only such editor, so it follows the
 *  reference's copy directly rather than reusing the built-in ComponentPanel. */
export function CustomComponentPanel({
  component,
  actions,
  selectedElement,
}: {
  component: CustomComponent;
  actions: Actions;
  selectedElement: { tag: string; classes: string[] } | null;
}) {
  const changedVariants = component.variants.filter(groupEdited).length;
  const editedRules = component.rules.filter(groupEdited).length;
  const canFollowControls = CONTROL_LIKE_BASES.includes(component.base);

  const specimen = { variants: component.variants, sizeAxis: component.sizeAxis, states: component.states };
  const partTable = { files: component.files, layers: component.layers, rules: component.rules };
  const specimenTooLarge = byteLength(specimen) > BYTE_LIMIT;
  const partTableTooLarge = byteLength(partTable) > BYTE_LIMIT;

  const selectedRule = selectedElement
    ? component.rules.find((rule) => selectedElement.classes.includes(rule.className))
    : undefined;

  const [fileError, setFileError] = useState<string | null>(null);

  return (
    <>
      <PanelSection title="Files">
        <p className="text-app-fg-subtle">
          Its name, spec, specimen, files and demo are in the data block (component).
        </p>
        <ul className="flex flex-wrap gap-1">
          {component.files.map((file) => (
            <li key={file}>
              <span className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-1 pl-2 font-app-mono text-app-fg">
                {file}
                <button
                  type="button"
                  aria-label={`Remove ${file}`}
                  onClick={() => {
                    const result = actions.removeFile(file);
                    setFileError(result.kind === "invalid" ? result.message : null);
                  }}
                  className="text-app-fg-subtle hover:text-app-fg"
                >
                  <IconX size={12} stroke={2} />
                </button>
              </span>
            </li>
          ))}
        </ul>
        {fileError && <p className="text-app-danger-text">{fileError}</p>}
        <AddRow
          placeholder="use-component.ts"
          ariaLabel="Add a file"
          onAdd={(value) => {
            const result = actions.addFile(value);
            setFileError(null);
            return result;
          }}
        />
      </PanelSection>

      <CollapsibleSection title="Variants" defaultOpen={false}>
        <PanelRow label="Changed variants">
          <div className="flex items-center gap-1">
            <span>{changedVariants}</span>
            <ResetButton
              label="Reset every variant to its built utilities."
              onReset={actions.resetAllVariants}
            />
          </div>
        </PanelRow>
        {component.variants.map((variant) => (
          <GroupEditor
            key={variant.id}
            group={variant}
            onAddUtility={(cls) => actions.addVariantUtility(variant.id, cls)}
            onRemoveUtility={(cls) => actions.removeVariantUtility(variant.id, cls)}
            onReset={() => actions.resetVariant(variant.id)}
            onRemoveGroup={() => actions.removeVariant(variant.id)}
          />
        ))}
        <p className="text-app-fg-subtle">A variant needs at least one utility.</p>
        <AddPairRow
          nameLabel="Add new variant"
          namePlaceholder="outline"
          onAdd={(name, utility) => actions.addVariant(name, utility)}
        />
      </CollapsibleSection>

      <CollapsibleSection title="Sizes" defaultOpen={false}>
        {component.sizeAxis ? (
          <>
            <p className="text-app-fg-subtle">A created size axis is kept in its sizes, not here.</p>
            <PanelRow label="Axis">
              <span className="text-app-fg">{component.sizeAxis.name}</span>
            </PanelRow>
            {component.sizeAxis.sizes.map((size) => (
              <GroupEditor
                key={size.id}
                group={size}
                onAddUtility={(cls) => actions.addSizeUtility(size.id, cls)}
                onRemoveUtility={(cls) => actions.removeSizeUtility(size.id, cls)}
                onReset={() => actions.resetVariant(size.id)}
                onRemoveGroup={() => actions.removeSize(size.id)}
                extra={
                  <label className="flex items-center gap-2 text-app-fg-muted">
                    <input
                      type="checkbox"
                      checked={size.followsControls}
                      disabled={!canFollowControls}
                      onChange={() => actions.toggleFollowsControls(size.id)}
                    />
                    Follow Controls
                  </label>
                }
              />
            ))}
            {component.sizeAxis.sizes.length === 1 && (
              <p className="text-app-fg-subtle">Back to one value per axis</p>
            )}
            <p className="text-app-fg-subtle">Only a size of button, toggle or input can follow Controls.</p>
            <AddPairRow
              nameLabel="Add size"
              namePlaceholder="lg"
              onAdd={(name, utility) => actions.addSize(name, utility)}
            />
          </>
        ) : (
          <CreateAxisForm onCreate={actions.createSizeAxis} />
        )}
      </CollapsibleSection>

      <CollapsibleSection title="States" defaultOpen={false}>
        <ul className="flex flex-wrap gap-1">
          {component.states.map((state) => (
            <li key={state}>
              <span className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-1 pl-2 text-app-fg">
                {state}
                <button
                  type="button"
                  aria-label={`Remove ${state}`}
                  onClick={() => actions.removeState(state)}
                  className="text-app-fg-subtle hover:text-app-fg"
                >
                  <IconX size={12} stroke={2} />
                </button>
              </span>
            </li>
          ))}
        </ul>
        <AddRow placeholder="loading" ariaLabel="Add a state" onAdd={(value) => actions.addState(value)} mono={false} />
      </CollapsibleSection>

      <CollapsibleSection title="Layers" defaultOpen={false}>
        <ul className="flex flex-wrap gap-1">
          {component.layers.map((layer) => (
            <li key={layer}>
              <span className="flex h-6 items-center gap-1 rounded-[var(--app-radius-chip)] bg-app-surface-sunken pr-1 pl-2 text-app-fg">
                {layer}
                <button
                  type="button"
                  aria-label={`Remove ${layer}`}
                  onClick={() => actions.removeLayer(layer)}
                  className="text-app-fg-subtle hover:text-app-fg"
                >
                  <IconX size={12} stroke={2} />
                </button>
              </span>
            </li>
          ))}
        </ul>
        <AddRow placeholder="icon" ariaLabel="Add layer" onAdd={(value) => actions.addLayer(value)} mono={false} />
      </CollapsibleSection>

      <CollapsibleSection title="Rules" defaultOpen={false}>
        <p className="font-[var(--app-weight-strong)] text-app-fg">Dynamic classes</p>
        <p className="text-app-fg-subtle">Class names are written out in full so they can be checked</p>
        <PanelRow label="Edited rules">
          <div className="flex items-center gap-1">
            <span>{editedRules}</span>
            <ResetButton label="Reset rules" onReset={actions.resetAllRules} />
          </div>
        </PanelRow>
        {component.rules.map((rule) => (
          <div key={rule.id} className="grid gap-1">
            <GroupEditor
              group={rule}
              onAddUtility={(cls) => actions.addRuleUtility(rule.id, cls)}
              onRemoveUtility={(cls) => {
                actions.removeRuleUtility(rule.id, cls);
              }}
              onReset={() => actions.resetRule(rule.id)}
              onRemoveGroup={() => actions.removeRule(rule.id)}
              extra={<p className="text-app-fg-subtle">Selector: .{rule.className}</p>}
            />
            <ResetButton label="Reset rule" onReset={() => actions.resetRule(rule.id)} />
          </div>
        ))}
        <p className="text-app-fg-subtle">A custom rule&apos;s selector is its class name with a leading dot.</p>
        <AddPairRow nameLabel="Add rule" namePlaceholder="brand-icon" onAdd={(name, utility) => actions.addRule(name, utility)} />
      </CollapsibleSection>

      <CollapsibleSection title="Inspect" defaultOpen={false}>
        {!selectedElement ? (
          <p className="text-app-fg-subtle">Nothing to inspect here</p>
        ) : (
          <>
            <h4 className="font-[var(--app-weight-strong)] text-app-fg">Rules of the selected element</h4>
            {selectedRule ? (
              <GroupEditor
                group={selectedRule}
                onAddUtility={(cls) => actions.addRuleUtility(selectedRule.id, cls)}
                onRemoveUtility={(cls) => actions.removeRuleUtility(selectedRule.id, cls)}
                onReset={() => actions.resetRule(selectedRule.id)}
              />
            ) : (
              <p className="text-app-fg-subtle">No editable rule</p>
            )}
          </>
        )}
      </CollapsibleSection>

      <CollapsibleSection title="Data" defaultOpen={false}>
        <p className="text-app-fg-subtle">
          Its name, spec, specimen, files, demo, rules and problems are in the data block (component).
        </p>
        {specimenTooLarge ? (
          <p className="text-app-danger-text">The specimen props are larger than 8 KB as JSON.</p>
        ) : (
          <pre className="max-h-40 overflow-x-auto rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2 font-app-mono text-app-fg-subtle">
            {JSON.stringify(specimen, null, 2)}
          </pre>
        )}
        {partTableTooLarge ? (
          <p className="text-app-danger-text">The part table is larger than 8 KB as JSON.</p>
        ) : (
          <pre className="max-h-40 overflow-x-auto rounded-[var(--app-radius-md)] bg-app-surface-sunken p-2 font-app-mono text-app-fg-subtle">
            {JSON.stringify(partTable, null, 2)}
          </pre>
        )}
      </CollapsibleSection>
    </>
  );
}

function CreateAxisForm({
  onCreate,
}: {
  onCreate: (axisName: string, firstSizeName: string, firstUtility: string) => ActionResult;
}) {
  const [axisName, setAxisName] = useState("");
  const [sizeName, setSizeName] = useState("");
  const [utility, setUtility] = useState("");
  const [error, setError] = useState<string | null>(null);

  const commit = () => {
    const result = onCreate(axisName, sizeName, utility);
    if (result.kind === "invalid") {
      setError(result.message);
      return;
    }
    setError(null);
    setAxisName("");
    setSizeName("");
    setUtility("");
  };

  return (
    <div className="grid gap-1">
      <p className="text-app-fg-subtle">A group name is plain text with no space at either end.</p>
      <input
        value={axisName}
        onChange={(event) => setAxisName(event.target.value)}
        aria-label="Axis name"
        placeholder="Size"
        className="h-7 min-w-0 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
      />
      <input
        value={sizeName}
        onChange={(event) => setSizeName(event.target.value)}
        aria-label="First size name"
        placeholder="sm"
        className="h-7 min-w-0 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 text-app-fg outline-none placeholder:text-app-fg-subtle"
      />
      <input
        value={utility}
        onChange={(event) => setUtility(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit();
        }}
        aria-label="First size's utility"
        placeholder="h-8 px-3"
        className="h-7 min-w-0 rounded-[var(--app-radius-md)] bg-app-surface-sunken px-2 font-app-mono text-app-fg outline-none placeholder:text-app-fg-subtle"
      />
      <button
        type="button"
        onClick={commit}
        className="h-7 rounded-[var(--app-radius-md)] bg-app-accent px-2 font-[var(--app-weight-strong)] text-app-accent-contrast"
      >
        Create size axis
      </button>
      {error && <p className="text-app-danger-text">{error}</p>}
      <p className="text-app-fg-subtle">
        A size axis is created with its first size, as Add size adds one (addVariant on axis size).
      </p>
    </div>
  );
}
