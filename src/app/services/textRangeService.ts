import type { SerializedRange } from "../types/engagement";

/**
 * Build a child-index path from a page container element to a given node.
 * Returns null if the node is not contained within the container.
 */
function buildPath(container: Element, node: Node): number[] | null {
  const path: number[] = [];
  let current: Node = node;

  while (current !== container) {
    const parent = current.parentNode;
    if (!parent) return null;

    const children = Array.from(parent.childNodes);
    const index = children.indexOf(current as ChildNode);
    if (index === -1) return null;

    path.unshift(index);
    current = parent;
  }

  return path;
}

/**
 * Resolve a node from a page container using a child-index path.
 */
function resolvePath(container: Element, path: number[]): Node | null {
  let current: Node = container;

  for (const index of path) {
    const child = current.childNodes[index];
    if (!child) return null;
    current = child;
  }

  return current;
}

/**
 * Serialize a browser Range relative to a page container element.
 */
export function serializeRange(range: Range, container: Element): SerializedRange | null {
  const startPath = buildPath(container, range.startContainer);
  const endPath = buildPath(container, range.endContainer);

  if (!startPath || !endPath) return null;

  return {
    startPath,
    startOffset: range.startOffset,
    endPath,
    endOffset: range.endOffset,
    text: range.toString(),
  };
}

/**
 * Deserialize a stored SerializedRange back to a live browser Range.
 * Returns null if the nodes can no longer be found (DOM changed).
 */
export function deserializeRange(
  serialized: SerializedRange,
  container: Element,
): Range | null {
  try {
    const startNode = resolvePath(container, serialized.startPath);
    const endNode = resolvePath(container, serialized.endPath);

    if (!startNode || !endNode) return null;

    const range = document.createRange();
    range.setStart(startNode, serialized.startOffset);
    range.setEnd(endNode, serialized.endOffset);

    return range;
  } catch {
    return null;
  }
}

/**
 * Get the bounding client rects for a Range, relative to a container element.
 * Returns plain objects (not DOMRect) so they serialize safely to JSON.
 */
export function getRangeRectsRelativeTo(
  range: Range,
  container: Element,
): { top: number; left: number; width: number; height: number }[] {
  const containerRect = container.getBoundingClientRect();
  return Array.from(range.getClientRects()).map((r) => ({
    top: r.top - containerRect.top,
    left: r.left - containerRect.left,
    width: r.width,
    height: r.height,
  }));
}
