/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import { axisBottom, axisLeft } from "d3-axis";
import { local, select } from "d3-selection";
import { $COMMON, $SHAPE } from "../../config/classes.js";
import { isObject } from "../../module/util/type-checks.js";
import bullet_default$1, { $BULLET } from "./core/bullet.js";
// src/ChartInternal/shape/bullet.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
const axisState = local();
/**
* Get the row element of the given tag and class, creating it before the given siblings.
* Elements are updated in place on redraw, instead of being recreated.
* @param {d3Selection} g Bullet row group selection
* @param {string} tag Element tag name
* @param {string} cls Class name
* @param {string|null} before Selector of the sibling to insert before: keeps the paint order
* @returns {Array} Row element selection, and whether it was just created
* @private
*/
function _upsert(g, tag, cls, before) {
	const el = g.select(`${tag}.${cls}`);
	const isNew = el.empty();
	return [isNew ? g.insert(tag, before).classed(cls, true) : el, isNew];
}
/**
* Set the attributes of an element: a new one is drawn at its place,
* an existing one moves there with the chart transition, same as the data labels.
* @param {ChartInternal} $$ ChartInternal instance
* @param {d3Selection} el Element selection
* @param {boolean} isNew Whether the element was just created
* @param {boolean} withTransition Whether to transit
* @param {object} attrs Attributes
* @param {string|null} fill Fill color, null to remove it
* @param {string} name Transition name: a named transition does not interrupt the unnamed one
* @private
*/
function _move($$, el, isNew, withTransition, attrs, fill, name) {
	const target = isNew ? el : $$.$T(el, withTransition, name);
	Object.keys(attrs).forEach((key) => target.attr(key, attrs[key]));
	fill !== void 0 && target.style("fill", fill);
}
/**
* Draw a single bullet row within its group
* @param {d3Selection} g Bullet row group selection
* @param {object} d Bullet row data
* @param {object} layout Bullet layout
* @param {boolean} withTransition Whether to transit
* @private
*/
function _drawRow(g, d, layout, withTransition) {
	const $$ = this;
	const { offset, ranges, isDot, measure, color, targets, axis, title } = $$.getBulletRowGeometry(d, layout);
	const sel = {
		target: `.${$BULLET.bulletTarget}`,
		axis: `.${$BULLET.bulletAxis}`
	};
	_move($$, g, g.attr("transform") === null, withTransition, { transform: `translate(${offset.x}, ${offset.y})` }, void 0, "move");
	const rangeSel = g.selectAll(`.${$BULLET.bulletRange}`).data(ranges);
	const rangeAttrs = ({ x, y, width, height }) => ({
		x,
		y,
		width,
		height
	});
	const rangeTheme = (el, { fill, t }) => el.style("--bb-t", fill ? null : t);
	rangeSel.exit().remove();
	rangeSel.each(function(range) {
		const el = select(this);
		_move($$, el, false, withTransition, rangeAttrs(range), range.fill);
		rangeTheme(el, range);
	});
	rangeSel.enter().insert("rect", `.${$BULLET.bulletMeasure}`).attr("class", $BULLET.bulletRange).each(function(range) {
		const el = select(this);
		_move($$, el, true, withTransition, rangeAttrs(range), range.fill);
		rangeTheme(el, range);
	});
	const measureTag = isDot ? "circle" : "rect";
	g.selectAll(`.${$BULLET.bulletMeasure}`).filter(function() {
		return this.tagName.toLowerCase() !== measureTag;
	}).remove();
	const [measureEl, isNewMeasure] = _upsert(g, measureTag, $BULLET.bulletMeasure, `${sel.target}, ${sel.axis}`);
	measureEl.attr("class", [
		$BULLET.bulletMeasure,
		$$.generateClass($SHAPE.shape, d.index),
		$$.generateClass($BULLET.bullet, d.id)
	].join("").replace(/\s+/g, " ").trim()).datum(d);
	_move($$, measureEl, isNewMeasure, withTransition, measure, color);
	const targetEls = g.selectAll(`line${sel.target}`).nodes();
	targetEls.slice(targets.length).forEach((el) => el.remove());
	targets.forEach((target, i) => {
		const isNewTarget = !targetEls[i];
		const targetEl = isNewTarget ? g.insert("line", sel.axis).classed($BULLET.bulletTarget, true) : select(targetEls[i]);
		targetEl.datum(d);
		_move($$, targetEl, isNewTarget, withTransition, target);
	});
	let axisEl = g.select(sel.axis);
	if (axis && !axisEl.empty() && axisState.get(axisEl.node())?.rotated !== axis.rotated) {
		axisEl.remove();
		axisEl = g.select(sel.axis);
	}
	if (axis) {
		const isNewAxis = axisEl.empty();
		if (isNewAxis) axisEl = g.append("g").attr("class", $BULLET.bulletAxis);
		if (axis.rotated) axisEl.attr("transform", null);
		else _move($$, axisEl, isNewAxis, withTransition, { transform: `translate(${axis.x}, ${axis.y})` });
		const { key } = axis;
		if (axisState.get(axisEl.node())?.key !== key) {
			(isNewAxis ? axisEl : $$.$T(axisEl, withTransition)).call((axis.rotated ? axisLeft : axisBottom)(axis.scale).tickValues(axis.ticks).tickFormat(axis.format).tickSizeOuter(0));
			axisEl.attr("font-family", null).attr("font-size", null);
			axisState.set(axisEl.node(), {
				rotated: axis.rotated,
				key
			});
		}
	} else axisEl.remove();
	if (title) {
		const [titleEl, isNewTitle] = _upsert(g, "text", $BULLET.bulletTitle, null);
		titleEl.text(title.text).style("text-anchor", title.anchor).attr("dy", title.anchor === "end" ? ".35em" : null);
		_move($$, titleEl, isNewTitle, withTransition, {
			x: title.x,
			y: title.y
		});
	} else g.select(`.${$BULLET.bulletTitle}`).remove();
}
var bullet_default = {
	...bullet_default$1,
	/**
	* Initialize bullet
	* @private
	*/
	initBullet() {
		const $$ = this;
		const { $el } = $$;
		$el.bullet = $el.main.select(`.${$COMMON.chart}`).append("g").classed($BULLET.chartBullets, true);
		$$.bindBulletEvent();
	},
	/**
	* Bind events
	* @private
	*/
	bindBulletEvent() {
		const $$ = this;
		const { $el: { bullet }, config, state } = $$;
		if (!config.interaction_enabled) return;
		const getTarget = (event) => {
			const target = event.target === bullet.node() ? state.eventReceiver.rect?.node?.() : event.target;
			if (target && /^(rect|circle|line)$/i.test(target.tagName)) {
				const datum = select(target).datum();
				if (datum && isObject(datum) && "id" in datum) {
					state.event = event;
					return datum;
				}
			}
		};
		const isTouch = state.inputType === "touch";
		bullet.on(isTouch ? "touchstart" : "mouseover mousemove", (event) => {
			const data = getTarget(event);
			if (data) {
				$$.showTooltip([$$.addName(data)], $$.$el.svg.node());
				/^(touchstart|mouseover)$/.test(event.type) && $$.setOverOut(true, data);
			}
		}, isTouch ? { passive: true } : void 0).on(isTouch ? "touchend" : "mouseout", (event) => {
			const data = getTarget(event);
			if (config.interaction_onout) {
				$$.hideTooltip();
				$$.setOverOut(false, data);
			}
		}).on("click", (event) => {
			const data = getTarget(event);
			data && config.data_onclick.bind($$.api)(data, event.target);
		});
	},
	/**
	* Update targets for bullet
	* @private
	*/
	updateTargetsForBullet() {
		const $$ = this;
		const { $el } = $$;
		if (!$el.bullet) $$.initBullet();
		const bulletData = $$.getBulletData();
		const classChartBullet = (d) => $BULLET.chartBullet + $$.classTarget(d.id);
		const groups = $el.bullet.selectAll(`.${$BULLET.chartBullet}`).data(bulletData, (d) => d.id);
		groups.exit().remove();
		groups.enter().append("g").merge(groups).attr("class", classChartBullet);
	},
	/**
	* Render bullet
	* @param {boolean} withTransition Whether to transit
	* @private
	*/
	redrawBullet(withTransition) {
		const $$ = this;
		const { $el: { bullet } } = $$;
		const layout = $$.getBulletLayout();
		const { left, top } = layout.area;
		bullet.attr("transform", `translate(${left}, ${top})`);
		bullet.selectAll(`.${$BULLET.chartBullet}`).data(layout.rows, (d) => d.id).each(function(d) {
			_drawRow.call($$, select(this), d, layout, withTransition);
		});
	}
};
export { bullet_default as default };
