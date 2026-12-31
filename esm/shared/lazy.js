// Dependencies that only some features use are loaded the first time one of
// those features is used, so importing LinkeDOM stays fast.
// The worker build swaps this module for lazy-static.js, which imports them up front.
const {createRequire} = globalThis.process?.getBuiltinModule?.('module') || {};
const load = createRequire ? createRequire(import.meta.url) : null;

const loaded = new Map;

/**
 * @param {'css-select'|'cssomnom/parse'|'htmlparser2'} name
 */
export const lazy = name => {
  let module = loaded.get(name);
  if (!module) {
    /* c8 ignore next 2 */
    if (!load)
      throw new Error(`LinkeDOM needs ${name} here: use the worker build in this runtime`);
    loaded.set(name, module = load(name));
  }
  return module;
};
