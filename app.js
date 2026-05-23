import { worldMap } from "./data/world-map.js";

const state = {
  currentId: worldMap.id,
  selectedId: worldMap.id,
  expanded: new Set([worldMap.id]),
  pendingMessage: "",
};

const nodes = new Map();
const parentMap = new Map();

function indexNode(node) {
  nodes.set(node.id, node);
  node.children?.forEach((child) => {
    parentMap.set(child.id, node.id);
    indexNode(child);
  });
}

indexNode(worldMap);

const elements = {
  tree: document.querySelector("#tree"),
  homeButton: document.querySelector("#homeButton"),
  expandButton: document.querySelector("#expandButton"),
  breadcrumbs: document.querySelector("#breadcrumbs"),
  currentTitle: document.querySelector("#currentTitle"),
  mapStatus: document.querySelector("#mapStatus"),
  mapFrame: document.querySelector("#mapFrame"),
  mapImage: document.querySelector("#mapImage"),
  hotspots: document.querySelector("#hotspots"),
  nodeName: document.querySelector("#nodeName"),
  nodeDescription: document.querySelector("#nodeDescription"),
  childrenList: document.querySelector("#childrenList"),
};

function getPath(id) {
  const path = [];
  let cursor = id;
  while (cursor) {
    const node = nodes.get(cursor);
    if (node) path.unshift(node);
    cursor = parentMap.get(cursor);
  }
  return path;
}

function getNearestMappedNode(id) {
  let cursor = id;
  while (cursor) {
    const node = nodes.get(cursor);
    if (node?.image) return node;
    cursor = parentMap.get(cursor);
  }
  return worldMap;
}

function openNode(id) {
  const node = nodes.get(id);
  if (!node) return;

  getPath(id).forEach((item) => state.expanded.add(item.id));
  state.selectedId = id;

  if (node.image) {
    state.currentId = id;
    state.pendingMessage = "";
  } else {
    const mapped = getNearestMappedNode(id);
    state.currentId = mapped.id;
    state.pendingMessage = `${node.name} 属于正式主骨架，但当前没有专属地图，第一版暂不下钻。`;
  }

  render();
}

function toggleNode(id, event) {
  event.stopPropagation();
  if (state.expanded.has(id)) {
    state.expanded.delete(id);
  } else {
    state.expanded.add(id);
  }
  renderTree();
}

function renderTreeNode(node) {
  const item = document.createElement("div");
  item.className = "tree-item";

  const row = document.createElement("button");
  row.type = "button";
  row.className = "tree-row";
  if (node.id === state.selectedId) row.classList.add("active");
  if (!node.image && node.id !== worldMap.id) row.classList.add("pending");
  row.style.paddingLeft = `${Math.min(node.depth, 5) * 4 + 6}px`;
  row.addEventListener("click", () => openNode(node.id));

  const toggle = document.createElement("span");
  toggle.className = "tree-toggle";
  if (node.children?.length) {
    toggle.textContent = state.expanded.has(node.id) ? "▾" : "▸";
    toggle.addEventListener("click", (event) => toggleNode(node.id, event));
  }

  const name = document.createElement("span");
  name.className = "tree-name";
  name.textContent = node.name;

  const badge = document.createElement("span");
  badge.className = "tree-badge";
  badge.textContent = node.image ? "地图" : node.type;

  row.append(toggle, name, badge);
  item.append(row);

  if (node.children?.length && state.expanded.has(node.id)) {
    const children = document.createElement("div");
    children.className = "tree-children";
    node.children.forEach((child) => children.append(renderTreeNode(child)));
    item.append(children);
  }

  return item;
}

function renderTree() {
  elements.tree.replaceChildren(renderTreeNode(worldMap));
}

function renderBreadcrumbs() {
  const selectedPath = getPath(state.selectedId);
  elements.breadcrumbs.replaceChildren();
  selectedPath.forEach((node, index) => {
    if (index > 0) {
      const divider = document.createElement("span");
      divider.textContent = " / ";
      elements.breadcrumbs.append(divider);
    }
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = node.name;
    button.addEventListener("click", () => openNode(node.id));
    elements.breadcrumbs.append(button);
  });
}

function getDisplayNode() {
  return nodes.get(state.selectedId) || nodes.get(state.currentId) || worldMap;
}

function renderMap() {
  const current = nodes.get(state.currentId) || worldMap;
  elements.mapImage.src = current.image;
  elements.mapImage.alt = `${current.name}地图`;
  elements.currentTitle.textContent = current.name;

  const statusText = state.pendingMessage || `当前显示：${current.name}。可点击地图中的正式节点继续查看。`;
  elements.mapStatus.textContent = statusText;

  elements.hotspots.replaceChildren();
  (current.hotspots || []).forEach((spot) => {
    const target = nodes.get(spot.target);
    if (!target) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "hotspot";
    if (!target.image) button.classList.add("unavailable");
    button.style.left = `${spot.x}%`;
    button.style.top = `${spot.y}%`;
    button.textContent = target.name;
    button.title = target.image ? `进入${target.name}` : `${target.name}：地图待补图`;
    button.addEventListener("click", () => openNode(target.id));
    elements.hotspots.append(button);
  });

  const childCoords = (current.children || []).filter((child) => child.coords && !current.hotspots?.some((spot) => spot.target === child.id));
  childCoords.forEach((child) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hotspot unavailable";
    button.style.left = `${child.coords.x}%`;
    button.style.top = `${child.coords.y}%`;
    button.textContent = child.name;
    button.title = `${child.name}：地图待补图`;
    button.addEventListener("click", () => openNode(child.id));
    elements.hotspots.append(button);
  });

  updateHotspotLayer();
}

function updateHotspotLayer() {
  const frame = elements.mapFrame.getBoundingClientRect();
  const image = elements.mapImage;
  const naturalWidth = image.naturalWidth || frame.width;
  const naturalHeight = image.naturalHeight || frame.height;
  const frameRatio = frame.width / frame.height;
  const imageRatio = naturalWidth / naturalHeight;

  let width = frame.width;
  let height = frame.height;
  let left = 0;
  let top = 0;

  if (frameRatio > imageRatio) {
    height = frame.height;
    width = height * imageRatio;
    left = (frame.width - width) / 2;
  } else {
    width = frame.width;
    height = width / imageRatio;
    top = (frame.height - height) / 2;
  }

  Object.assign(elements.hotspots.style, {
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
  });
}

function renderInfo() {
  const selected = getDisplayNode();
  elements.nodeName.textContent = selected.name;
  elements.nodeDescription.textContent = selected.description || `${selected.type}。该节点来自 Word 主骨架；若没有专属图片，第一版只在目录中展示。`;

  elements.childrenList.replaceChildren();
  if (!selected.children?.length) {
    const empty = document.createElement("p");
    empty.textContent = "暂无下级节点。";
    elements.childrenList.append(empty);
    return;
  }

  selected.children.forEach((child) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "child-chip";
    if (!child.image) chip.classList.add("unavailable");
    chip.textContent = child.name;
    chip.title = child.image ? `进入${child.name}` : "地图待补图";
    chip.addEventListener("click", () => openNode(child.id));
    elements.childrenList.append(chip);
  });
}

function render() {
  renderTree();
  renderBreadcrumbs();
  renderMap();
  renderInfo();
}

elements.homeButton.addEventListener("click", () => openNode(worldMap.id));
elements.expandButton.addEventListener("click", () => {
  nodes.forEach((node) => {
    if (node.depth <= 2) state.expanded.add(node.id);
  });
  renderTree();
});
elements.mapImage.addEventListener("load", updateHotspotLayer);
window.addEventListener("resize", updateHotspotLayer);

render();
