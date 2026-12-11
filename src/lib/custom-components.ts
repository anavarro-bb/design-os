"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { slugify } from "./nav";

/** A named set of classes with its built-in baseline, so the panel can tell
 *  "Changed variants" / "Edited rules" apart from what shipped. */
export type ClassGroup = {
  id: string;
  name: string;
  classes: string[];
  createdClasses: string[];
};

/** "Only a size of button, toggle or input can follow Controls." */
export const CONTROL_LIKE_BASES = ["button", "toggle", "input"];

export type CustomSize = ClassGroup & { followsControls: boolean };

/** "A size axis is created with its first size, as Add size adds one
 *  (addVariant on axis size)." Null until the user creates one. */
export type SizeAxis = { name: string; sizes: CustomSize[] } | null;

/** "A custom rule's selector is its class name with a leading dot." */
export type CustomRule = ClassGroup & { className: string };

export type CustomComponent = {
  id: string;
  name: string;
  base: string;
  files: string[];
  variants: ClassGroup[];
  sizeAxis: SizeAxis;
  states: string[];
  layers: string[];
  rules: CustomRule[];
};

/** "Component limit reached" */
export const CUSTOM_COMPONENT_LIMIT = 24;

const KEY = "manager:custom-components";

const listeners = new Set<() => void>();
let cache: CustomComponent[] = [];
let cacheRaw: string | null = null;

/** Withheld until after hydration, for the same reason as the system store. */
let hydrated = false;

const uid = (prefix: string) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

function seedVariant(): ClassGroup {
  return { id: uid("v"), name: "default", classes: ["inline-flex"], createdClasses: ["inline-flex"] };
}

function seedComponent(id: string, name: string, base: string): CustomComponent {
  return {
    id,
    name,
    base,
    files: [`${slugify(name) || "component"}.tsx`],
    variants: [seedVariant()],
    sizeAxis: null,
    states: [],
    layers: [],
    rules: [],
  };
}

/** Fills in defaults for a component saved by an earlier, thinner shape. */
function normalize(raw: Partial<CustomComponent> & { id: string; name: string; base: string }): CustomComponent {
  return {
    id: raw.id,
    name: raw.name,
    base: raw.base,
    files: raw.files?.length ? raw.files : [`${slugify(raw.name) || "component"}.tsx`],
    variants: raw.variants?.length ? raw.variants : [seedVariant()],
    sizeAxis: raw.sizeAxis ?? null,
    states: raw.states ?? [],
    layers: raw.layers ?? [],
    rules: raw.rules ?? [],
  };
}

function read(): CustomComponent[] {
  if (typeof window === "undefined" || !hydrated) return [];
  const raw = window.localStorage.getItem(KEY);
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    try {
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      cache = Array.isArray(parsed) ? parsed.map((item) => normalize(item as CustomComponent)) : [];
    } catch {
      cache = [];
    }
  }
  return cache;
}

function write(next: CustomComponent[]) {
  window.localStorage.setItem(KEY, JSON.stringify(next));
  cacheRaw = window.localStorage.getItem(KEY);
  cache = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function removeById(id: string) {
  write(read().filter((c) => c.id !== id));
}

/** A one-shot status line read once by the page an action navigates to, e.g.
 *  "Built a component" after Create closes the dialog. Not a toast queue:
 *  only the component the action targeted ever consumes it. */
let lastAction: { id: string; message: string } | null = null;
const announce = (id: string, message: string) => {
  lastAction = { id, message };
};

/** Reads and clears the announcement for this id, if any is still pending. */
export function consumeLastAction(id: string): string | null {
  if (lastAction && lastAction.id === id) {
    const message = lastAction.message;
    lastAction = null;
    return message;
  }
  return null;
}

export type ValidationResult = { ok: true; value: string } | { ok: false; message: string };

export function validateComponentName(raw: string): ValidationResult {
  if (raw === "") return { ok: false, message: "Name cannot be empty." };
  const value = raw.trim();
  if (value === "") {
    return {
      ok: false,
      message:
        "The name has no visible characters, so nothing was built or saved. Send a name the user can read.",
    };
  }
  return { ok: true, value };
}

export function validateGroupName(raw: string): ValidationResult {
  if (raw === "") return { ok: false, message: "Axis name is required." };
  const value = raw.trim();
  if (value === "") {
    return {
      ok: false,
      message:
        "The group name has no visible characters, so nothing was built or saved. Send a group name the user can read.",
    };
  }
  return { ok: true, value };
}

export function validateVariantName(raw: string): ValidationResult {
  const value = raw.trim();
  if (value === "") return { ok: false, message: "Variant name is required." };
  return { ok: true, value };
}

export function validateFieldName(raw: string): ValidationResult {
  const value = raw.trim();
  if (value === "") return { ok: false, message: "Name cannot be empty." };
  return { ok: true, value };
}

export function validateClass(raw: string): ValidationResult {
  const value = raw.trim();
  if (value === "") return { ok: false, message: "A class cannot be empty." };
  return { ok: true, value };
}

/** Two class names differ if either their count or their sorted content does. */
function classesDiffer(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return true;
  const left = [...a].sort();
  const right = [...b].sort();
  return left.some((value, index) => value !== right[index]);
}

export function groupEdited(group: ClassGroup): boolean {
  return classesDiffer(group.classes, group.createdClasses);
}

/** Custom components live in the browser for now; the server renders none. */
export function useCustomComponents() {
  const items = useSyncExternalStore(subscribe, read, () => cache);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    cacheRaw = null;
    read();
    listeners.forEach((l) => l());
  }, []);

  const add = useCallback((name: string, base: string): AddResult => {
    const validated = validateComponentName(name);
    if (!validated.ok) return { ok: false, reason: "invalid", message: validated.message };
    if (read().length >= CUSTOM_COMPONENT_LIMIT) return { ok: false, reason: "limit" };
    const id = `${slugify(validated.value) || "component"}-${Date.now().toString(36)}`;
    write([...read(), seedComponent(id, validated.value, base)]);
    announce(id, "Built a component");
    return { ok: true, id };
  }, []);

  const remove = useCallback((id: string) => removeById(id), []);

  return { items, add, remove };
}

export function findCustomComponent(id: string) {
  return read().find((c) => c.id === id);
}

export type AddResult =
  | { ok: true; id: string }
  | { ok: false; reason: "invalid"; message: string }
  | { ok: false; reason: "limit" };

export type ActionResult = { kind: "ok" } | { kind: "unchanged" } | { kind: "invalid"; message: string };

/** The full editor for one custom component: every field the inspector shows,
 *  plus its own validation, matching the reference's own copy. */
export function useCustomComponent(id: string) {
  const items = useSyncExternalStore(subscribe, read, () => cache);

  useEffect(() => {
    if (hydrated) return;
    hydrated = true;
    cacheRaw = null;
    read();
    listeners.forEach((l) => l());
  }, []);

  const component = items.find((c) => c.id === id);
  // Subscribed to, not read during render: hydrating an empty store leaves the
  // snapshot unchanged, so nothing would re-render and `ready` would stay false
  // in a realm where this is the only reader — which is the preview frame.
  const ready = useSyncExternalStore(
    subscribe,
    () => hydrated,
    () => false,
  );

  const patch = (updater: (c: CustomComponent) => CustomComponent) => {
    write(read().map((c) => (c.id === id ? updater(c) : c)));
  };

  const rename = (nextName: string): ActionResult => {
    const validated = validateComponentName(nextName);
    if (!validated.ok) return { kind: "invalid", message: validated.message };
    if (!component || validated.value === component.name) return { kind: "unchanged" };
    patch((c) => ({ ...c, name: validated.value }));
    return { kind: "ok" };
  };

  /** Changing the base swaps what the preview renders, so the variants and
   *  size axis built for the old shape no longer apply: rebuilt from scratch. */
  const setBase = (nextBase: string): ActionResult => {
    if (!component || nextBase === component.base) return { kind: "unchanged" };
    patch((c) => ({ ...c, base: nextBase, variants: [seedVariant()], sizeAxis: null }));
    return { kind: "ok" };
  };

  const remove = () => removeById(id);

  const addFile = (name: string): ActionResult => {
    const validated = validateFieldName(name);
    if (!validated.ok) return { kind: "invalid", message: validated.message };
    if (component?.files.includes(validated.value)) return { kind: "unchanged" };
    patch((c) => ({ ...c, files: [...c.files, validated.value] }));
    return { kind: "ok" };
  };

  const removeFile = (name: string): ActionResult => {
    if (!component) return { kind: "unchanged" };
    if (component.files.length <= 1) {
      return { kind: "invalid", message: "A component needs at least one file." };
    }
    patch((c) => ({ ...c, files: c.files.filter((f) => f !== name) }));
    return { kind: "ok" };
  };

  const addVariant = (name: string, firstUtility: string): ActionResult => {
    const validatedName = validateVariantName(name);
    if (!validatedName.ok) return { kind: "invalid", message: validatedName.message };
    const utility = firstUtility.trim();
    if (!utility) return { kind: "invalid", message: "A variant needs at least one utility." };
    const variant: ClassGroup = {
      id: uid("v"),
      name: validatedName.value,
      classes: [utility],
      createdClasses: [utility],
    };
    patch((c) => ({ ...c, variants: [...c.variants, variant] }));
    return { kind: "ok" };
  };

  const removeVariant = (variantId: string) => {
    patch((c) => ({ ...c, variants: c.variants.filter((v) => v.id !== variantId) }));
  };

  const addVariantUtility = (variantId: string, raw: string): ActionResult => {
    const validated = validateClass(raw);
    if (!validated.ok) return { kind: "invalid", message: validated.message };
    patch((c) => ({
      ...c,
      variants: c.variants.map((v) =>
        v.id === variantId && !v.classes.includes(validated.value)
          ? { ...v, classes: [...v.classes, validated.value] }
          : v,
      ),
    }));
    return { kind: "ok" };
  };

  const removeVariantUtility = (variantId: string, cls: string): ActionResult => {
    const variant = component?.variants.find((v) => v.id === variantId);
    if (variant && variant.classes.length <= 1) {
      return { kind: "invalid", message: "A variant needs at least one utility." };
    }
    patch((c) => ({
      ...c,
      variants: c.variants.map((v) =>
        v.id === variantId ? { ...v, classes: v.classes.filter((entry) => entry !== cls) } : v,
      ),
    }));
    return { kind: "ok" };
  };

  const resetVariant = (variantId: string) => {
    patch((c) => ({
      ...c,
      variants: c.variants.map((v) => (v.id === variantId ? { ...v, classes: [...v.createdClasses] } : v)),
    }));
  };

  const resetAllVariants = () => {
    patch((c) => ({ ...c, variants: c.variants.map((v) => ({ ...v, classes: [...v.createdClasses] })) }));
  };

  const createSizeAxis = (axisName: string, firstSizeName: string, firstUtility: string): ActionResult => {
    const validatedAxis = validateGroupName(axisName);
    if (!validatedAxis.ok) return { kind: "invalid", message: validatedAxis.message };
    const validatedSize = validateVariantName(firstSizeName);
    if (!validatedSize.ok) return { kind: "invalid", message: validatedSize.message };
    const utility = firstUtility.trim();
    if (!utility) return { kind: "invalid", message: "A variant needs at least one utility." };
    const size: CustomSize = {
      id: uid("s"),
      name: validatedSize.value,
      classes: [utility],
      createdClasses: [utility],
      followsControls: false,
    };
    patch((c) => ({ ...c, sizeAxis: { name: validatedAxis.value, sizes: [size] } }));
    return { kind: "ok" };
  };

  const addSize = (name: string, firstUtility: string): ActionResult => {
    if (!component?.sizeAxis) return { kind: "unchanged" };
    const validatedName = validateVariantName(name);
    if (!validatedName.ok) return { kind: "invalid", message: validatedName.message };
    const utility = firstUtility.trim();
    if (!utility) return { kind: "invalid", message: "A variant needs at least one utility." };
    const size: CustomSize = {
      id: uid("s"),
      name: validatedName.value,
      classes: [utility],
      createdClasses: [utility],
      followsControls: false,
    };
    patch((c) => (c.sizeAxis ? { ...c, sizeAxis: { ...c.sizeAxis, sizes: [...c.sizeAxis.sizes, size] } } : c));
    return { kind: "ok" };
  };

  /** Dropping down to zero sizes dissolves the axis; one left is still a
   *  real axis, just a trivial one. "Back to one value per axis" marks that. */
  const removeSize = (sizeId: string) => {
    patch((c) => {
      if (!c.sizeAxis) return c;
      const sizes = c.sizeAxis.sizes.filter((s) => s.id !== sizeId);
      return { ...c, sizeAxis: sizes.length ? { ...c.sizeAxis, sizes } : null };
    });
  };

  const addSizeUtility = (sizeId: string, raw: string): ActionResult => {
    const validated = validateClass(raw);
    if (!validated.ok) return { kind: "invalid", message: validated.message };
    patch((c) => {
      if (!c.sizeAxis) return c;
      return {
        ...c,
        sizeAxis: {
          ...c.sizeAxis,
          sizes: c.sizeAxis.sizes.map((s) =>
            s.id === sizeId && !s.classes.includes(validated.value)
              ? { ...s, classes: [...s.classes, validated.value] }
              : s,
          ),
        },
      };
    });
    return { kind: "ok" };
  };

  const removeSizeUtility = (sizeId: string, cls: string): ActionResult => {
    const size = component?.sizeAxis?.sizes.find((s) => s.id === sizeId);
    if (size && size.classes.length <= 1) {
      return { kind: "invalid", message: "A variant needs at least one utility." };
    }
    patch((c) => {
      if (!c.sizeAxis) return c;
      return {
        ...c,
        sizeAxis: {
          ...c.sizeAxis,
          sizes: c.sizeAxis.sizes.map((s) =>
            s.id === sizeId ? { ...s, classes: s.classes.filter((entry) => entry !== cls) } : s,
          ),
        },
      };
    });
    return { kind: "ok" };
  };

  /** "Only a size of button, toggle or input can follow Controls." */
  const toggleFollowsControls = (sizeId: string) => {
    if (!component || !CONTROL_LIKE_BASES.includes(component.base)) return;
    patch((c) => {
      if (!c.sizeAxis) return c;
      return {
        ...c,
        sizeAxis: {
          ...c.sizeAxis,
          sizes: c.sizeAxis.sizes.map((s) =>
            s.id === sizeId ? { ...s, followsControls: !s.followsControls } : s,
          ),
        },
      };
    });
  };

  const addState = (name: string): ActionResult => {
    const validated = validateFieldName(name);
    if (!validated.ok) return { kind: "invalid", message: validated.message };
    if (component?.states.includes(validated.value)) return { kind: "unchanged" };
    patch((c) => ({ ...c, states: [...c.states, validated.value] }));
    return { kind: "ok" };
  };

  const removeState = (name: string) => {
    patch((c) => ({ ...c, states: c.states.filter((s) => s !== name) }));
  };

  const addLayer = (name: string): ActionResult => {
    const validated = validateFieldName(name);
    if (!validated.ok) return { kind: "invalid", message: validated.message };
    if (component?.layers.includes(validated.value)) return { kind: "unchanged" };
    patch((c) => ({ ...c, layers: [...c.layers, validated.value] }));
    return { kind: "ok" };
  };

  const removeLayer = (name: string) => {
    patch((c) => ({ ...c, layers: c.layers.filter((l) => l !== name) }));
  };

  const addRule = (className: string, firstUtility: string): ActionResult => {
    const validatedClassName = validateClass(className.replace(/^\./, ""));
    if (!validatedClassName.ok) return { kind: "invalid", message: validatedClassName.message };
    const utility = firstUtility.trim();
    if (!utility) return { kind: "invalid", message: "A class cannot be empty." };
    if (component?.rules.some((r) => r.className === validatedClassName.value)) {
      return { kind: "unchanged" };
    }
    const rule: CustomRule = {
      id: uid("r"),
      name: validatedClassName.value,
      className: validatedClassName.value,
      classes: [utility],
      createdClasses: [utility],
    };
    patch((c) => ({ ...c, rules: [...c.rules, rule] }));
    return { kind: "ok" };
  };

  const removeRule = (ruleId: string) => {
    patch((c) => ({ ...c, rules: c.rules.filter((r) => r.id !== ruleId) }));
  };

  const addRuleUtility = (ruleId: string, raw: string): ActionResult => {
    const validated = validateClass(raw);
    if (!validated.ok) return { kind: "invalid", message: validated.message };
    patch((c) => ({
      ...c,
      rules: c.rules.map((r) =>
        r.id === ruleId && !r.classes.includes(validated.value)
          ? { ...r, classes: [...r.classes, validated.value] }
          : r,
      ),
    }));
    return { kind: "ok" };
  };

  const removeRuleUtility = (ruleId: string, cls: string) => {
    patch((c) => ({
      ...c,
      rules: c.rules.map((r) => (r.id === ruleId ? { ...r, classes: r.classes.filter((e) => e !== cls) } : r)),
    }));
  };

  const resetRule = (ruleId: string) => {
    patch((c) => ({
      ...c,
      rules: c.rules.map((r) => (r.id === ruleId ? { ...r, classes: [...r.createdClasses] } : r)),
    }));
  };

  const resetAllRules = () => {
    patch((c) => ({ ...c, rules: c.rules.map((r) => ({ ...r, classes: [...r.createdClasses] })) }));
  };

  return {
    component,
    ready,
    rename,
    setBase,
    remove,
    addFile,
    removeFile,
    addVariant,
    removeVariant,
    addVariantUtility,
    removeVariantUtility,
    resetVariant,
    resetAllVariants,
    createSizeAxis,
    addSize,
    removeSize,
    addSizeUtility,
    removeSizeUtility,
    toggleFollowsControls,
    addState,
    removeState,
    addLayer,
    removeLayer,
    addRule,
    removeRule,
    addRuleUtility,
    removeRuleUtility,
    resetRule,
    resetAllRules,
  };
}
