/**
 * Interactive line chart shared by the weekly profit chart and every website
 * traffic chart. Draws a real value axis, date labels, a zero line when values
 * go negative, and a hover / keyboard / touch readout for each point.
 *
 * renderInteractiveChart(container, {
 *     points: [{ label, axisLabel, value, details: [[name, text, tone?]] }],
 *     seriesLabel: 'Profit',
 *     formatValue: (n) => '£1,234.00',   // tooltip and summary
 *     formatAxis: (n) => '£1.2k',        // value axis
 *     height: 240,
 *     highlightIndex: 12,                // e.g. the current week
 *     emptyMessage: 'No data yet.',
 *     ariaLabel: 'Weekly profit',
 * });
 */

const charts = new WeakMap();
let resizeObserver = null;

function escapeText(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function niceTicks(min, max, count = 4) {
    let low = Math.min(min, 0);
    let high = Math.max(max, 0);
    if (low === high) high = low + 1;
    const rough = (high - low) / count;
    const magnitude = 10 ** Math.floor(Math.log10(rough));
    const normalised = rough / magnitude;
    const step = (normalised <= 1 ? 1 : normalised <= 2 ? 2 : normalised <= 2.5 ? 2.5 : normalised <= 5 ? 5 : 10) * magnitude;
    low = Math.floor(low / step) * step;
    high = Math.ceil(high / step) * step;
    const ticks = [];
    for (let value = low; value <= high + step / 2; value += step) {
        ticks.push(Math.round(value * 1e6) / 1e6);
    }
    return ticks;
}

function observe(container) {
    if (typeof ResizeObserver === 'undefined') return;
    if (!resizeObserver) {
        resizeObserver = new ResizeObserver((entries) => {
            entries.forEach((entry) => {
                const chart = charts.get(entry.target);
                if (!chart) return;
                const width = Math.round(entry.contentRect.width);
                if (width > 0 && width !== chart.width) draw(entry.target, chart);
            });
        });
    }
    resizeObserver.observe(container);
}

function draw(container, chart) {
    const { config } = chart;
    const points = config.points;
    const width = Math.max(Math.round(container.clientWidth || 0), 0) || 900;
    const height = config.height || 240;
    chart.width = width;

    const values = points.map((point) => Number(point.value) || 0);
    const ticks = niceTicks(Math.min(...values), Math.max(...values));
    const yMin = ticks[0];
    const yMax = ticks[ticks.length - 1];
    const tickLabels = ticks.map((tick) => config.formatAxis(tick));
    const longestLabel = Math.max(...tickLabels.map((label) => label.length));
    const pad = { top: 14, right: 14, bottom: 28, left: Math.max(36, longestLabel * 7 + 14) };
    const plotW = Math.max(width - pad.left - pad.right, 10);
    const plotH = height - pad.top - pad.bottom;
    const xFor = (index) => (points.length > 1 ? pad.left + (index * plotW) / (points.length - 1) : pad.left + plotW / 2);
    const yFor = (value) => pad.top + plotH - ((value - yMin) / (yMax - yMin)) * plotH;
    const zeroY = yFor(0);
    const coords = values.map((value, index) => [xFor(index), yFor(value)]);
    chart.coords = coords;
    chart.pad = pad;
    chart.plotW = plotW;

    const linePath = coords.map(([x, y], index) => `${index ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${coords[coords.length - 1][0].toFixed(1)},${zeroY.toFixed(1)} L${coords[0][0].toFixed(1)},${zeroY.toFixed(1)} Z`;
    const hasNegative = values.some((value) => value < 0);
    const id = chart.id;

    const grid = ticks.map((tick, index) => {
        const y = yFor(tick).toFixed(1);
        return `<line class="ichart-grid${tick === 0 ? ' ichart-grid-zero' : ''}" x1="${pad.left}" x2="${width - pad.right}" y1="${y}" y2="${y}"></line>`
            + `<text class="ichart-y-label" x="${pad.left - 8}" y="${y}" text-anchor="end" dominant-baseline="middle">${escapeText(tickLabels[index])}</text>`;
    }).join('');

    const labelSlots = Math.max(2, Math.min(points.length, Math.floor(plotW / 84)));
    const labelIndexes = new Set();
    for (let slot = 0; slot < labelSlots; slot += 1) {
        labelIndexes.add(Math.round((slot * (points.length - 1)) / Math.max(labelSlots - 1, 1)));
    }
    const xLabels = [...labelIndexes].map((index) => {
        const anchor = index === 0 ? 'start' : index === points.length - 1 ? 'end' : 'middle';
        return `<text class="ichart-x-label" x="${xFor(index).toFixed(1)}" y="${height - 8}" text-anchor="${anchor}">${escapeText(points[index].axisLabel ?? points[index].label)}</text>`;
    }).join('');

    const highlight = Number.isInteger(config.highlightIndex) && config.highlightIndex >= 0 && config.highlightIndex < points.length
        ? `<line class="ichart-today" x1="${xFor(config.highlightIndex).toFixed(1)}" x2="${xFor(config.highlightIndex).toFixed(1)}" y1="${pad.top}" y2="${pad.top + plotH}"></line>`
        : '';

    const dots = points.length <= 60
        ? coords.map(([x, y], index) => `<circle class="ichart-point${values[index] < 0 ? ' negative' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.5"></circle>`).join('')
        : '';

    container.innerHTML = `
        <div class="ichart" tabindex="0" role="img" aria-label="${escapeText(config.ariaLabel || config.seriesLabel || 'Chart')}. Hover or use the arrow keys to read each value.">
            <svg class="ichart-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">
                <defs>
                    <clipPath id="${id}-above"><rect x="0" y="0" width="${width}" height="${Math.max(zeroY, 0).toFixed(1)}"></rect></clipPath>
                    <clipPath id="${id}-below"><rect x="0" y="${zeroY.toFixed(1)}" width="${width}" height="${Math.max(height - zeroY, 0).toFixed(1)}"></rect></clipPath>
                </defs>
                ${grid}
                ${highlight}
                <path class="ichart-area" d="${areaPath}" clip-path="url(#${id}-above)"></path>
                <path class="ichart-line" d="${linePath}" clip-path="url(#${id}-above)"></path>
                ${hasNegative ? `<path class="ichart-area negative" d="${areaPath}" clip-path="url(#${id}-below)"></path><path class="ichart-line negative" d="${linePath}" clip-path="url(#${id}-below)"></path>` : ''}
                ${dots}
                ${xLabels}
                <g class="ichart-hover" visibility="hidden">
                    <line class="ichart-crosshair" x1="0" x2="0" y1="${pad.top}" y2="${pad.top + plotH}"></line>
                    <circle class="ichart-hover-dot" cx="0" cy="0" r="5"></circle>
                </g>
            </svg>
            <div class="ichart-tooltip" hidden></div>
        </div>
    `;

    const wrapper = container.querySelector('.ichart');
    chart.wrapper = wrapper;
    chart.hover = wrapper.querySelector('.ichart-hover');
    chart.tooltip = wrapper.querySelector('.ichart-tooltip');

    const indexFromEvent = (event) => {
        const rect = wrapper.getBoundingClientRect();
        const x = event.clientX - rect.left;
        if (points.length < 2) return 0;
        const ratio = (x - chart.pad.left) / chart.plotW;
        return Math.min(points.length - 1, Math.max(0, Math.round(ratio * (points.length - 1))));
    };
    wrapper.addEventListener('pointermove', (event) => show(chart, indexFromEvent(event)));
    wrapper.addEventListener('pointerdown', (event) => show(chart, indexFromEvent(event)));
    wrapper.addEventListener('pointerleave', (event) => {
        if (event.pointerType === 'mouse') hide(chart);
    });
    wrapper.addEventListener('blur', () => hide(chart));
    wrapper.addEventListener('focus', () => {
        if (chart.active === null) show(chart, Number.isInteger(config.highlightIndex) ? config.highlightIndex : points.length - 1);
    });
    wrapper.addEventListener('keydown', (event) => {
        const current = chart.active ?? points.length - 1;
        const moves = { ArrowLeft: -1, ArrowRight: 1, Home: -Infinity, End: Infinity };
        if (!(event.key in moves)) {
            if (event.key === 'Escape') hide(chart);
            return;
        }
        event.preventDefault();
        show(chart, Math.min(points.length - 1, Math.max(0, current + moves[event.key])));
    });

    if (chart.active !== null) show(chart, Math.min(chart.active, points.length - 1));
}

function show(chart, index) {
    const point = chart.config.points[index];
    const coord = chart.coords[index];
    if (!point || !coord) return;
    chart.active = index;
    const [x, y] = coord;
    chart.hover.setAttribute('visibility', 'visible');
    chart.hover.querySelector('.ichart-crosshair').setAttribute('x1', x.toFixed(1));
    chart.hover.querySelector('.ichart-crosshair').setAttribute('x2', x.toFixed(1));
    const dot = chart.hover.querySelector('.ichart-hover-dot');
    dot.setAttribute('cx', x.toFixed(1));
    dot.setAttribute('cy', y.toFixed(1));
    dot.classList.toggle('negative', Number(point.value) < 0);

    const value = Number(point.value) || 0;
    const details = (point.details || []).map(([name, text, tone]) => `<div class="ichart-tooltip-row"><span>${escapeText(name)}</span><strong class="${tone ? escapeText(tone) : ''}">${escapeText(text)}</strong></div>`).join('');
    chart.tooltip.innerHTML = `
        <div class="ichart-tooltip-title">${escapeText(point.label)}</div>
        <div class="ichart-tooltip-value${value < 0 ? ' negative' : ''}"><span>${escapeText(chart.config.seriesLabel || 'Value')}</span><strong>${escapeText(chart.config.formatValue(value))}</strong></div>
        ${details}
    `;
    chart.tooltip.hidden = false;
    const tooltipWidth = chart.tooltip.offsetWidth;
    const wrapperWidth = chart.wrapper.clientWidth;
    const flip = x + 14 + tooltipWidth > wrapperWidth;
    const left = flip ? Math.max(4, x - 14 - tooltipWidth) : x + 14;
    chart.tooltip.style.left = `${left}px`;
    chart.tooltip.style.top = `${Math.max(4, Math.min(y - 24, chart.wrapper.clientHeight - chart.tooltip.offsetHeight - 4))}px`;
}

function hide(chart) {
    chart.active = null;
    if (chart.hover) chart.hover.setAttribute('visibility', 'hidden');
    if (chart.tooltip) chart.tooltip.hidden = true;
}

let chartCount = 0;

export function renderInteractiveChart(container, options = {}) {
    if (!container) return;
    const config = {
        formatValue: (value) => String(value),
        formatAxis: (value) => String(value),
        ...options,
        points: Array.isArray(options.points) ? options.points : [],
    };
    if (config.points.length < 2) {
        charts.delete(container);
        container.innerHTML = `<div class="ichart-empty">${escapeText(config.emptyMessage || 'Not enough data to chart yet.')}</div>`;
        return;
    }
    const previous = charts.get(container);
    chartCount += 1;
    const chart = { config, id: previous?.id || `ichart-${chartCount}`, active: null, width: 0 };
    charts.set(container, chart);
    draw(container, chart);
    observe(container);
}

/** Short money label for an axis: £950, £1.2k, £15k, -£300. */
export function compactCurrency(value) {
    const number = Number(value) || 0;
    const sign = number < 0 ? '-' : '';
    const abs = Math.abs(number);
    if (abs >= 1000000) return `${sign}£${(abs / 1000000).toFixed(abs >= 10000000 ? 0 : 1).replace(/\.0$/, '')}m`;
    if (abs >= 1000) return `${sign}£${(abs / 1000).toFixed(abs >= 10000 ? 0 : 1).replace(/\.0$/, '')}k`;
    return `${sign}£${Math.round(abs)}`;
}

/** Short count label for an axis: 950, 1.2k, 15k. */
export function compactCount(value) {
    const number = Number(value) || 0;
    const abs = Math.abs(number);
    const sign = number < 0 ? '-' : '';
    if (abs >= 1000000) return `${sign}${(abs / 1000000).toFixed(abs >= 10000000 ? 0 : 1).replace(/\.0$/, '')}m`;
    if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(abs >= 10000 ? 0 : 1).replace(/\.0$/, '')}k`;
    return `${sign}${Math.round(abs * 10) / 10}`;
}
