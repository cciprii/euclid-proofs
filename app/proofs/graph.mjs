const kinds = new Map([
  ["P", "postulate"],
  ["D", "definition"],
  ["CN", "common notion"],
  ["I.", "proposition"],
]);

/**
 * Validate a Book I entry and copy the data so its author cannot change the graph.
 * @param {object} entry A stable ID, display name and ordered list of prerequisite IDs.
 * @returns {object} Immutable node with its kind derived from the ID prefix.
 * @throws {TypeError} The entry has a malformed field.
 * @throws {RangeError} A foundation has prerequisites or an edge is repeated.
 */
function readNode(entry) {
  const { id, name, requires } = entry ?? {};
  const match = typeof id === "string" && /^(P|D|CN|I\.)[1-9]\d*$/.exec(id);
  if (!match) throw new TypeError("Expected a Book I identifier such as P1, D15, CN1 or I.1.");
  if (typeof name !== "string" || !name.trim()) throw new TypeError(`Missing name for ${id}.`);
  if (!Array.isArray(requires)) throw new TypeError(`Expected prerequisites for ${id}.`);
  const kind = kinds.get(match[1]);
  if (kind !== "proposition" && requires.length) {
    throw new RangeError(`Foundation ${id} cannot have prerequisites.`);
  }
  if (new Set(requires).size !== requires.length) {
    throw new RangeError(`Repeated prerequisite for ${id}.`);
  }
  return Object.freeze({ id, name: name.trim(), kind, requires: Object.freeze([...requires]) });
}

/**
 * Order nodes from foundations to proofs by counting unsatisfied prerequisites.
 * @param {Map} nodes Unique nodes indexed by ID, in catalogue order.
 * @returns {Array} Frozen list with each prerequisite before every proof that uses it.
 * @throws {TypeError} A prerequisite ID is not a string.
 * @throws {RangeError} An edge points outside the catalogue or a cycle prevents ordering.
 */
function orderNodes(nodes) {
  const users = new Map();
  const remaining = new Map();
  const ordered = [];
  for (const node of nodes.values()) {
    users.set(node.id, []);
    remaining.set(node.id, node.requires.length);
    if (!node.requires.length) ordered.push(node);
  }
  for (const node of nodes.values()) {
    for (const id of node.requires) {
      if (typeof id !== "string") throw new TypeError(`Invalid prerequisite ID for ${node.id}.`);
      if (!nodes.has(id)) throw new RangeError(`Unknown prerequisite ${id} for ${node.id}.`);
      users.get(id).push(node);
    }
  }

  // Processing a node satisfies one requirement of each proof that cites it.
  for (const node of ordered) {
    for (const user of users.get(node.id)) {
      const count = remaining.get(user.id) - 1;
      remaining.set(user.id, count);
      if (count === 0) ordered.push(user);
    }
  }
  if (ordered.length !== nodes.size) throw new RangeError("Cycle in proof dependencies.");
  return Object.freeze(ordered);
}

/**
 * Build a directed graph whose edges point from proofs to their prerequisites.
 * @param {Array} entries Nonempty list of Book I records in any order.
 * @returns {object} Read-only nodes in prerequisite order, ID lookup and dependent lookup.
 * @throws {TypeError} The catalogue or one of its records is malformed.
 * @throws {RangeError} IDs or edges repeat, a reference is missing or a cycle exists.
 */
export function createGraph(entries) {
  if (!Array.isArray(entries) || !entries.length) throw new TypeError("Expected a nonempty catalogue.");
  const nodes = new Map();
  for (const entry of entries) {
    const node = readNode(entry);
    if (nodes.has(node.id)) throw new RangeError(`Duplicate ID ${node.id}.`);
    nodes.set(node.id, node);
  }
  const ordered = orderNodes(nodes);

  /** Return the immutable node with this ID, throwing RangeError for an unknown ID. */
  function get(id) {
    if (!nodes.has(id)) throw new RangeError("Unknown proof or foundation.");
    return nodes.get(id);
  }

  /**
   * Find every proof that directly or indirectly needs a given node, once each.
   * @param {string} id A known proof or foundation ID.
   * @returns {Array} Dependent IDs in prerequisite order, excluding the starting node.
   * @throws {RangeError} The starting node is unknown.
   */
  function dependents(id) {
    const reached = new Set([get(id).id]);
    for (const node of ordered) {
      for (const prerequisite of node.requires) {
        if (reached.has(prerequisite)) {
          reached.add(node.id);
          break;
        }
      }
    }
    reached.delete(id);
    return [...reached];
  }

  return Object.freeze({ ordered, get, dependents });
}
