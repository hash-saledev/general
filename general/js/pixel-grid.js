/* ==========================================================================
   Pixel Grid — generates a stepped, fully transparent SVG grid
   --------------------------------------------------------------------------
   <div class="pixel-grid" data-pixel-grid aria-hidden="true"></div>

   The grid is redrawn on resize, so it always matches the size of its
   container. Cells are square, the top edge is stepped (a mountain / wave
   silhouette), and every cell is empty — only 1px outlines are drawn.
   ========================================================================== */
(function () {
    'use strict';

    var SVG_NS = 'http://www.w3.org/2000/svg';
    var SELECTOR = '[data-pixel-grid]';
    var MIN_CELL = 36;
    var MAX_CELL = 72;
    var PREFERRED_COLUMNS = 20;

    /* Stepped silhouette of the top edge, in fractions of the grid height. */
    function columnTops(columns, rows) {
        var tops = [];
        for (var i = 0; i < columns; i++) {
            var t = columns > 1 ? i / (columns - 1) : 0;
            var wave =
                Math.sin(t * Math.PI * 2.1 + 0.9) * 0.55 +
                Math.sin(t * Math.PI * 4.7 - 0.4) * 0.28 +
                Math.sin(t * Math.PI * 8.3 + 2.2) * 0.17;
            var frac = 0.47 + wave * 0.28;
            frac = Math.max(0.16, Math.min(0.84, frac));
            tops.push(Math.round(frac * rows));
        }
        return tops;
    }

    function build(host) {
        var width = Math.round(host.clientWidth);
        var height = Math.round(host.clientHeight);
        if (width < 40 || height < 40) {
            return;
        }

        var cell = Math.round(width / PREFERRED_COLUMNS);
        cell = Math.max(MIN_CELL, Math.min(MAX_CELL, cell));

        var columns = Math.ceil(width / cell);
        var rows = Math.max(3, Math.floor(height / cell));

        // integer cell size + centring keeps the 1px strokes crisp
        var offsetX = Math.round((width - columns * cell) / 2);
        var offsetY = height - rows * cell;

        var tops = columnTops(columns, rows);

        var svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('width', width);
        svg.setAttribute('height', height);
        svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');

        // ---- outlines: one path, every line drawn exactly once ----
        var d = '';
        var c, r, x, start;

        for (c = 0; c < columns; c++) {
            x = offsetX + c * cell;
            d += 'M' + x + ' ' + (offsetY + tops[c] * cell) + 'V' + (offsetY + rows * cell);
        }

        // right edge follows the last column's silhouette
        d += 'M' + (offsetX + columns * cell) + ' ' + (offsetY + tops[columns - 1] * cell) +
             'V' + (offsetY + rows * cell);

        // horizontal lines, merged into runs per row
        for (r = 0; r < rows; r++) {
            start = -1;
            for (c = 0; c <= columns; c++) {
                var filled = c < columns && tops[c] <= r;
                if (filled && start === -1) {
                    start = c;
                } else if (!filled && start !== -1) {
                    d += 'M' + (offsetX + start * cell) + ' ' + (offsetY + r * cell) +
                         'h' + (c - start) * cell;
                    start = -1;
                }
            }
        }

        d += 'M' + offsetX + ' ' + (offsetY + rows * cell) + 'h' + (columns * cell);

        var lines = document.createElementNS(SVG_NS, 'path');
        lines.setAttribute('d', d);
        lines.setAttribute('class', 'pixel-grid__lines');
        svg.appendChild(lines);

        // ---- empty cells used for the hover highlight ----
        var cells = [];
        var group = document.createElementNS(SVG_NS, 'g');
        for (c = 0; c < columns; c++) {
            for (r = tops[c]; r < rows; r++) {
                var rect = document.createElementNS(SVG_NS, 'rect');
                rect.setAttribute('x', offsetX + c * cell);
                rect.setAttribute('y', offsetY + r * cell);
                rect.setAttribute('width', cell);
                rect.setAttribute('height', cell);
                rect.setAttribute('class', 'pixel-grid__cell');
                group.appendChild(rect);
                cells[c * rows + r] = rect;
            }
        }
        svg.appendChild(group);

        host.innerHTML = '';
        host.appendChild(svg);

        host._pixelGrid = {
            cell: cell,
            columns: columns,
            rows: rows,
            tops: tops,
            offsetX: offsetX,
            offsetY: offsetY,
            cells: cells,
            hot: null
        };
    }

    function clearHot(host) {
        var state = host._pixelGrid;
        if (state && state.hot) {
            state.hot.classList.remove('is-hot');
            state.hot = null;
        }
    }

    function highlight(host, clientX, clientY) {
        var state = host._pixelGrid;
        if (!state) {
            return;
        }

        var box = host.getBoundingClientRect();
        var col = Math.floor((clientX - box.left - state.offsetX) / state.cell);
        var row = Math.floor((clientY - box.top - state.offsetY) / state.cell);

        if (col < 0 || col >= state.columns || row < 0 || row >= state.rows || row < state.tops[col]) {
            clearHot(host);
            return;
        }

        var next = state.cells[col * state.rows + row] || null;
        if (next === state.hot) {
            return;
        }
        if (state.hot) {
            state.hot.classList.remove('is-hot');
        }
        state.hot = next;
        if (next) {
            next.classList.add('is-hot');
        }
    }

    function init(host) {
        build(host);

        // hover is tracked here because the layer itself ignores pointer events
        host.parentElement.addEventListener('pointermove', function (event) {
            highlight(host, event.clientX, event.clientY);
        });

        host.parentElement.addEventListener('pointerleave', function () {
            clearHot(host);
        });

        var timer = 0;
        function redraw() {
            clearTimeout(timer);
            timer = setTimeout(function () {
                clearHot(host);
                build(host);
            }, 150);
        }

        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(redraw).observe(host);
        } else {
            window.addEventListener('resize', redraw);
        }
    }

    function boot() {
        var hosts = document.querySelectorAll(SELECTOR);
        for (var i = 0; i < hosts.length; i++) {
            init(hosts[i]);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
