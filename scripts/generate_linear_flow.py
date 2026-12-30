#!/usr/bin/env python3
"""Regenerate the hero and favicon from one exact planar linear flow.

Mathematical coordinates satisfy x' = A x, where
    A = [[3/10, -5/2], [1/2, -7/10]].
With S = [[2, 1], [0, 1]] and B = [[-1/5, -1], [1, -1/5]],
A = S B S^-1. Thus x(t) = S r exp(-t/5) (cos(t+theta), sin(t+theta)).
The eigenvalues are -1/5 +/- i. Only translation, uniform scaling and
the SVG vertical-axis convention are used to position mathematical points.
Masks change visibility, never the underlying trajectory geometry.
Uses only the Python standard library; run from any working directory.
"""

from math import cos, sin, pi, exp
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'assets'


def trajectory(theta, radius, end_time, samples, centre, scale):
    """Return sampled exact solution points in SVG coordinates."""
    points = []
    for i in range(samples):
        t = end_time * i / (samples - 1)
        damping = radius * exp(-t / 5)
        u = damping * cos(t + theta)
        v = damping * sin(t + theta)
        x, y = 2 * u + v, v
        points.append((centre[0] + scale * x, centre[1] - scale * y))
    return points


def path_data(points):
    return ' '.join(f'{"M" if i == 0 else "L"}{x:.2f},{y:.2f}'
                    for i, (x, y) in enumerate(points))


def hero_paths():
    for i in range(18):
        theta = 2 * pi * i / 18
        radius = 2.4 + .22 * sin(3 * theta)
        points = trajectory(theta, radius, 9, 421, (450, 450), 300)
        yield points, i in (2, 11)


def render_hero():
    # Navigation remains white at x <= 220. The right-side fade leaves
    # ample room for the identity; outer trajectories reach top/bottom.
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="1440" height="900">',
        '<defs>',
        '<linearGradient id="flow-space" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">',
        '<stop offset="0" stop-color="black"/>',
        '<stop offset="0.152778" stop-color="black"/>',
        '<stop offset="0.208333" stop-color="white"/>',
        '<stop offset="0.451389" stop-color="white"/>',
        '<stop offset="0.680556" stop-color="black"/>',
        '<stop offset="1" stop-color="black"/>',
        '</linearGradient>',
        '<mask id="flow-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="900">',
        '<rect width="1440" height="900" fill="url(#flow-space)"/>',
        '</mask>',
        '</defs>',
        '<rect width="1440" height="900" fill="white"/>',
        '<g mask="url(#flow-mask)" fill="none" stroke-linecap="round" stroke-linejoin="round">',
    ]
    for points, emphasized in hero_paths():
        color = '#999999' if emphasized else '#bcbcbc'
        width = '.9' if emphasized else '.75'
        parts.append(f'<path d="{path_data(points)}" stroke="{color}" stroke-width="{width}"/>')
    parts.extend(['</g>', '</svg>'])
    return '\n'.join(parts) + '\n'


def render_mark():
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">',
        '<rect width="64" height="64" fill="white"/>',
        '<g fill="none" stroke="#171717" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">',
    ]
    for i in range(3):
        points = trajectory(2 * pi * i / 3, 2.2, 7.5, 201, (32, 32), 5.7)
        parts.append(f'<path d="{path_data(points)}"/>')
    parts.extend(['</g>', '</svg>'])
    return '\n'.join(parts) + '\n'


if __name__ == '__main__':
    ASSETS.mkdir(parents=True, exist_ok=True)
    for name, content in [('linear-flow.svg', render_hero()), ('mark.svg', render_mark())]:
        target = ASSETS / name
        target.write_text(content, encoding='utf-8')
        print(f'{target}: {target.stat().st_size:,} bytes')
