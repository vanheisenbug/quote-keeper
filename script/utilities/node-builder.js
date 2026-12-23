import checker from "./checker.js";

const nodeBuilder = {
  buildBtn,
  buildSvgIcon,
};

// Accepts either a text node or DOM/fragment node for <btnContent>
function buildBtn(
  btnContent,
  { btnAction = "", className = "", btnType = "button", ariaLabel = "" } = {},
) {
  if (!checker.isNonEmptyString(btnContent) && !(btnContent instanceof Node)) {
    throw new TypeError(
      `Unable to build <button> node: Expects <${btnContent}> to be a non-empty string or a DOM node!`,
    );
  }

  const btn = document.createElement("button");

  btn.type = btnType;

  if (btnAction) btn.dataset.action = btnAction;
  if (className) btn.classList.add(className);
  if (ariaLabel) btn.setAttribute("aria-label", ariaLabel);

  // Handles appending both text node and DOM node
  btn.append(btnContent);

  return btn;
}

function buildSvgIcon(
  d,
  { viewBox = "0 0 24 24", fill = "currentColor" } = {},
) {
  if (!checker.isNonEmptyString(d)) {
    throw new TypeError(
      `Unable to build <svg> node: Expects <${d}> to not be empty!`,
    );
  }

  const svgNamespace = "http://www.w3.org/2000/svg";

  const svg = document.createElementNS(svgNamespace, "svg");

  svg.setAttribute("aria-hidden", true);
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("fill", fill);

  const path = document.createElementNS(svgNamespace, "path");

  path.setAttribute("d", d);

  svg.appendChild(path);

  return svg;
}

export default nodeBuilder;
