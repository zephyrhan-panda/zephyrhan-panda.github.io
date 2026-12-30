const svgNS = 'http://www.w3.org/2000/svg';
const pathContainer = document.getElementById('curve-paths');
const descriptions = {
  first: 'The first basis solution starts at (2, 0).',
  second: 'The second basis solution starts at (1, 1).',
  sum: 'Adding the two basis solutions gives another solution of the same system.'
};
const basisSolutions = { first: [1, 0], second: [0, 1], sum: [1, 1] };

// A = [[0.3, -2.5], [0.5, -0.7]] = S B S⁻¹,
// S = [[2, 1], [0, 1]], B = [[-0.2, -1], [1, -0.2]].
function linearTrajectory(a, b) {
  return Array.from({ length: 601 }, (_, i) => {
    const t = 10 * i / 600;
    const decay = Math.exp(-t / 5);
    const u = decay * (a * Math.cos(t) - b * Math.sin(t));
    const v = decay * (a * Math.sin(t) + b * Math.cos(t));
    return [2 * u + v, v];
  });
}

function drawCurve(value) {
  pathContainer.replaceChildren();
  // Draw the highlighted solution last so intersections remain legible.
  const entries = Object.entries(basisSolutions).sort(([left], [right]) => Number(left === value) - Number(right === value));
  for (const [key, [a, b]] of entries) {
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', linearTrajectory(a, b).map(([x, y], i) => `${i ? 'L' : 'M'}${(360 + 70 * x).toFixed(2)},${(150 - 70 * y).toFixed(2)}`).join(' '));
    path.setAttribute('opacity', key === value ? '1' : '0.18');
    pathContainer.append(path);
  }
  document.getElementById('curve-caption').textContent = descriptions[value];
  document.getElementById('curve-accessible-title').textContent = descriptions[value];
  document.querySelectorAll('[data-curve]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.curve === value)));
}
document.querySelectorAll('[data-curve]').forEach(button => button.addEventListener('click', () => drawCurve(button.dataset.curve)));
drawCurve('sum');

const dialog = document.getElementById('artwork-dialog');
document.querySelectorAll('[data-open-artwork]').forEach(button => button.addEventListener('click', () => dialog.showModal()));
document.getElementById('close-artwork').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

function revealCurveDetails() {
  if (location.hash === '#the-lines') document.getElementById('the-lines').open = true;
}
window.addEventListener('hashchange', revealCurveDetails);
revealCurveDetails();
