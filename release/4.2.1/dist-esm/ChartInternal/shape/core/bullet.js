/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import { scaleLinear } from "d3-scale";
import { getElementPos } from "../../../module/util/dom.js";
import { isArray, isFunction, isNumber, isObject } from "../../../module/util/type-checks.js";
import { getTextPos } from "../../internals/text.util.js";
// src/ChartInternal/shape/core/bullet.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
const $BULLET = {
	bullet: "bb-bullet",
	chartBullet: "bb-chart-bullet",
	chartBullets: "bb-chart-bullets",
	bulletRange: "bb-bullet-range",
	bulletMeasure: "bb-bullet-measure",
	bulletTarget: "bb-bullet-target",
	bulletAxis: "bb-bullet-axis",
	bulletTitle: "bb-bullet-title"
};
const AXIS_EDGE = 16;
const MAX_DOT_RADIUS = 10;
const isValid = (v) => Number.isFinite(v);
const own = (obj, key) => obj && Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : void 0;
/**
* Get the min and max of the values, and 0.
* (not Math.min(...values): too many values are too many arguments)
* @param {Array} values Values
* @returns {Array} Min and max
* @private
*/
function _getExtent(values) {
	let min = 0;
	let max = 0;
	values.forEach((v) => {
		min = Math.min(min, v);
		max = Math.max(max, v);
	});
	return [min, max];
}
/**
* Get the title text of the given bullet row
* @param {string} id Data id
* @param {number} value Measure value
* @returns {string} Title text
* @private
*/
function _getTitleText(id, value) {
	const { config, api } = this;
	const text = config.bullet_title_text;
	let resolved;
	if (isFunction(text)) resolved = text.call(api, id, value);
	else if (isObject(text)) resolved = own(text, id);
	return String(resolved ?? own(config.data_names, id) ?? id);
}
/**
* Get the space the titles of the rows take: the width of the widest one (horizontal),
* or the height of the line under the columns (rotated)
* @param {Array} rows Bullet rows
* @returns {number} Size in px
* @private
*/
function _getTitleSize(rows) {
	const $$ = this;
	const { config, cache, state: { isCanvasMode }, $el } = $$;
	if (config.bullet_rotated) return 18;
	const titles = rows.map((d) => d.title);
	const key = `bullet-title-${isCanvasMode}-${titles.join("\0")}`;
	let width = cache.get(key) || 0;
	if (!width && isCanvasMode && $$.canvasRenderer) {
		const { ctx } = $$.canvasRenderer;
		ctx.save();
		ctx.font = $$.canvasTheme.style.bullet.titleFont;
		width = titles.reduce((w, v) => Math.max(w, ctx.measureText(v).width), 0);
		ctx.restore();
	} else if (!width && !isCanvasMode && $el.bullet) {
		const text = $el.bullet.append("text").attr("class", $BULLET.bulletTitle).style("visibility", "hidden");
		titles.forEach((v) => {
			width = Math.max(width, text.text(v).node().getComputedTextLength?.() || 0);
		});
		text.remove();
	}
	if (width) {
		$$.bulletTitleKey && $$.bulletTitleKey !== key && cache.remove($$.bulletTitleKey);
		$$.bulletTitleKey = key;
		cache.add(key, width);
	} else width = titles.reduce((n, v) => Math.max(n, v.length), 0) * 6.5;
	return Math.ceil(width) + 8;
}
/**
* Get the plot area of the bullets
* @param {Array} rows Bullet rows, when the caller has them already
* @returns {object} size object
* @private
*/
function _getArea(rows) {
	const $$ = this;
	const { config, state: { current: { width, height }, isCanvasMode, isLegendRight } } = $$;
	const padding = $$.getCurrentPadding();
	const legendHeight = config.legend_show && config.legend_position === "bottom" ? (isCanvasMode ? 0 : $$.getLegendHeight()) + 10 : 0;
	const surfaceHeight = isCanvasMode ? $$.getCanvasSurfaceHeight() : height;
	const edge = config.bullet_axis_show && !config.bullet_rotated ? AXIS_EDGE : 0;
	const legendRight = config.legend_show && isLegendRight ? $$.getLegendWidth() + (config.padding?.mode === "fit" ? 0 : 20) : 0;
	const hasLabel = config.bullet_label_show && $$.hasDataLabel();
	const isDot = config.bullet_type === "dot";
	const list = hasLabel || isDot || config.bullet_title_show ? rows ?? $$.getBulletData() : [];
	const labelRoom = (hasLabel || isDot) && list.some((d) => d.domainMax <= 0 || d.value >= d.domainMax) ? (hasLabel ? config.bullet_rotated ? 18 : 14 : 0) + (isDot ? config.bullet_marker_size || MAX_DOT_RADIUS : 0) : 0;
	const titleSize = config.bullet_title_show ? _getTitleSize.call($$, list) : 0;
	const titleWidth = config.bullet_rotated ? 0 : titleSize;
	const titleHeight = config.bullet_rotated ? titleSize : 0;
	const top = padding.top + (isCanvasMode ? $$.getCanvasTitleDescent?.() || 0 : 0) + (config.bullet_rotated ? labelRoom : 0);
	return {
		width: Math.max(0, width - padding.left - padding.right - edge * 2 - (config.bullet_rotated ? 0 : labelRoom) - titleWidth - legendRight),
		height: Math.max(0, surfaceHeight - legendHeight - top - padding.bottom - titleHeight),
		left: padding.left + edge + titleWidth,
		top
	};
}
/**
* Get the space (in px) reserved for the axis of each bullet
* @returns {number} axis size
* @private
*/
function _getAxisSize() {
	const { config } = this;
	return config.bullet_axis_show ? config.bullet_rotated ? 34 : 20 : 0;
}
/**
* Resolve the qualitative range thresholds for the given bullet row
* @param {string} id Data id
* @param {number} value Measure value
* @returns {Array} Ascending range thresholds
* @private
*/
function _getRanges(id, value) {
	const ranges = this.config.bullet_ranges;
	let resolved = [];
	if (isFunction(ranges)) resolved = ranges.call(this.api, id, value) || [];
	else if (isArray(ranges)) resolved = ranges;
	else if (isObject(ranges) && isArray(ranges[id])) resolved = ranges[id];
	return resolved.filter(isValid).sort((a, b) => a - b);
}
/**
* Resolve the comparative target values for the given bullet row
* @param {string} id Data id
* @param {number} value Measure value
* @returns {Array} Target values: empty when there is none
* @private
*/
function _getTargets(id, value) {
	const target = this.config.bullet_target;
	let resolved;
	if (isFunction(target)) resolved = target.call(this.api, id, value);
	else if (isArray(target) || isValid(target)) resolved = target;
	else if (isObject(target)) resolved = own(target, id);
	return (isArray(resolved) ? resolved : [resolved]).filter(isValid);
}
/**
* Get the fill color given by bullet.range.colors for the qualitative range band
* @param {number} index Band index (0 = smallest range)
* @param {number} length Total number of bands
* @returns {string|null} Color string, or null to use the default grayscale of the theme
* @private
*/
function _getRangeColor(index, length) {
	const colors = this.config.bullet_range_colors;
	if (isFunction(colors)) return colors.call(this.api, index, length);
	else if (isArray(colors) && colors[index]) return colors[index];
	return null;
}
/**
* Get the axis (scale, ticks, format) for the given domain, shared between rows of same domain.
* @param {IBulletLayout} layout Bullet layout
* @param {number} domainMin Domain min value
* @param {number} domainMax Domain max value
* @returns {object} Axis
* @private
*/
function _getAxis(layout, domainMin, domainMax) {
	const { config, api } = this;
	const { axes, axisLen, isRotated } = layout;
	const key = `${domainMin}|${domainMax}`;
	let axis = axes.get(key);
	if (!axis) {
		const scale = scaleLinear().domain([domainMin, domainMax]).range(isRotated ? [axisLen, 0] : [0, axisLen]);
		const { bullet_axis_tick_count: tickCount, bullet_axis_tick_values: tickValues, bullet_axis_tick_format: tickFormat } = config;
		const count = isValid(tickCount) && tickCount > 0 ? Math.min(tickCount, Math.max(2, axisLen)) : Math.max(2, Math.floor(axisLen / (isRotated ? 40 : 60)));
		const [min, max] = [domainMin, domainMax];
		const ticks = isArray(tickValues) ? tickValues.filter((v) => isValid(v) && v >= min && v <= max) : scale.ticks(count);
		const format = isFunction(tickFormat) ? (value) => String(tickFormat.call(api, value)) : scale.tickFormat(count);
		axis = {
			scale,
			count,
			ticks,
			format,
			key: `${scale.domain()}|${scale.range()}|${ticks}|${ticks.map(format)}`
		};
		axes.set(key, axis);
	}
	return axis;
}
/**
* Get the layout shared by all bullet rows. Computed once per draw.
* @returns {object} Bullet layout
* @private
*/
function _getLayout() {
	const $$ = this;
	const { config } = $$;
	const rows = $$.getBulletData();
	const area = _getArea.call($$, rows);
	const isRotated = config.bullet_rotated;
	const axisSize = _getAxisSize.call($$);
	const band = (isRotated ? area.width : area.height) / (rows.length || 1);
	return {
		rows,
		area,
		isRotated,
		axisSize,
		band,
		bandInner: Math.max(0, band - config.bullet_padding - axisSize),
		axisLen: isRotated ? area.height : area.width,
		axes: /* @__PURE__ */ new Map()
	};
}
/**
* Get the geometry of a single bullet row, relative to the row origin.
* Shared by the SVG and the canvas renderer.
* @param {object} d Bullet row data
* @param {object} layout Bullet layout
* @returns {object} Row geometry
* @private
*/
function _getRowGeometry(d, layout) {
	const $$ = this;
	const { config } = $$;
	const { area, isRotated, axisSize, band, bandInner, axisLen } = layout;
	const { height, left, top } = area;
	const { domainMin, domainMax } = d;
	const measureThickness = bandInner * config.bullet_width_ratio;
	const targetLen = bandInner * config.bullet_width_target_ratio;
	const scale = (v) => (v - domainMin) / (domainMax - domainMin) * axisLen;
	const pos = (v) => Math.min(Math.max(scale(v), 0), axisLen);
	const zero = pos(0);
	const ranges = d.ranges.map((value, index) => ({
		value,
		index
	})).sort((a, b) => b.value - a.value).map(({ value, index }) => {
		const len = pos(value);
		return {
			...isRotated ? {
				x: 0,
				y: height - len,
				width: bandInner,
				height: len
			} : {
				x: 0,
				y: 0,
				width: len,
				height: bandInner
			},
			fill: _getRangeColor.call($$, index, d.ranges.length),
			t: index / Math.max(d.ranges.length - 1, 1)
		};
	});
	const isDot = config.bullet_type === "dot";
	const markerSize = config.bullet_marker_size || Math.min(measureThickness / 2, MAX_DOT_RADIUS);
	const len = pos(d.value);
	const isNegative = d.value < 0;
	let measure;
	if (isDot) measure = {
		cx: isRotated ? bandInner / 2 : len,
		cy: isRotated ? height - len : bandInner / 2,
		r: markerSize
	};
	else {
		const size = Math.abs(len - zero);
		measure = isRotated ? {
			x: (bandInner - measureThickness) / 2,
			y: height - Math.max(zero, len),
			width: measureThickness,
			height: size
		} : {
			x: Math.min(zero, len),
			y: (bandInner - measureThickness) / 2,
			width: size,
			height: measureThickness
		};
	}
	const targets = d.targets.filter((value) => value >= domainMin && value <= domainMax).map((value) => {
		const at = scale(value);
		return isRotated ? {
			x1: (bandInner - targetLen) / 2,
			x2: (bandInner + targetLen) / 2,
			y1: height - at,
			y2: height - at
		} : {
			x1: at,
			x2: at,
			y1: (bandInner - targetLen) / 2,
			y2: (bandInner + targetLen) / 2
		};
	});
	const gap = isDot ? markerSize : 0;
	const labelPos = isNegative ? zero : len;
	const label = {
		...isRotated ? {
			x: bandInner / 2,
			y: height - labelPos - gap - 6
		} : {
			x: labelPos + gap + 5,
			y: bandInner / 2
		},
		center: isDot ? {
			x: measure.cx,
			y: measure.cy
		} : {
			x: measure.x + measure.width / 2,
			y: measure.y + measure.height / 2
		}
	};
	const title = config.bullet_title_show ? isRotated ? {
		text: d.title,
		x: bandInner / 2,
		y: height + 13,
		anchor: "middle"
	} : {
		text: d.title,
		x: -(axisSize ? AXIS_EDGE : 0) - 6,
		y: bandInner / 2,
		anchor: "end"
	} : null;
	return {
		area: {
			left,
			top
		},
		offset: isRotated ? {
			x: d.index * band + axisSize,
			y: 0
		} : {
			x: 0,
			y: d.index * band
		},
		ranges,
		isDot,
		measure,
		color: $$.color(d),
		targets,
		title,
		axis: axisSize ? {
			..._getAxis.call($$, layout, domainMin, domainMax),
			rotated: isRotated,
			x: 0,
			y: isRotated ? 0 : bandInner
		} : null,
		label
	};
}
/**
* How the data labels of a bullet differ from the other types.
* The shared data label code asks these through `getCustomTypeHooks()`.
* They are registered with the type name (registerCustomType()).
* @private
*/
const customTypeHooks = {
	ownLegendLayout: true,
	themeTextColor: true,
	textAnchor($$) {
		return $$.config.bullet_rotated || $$.config.data_labels.centered ? "middle" : "start";
	},
	labelData($$, d) {
		const last = d.values[d.values.length - 1];
		return $$.config.bullet_label_show && last && (isNumber(last.value) || Boolean(last.value)) ? [last] : [];
	},
	labelFormat($$) {
		const format = $$.config.bullet_label_format;
		return isFunction(format) ? (value, id) => format.call($$.api, value, id) : void 0;
	},
	tooltipTarget($$, args) {
		const rows = $$.getBulletData().filter((d) => $$.isTargetToShow(d.id));
		const data = args.data?.id ? rows.filter((d) => d.id === args.data.id) : [rows[args.index]].filter(Boolean);
		return {
			data,
			point: data[0] && $$.getBulletMeasureCenter(data[0])
		};
	},
	textX($$, points, d, textElement) {
		return points ? points[$$.config.data_labels.centered ? 1 : 0][0] + getTextPos.call($$, d, "x") : getElementPos(textElement, "x");
	},
	textY($$, points, d, textElement, rect) {
		if (!points) return getElementPos(textElement, "y");
		const centered = $$.config.data_labels.centered;
		const y = points[centered ? 1 : 0][1];
		return (centered || !$$.config.bullet_rotated ? y + rect.height / 2 - 3 : y) + getTextPos.call($$, d, "y");
	}
};
var bullet_default = {
	/**
	* Whether the data belongs to the bullet type.
	* @param {object} d Data object
	* @returns {boolean}
	* @private
	*/
	isBulletType(d) {
		return this.isTypeOf(d, "bullet");
	},
	/**
	* Get the plot area of the bullets
	* @returns {object} Plot size and offset
	* @private
	*/
	getBulletSize() {
		return _getArea.call(this);
	},
	/**
	* Get the space the canvas title text takes below its baseline.
	* SVG title padding includes it, but canvas title padding stops at the baseline.
	* @returns {number} Title descent
	* @private
	*/
	getCanvasTitleDescent() {
		const { config, canvasRenderer, canvasTheme } = this;
		if (!config.title_text || !canvasRenderer) return 0;
		const { ctx } = canvasRenderer;
		ctx.save();
		ctx.font = canvasTheme.style.title.font;
		const descent = ctx.measureText(String(config.title_text)).fontBoundingBoxDescent || 0;
		ctx.restore();
		return descent;
	},
	/**
	* Get bullet rows data
	* @returns {Array} Bullet rows
	* @private
	*/
	getBulletData() {
		const $$ = this;
		return $$.data.targets.filter($$.isBulletType.bind($$)).map((t, index) => {
			const latest = Number(t.values[t.values.length - 1]?.value);
			const value = isValid(latest) ? latest : 0;
			const ranges = _getRanges.call($$, t.id, value);
			const targets = _getTargets.call($$, t.id, value);
			const [autoMin, autoMax] = _getExtent([value].concat(targets, ranges));
			const { bullet_axis_min: min, bullet_axis_max: max } = $$.config;
			let domainMin = isValid(min) ? min : autoMin;
			let domainMax = isValid(max) ? max : autoMax;
			if (domainMin >= domainMax) {
				domainMin = autoMin;
				domainMax = autoMax;
			}
			if (domainMax === domainMin) domainMax = domainMin + 1;
			const span = domainMax - domainMin;
			const resolvedRanges = ranges.length ? ranges : [
				.5,
				.75,
				1
			].map((v) => domainMin + span * v);
			return {
				id: t.id,
				index,
				x: index,
				name: t.id,
				value,
				title: $$.config.bullet_title_show ? _getTitleText.call($$, t.id, value) : "",
				ranges: resolvedRanges,
				targets,
				domainMin,
				domainMax
			};
		});
	},
	/**
	* Get the layout shared by all rows. Compute it once per draw and pass it to each row.
	* @returns {object} Bullet layout
	* @private
	*/
	getBulletLayout() {
		return _getLayout.call(this);
	},
	/**
	* Get the center of the measure of a bullet row, in chart coordinates.
	* @param {object} d Bullet row data
	* @returns {Array} x, y coordinate
	* @private
	*/
	getBulletMeasureCenter(d) {
		const { area, offset, measure } = _getRowGeometry.call(this, d, _getLayout.call(this));
		const [x, y] = "cx" in measure ? [measure.cx, measure.cy] : [measure.x + measure.width / 2, measure.y + measure.height / 2];
		return [area.left + offset.x + x, area.top + offset.y + y];
	},
	/**
	* Get the positions of the data label of each row, for the data label pipeline.
	* @returns {function(IDataRow): Array.<Array.<number>>} Point getter: [anchor, measure center]
	* @private
	*/
	generateGetBulletPoints() {
		const $$ = this;
		let points;
		return (d) => {
			if (!points) {
				const layout = _getLayout.call($$);
				points = {};
				layout.rows.forEach((row) => {
					const { area, offset, label } = _getRowGeometry.call($$, row, layout);
					const x = area.left + offset.x;
					const y = area.top + offset.y;
					points[row.id] = [[x + label.x, y + label.y], [x + label.center.x, y + label.center.y]];
				});
			}
			return points[d.id];
		};
	},
	/**
	* Get the geometry of a bullet row. Shared by the SVG and the canvas renderer.
	* @param {object} d Bullet row data
	* @param {object} layout Bullet layout from getBulletLayout()
	* @returns {object} Row geometry, relative to the row origin
	* @private
	*/
	getBulletRowGeometry(d, layout) {
		return _getRowGeometry.call(this, d, layout);
	}
};
export { $BULLET, customTypeHooks, bullet_default as default };
