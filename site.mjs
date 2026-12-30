const svgNS = 'http://www.w3.org/2000/svg';
const pathContainer = document.getElementById('curve-paths');
const descriptions = {
  '0.75': 'Two distinct loops, one around each centre.',
  '1': 'The loops meet at the centre: the lemniscate.',
  '1.25': 'One continuous loop surrounds both centres.'
};

function cassiniPaths(b) {
  const segments = [];
  if (b < 1) {
    for (const sign of [1, -1]) {
      const points = [];
      for (let i = 0; i <= 500; i++) {
        const t = 2 * Math.PI * i / 500;
        const real = 1 + b * b * Math.cos(t);
        const imaginary = b * b * Math.sin(t);
        const modulus = Math.hypot(real, imaginary);
        points.push([sign * Math.sqrt((modulus + real) / 2), sign * Math.sign(imaginary) * Math.sqrt(Math.max(0, (modulus - real) / 2))]);
      }
      segments.push(points);
    }
  } else if (b === 1) {
    const points = [];
    for (let i = 0; i <= 600; i++) {
      const t = 2 * Math.PI * i / 600;
      const denominator = 1 + Math.sin(t) ** 2;
      points.push([Math.SQRT2 * Math.cos(t) / denominator, Math.SQRT2 * Math.sin(t) * Math.cos(t) / denominator]);
    }
    segments.push(points);
  } else {
    const points = [];
    for (let i = 0; i <= 600; i++) {
      const theta = 2 * Math.PI * i / 600;
      const radius = Math.sqrt(Math.cos(2 * theta) + Math.sqrt(b ** 4 - Math.sin(2 * theta) ** 2));
      points.push([radius * Math.cos(theta), radius * Math.sin(theta)]);
    }
    segments.push(points);
  }
  return segments;
}

function drawCurve(value) {
  pathContainer.replaceChildren();
  for (const points of cassiniPaths(Number(value))) {
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', points.map(([x, y], i) => `${i ? 'L' : 'M'}${(360 + 120 * x).toFixed(2)},${(150 - 120 * y).toFixed(2)}`).join(' ') + ' Z');
    pathContainer.append(path);
  }
  document.getElementById('curve-caption').textContent = descriptions[value];
  document.getElementById('curve-accessible-title').textContent = descriptions[value];
  document.querySelectorAll('[data-curve]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.curve === value)));
}
document.querySelectorAll('[data-curve]').forEach(button => button.addEventListener('click', () => drawCurve(button.dataset.curve)));
drawCurve('1');

const dialog = document.getElementById('artwork-dialog');
document.querySelectorAll('[data-open-artwork]').forEach(button => button.addEventListener('click', () => dialog.showModal()));
document.getElementById('close-artwork').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

function revealCurveDetails() {
  if (location.hash === '#the-lines') document.getElementById('the-lines').open = true;
}
window.addEventListener('hashchange', revealCurveDetails);
revealCurveDetails();
