/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import { select } from "d3-selection";
import { $COMMON, $FOCUS, $SHAPE } from "../../config/classes.js";
import heatmap_default$1, { $HEATMAP } from "./core/heatmap.js";
// src/ChartInternal/shape/heatmap.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
const ANCHOR = {
	left: "start",
	right: "end",
	center: "middle"
};
const DY = {
	middle: ".35em",
	top: ".71em",
	bottom: "0"
};
var heatmap_default = {
	...heatmap_default$1,
	/**
	* Initialize heatmap
	* @private
	*/
	initHeatmap() {
		const $$ = this;
		const { $el } = $$;
		$el.heatmap = $el.main.select(`.${$COMMON.chart}`).append("g").classed($HEATMAP.chartHeatmap, true);
		$el.heatmap.append("defs");
		$el.heatmap.append("g").classed($HEATMAP.heatmapRows, true);
		$el.heatmap.append("g").classed($HEATMAP.heatmapNames, true);
		$el.heatmap.append("g").classed($HEATMAP.heatmapColorbar, true);
		$$.bindHeatmapEvent();
	},
	/**
	* Bind events
	* @private
	*/
	bindHeatmapEvent() {
		const $$ = this;
		const { $el: { heatmap }, config, state } = $$;
		if (!config.interaction_enabled) return;
		const getTarget = (event) => {
			const target = event.target === heatmap.node() ? state.eventReceiver.rect?.node?.() : event.target;
			if (target && /^rect$/i.test(target.tagName)) {
				const datum = select(target).datum();
				if (datum?.id !== void 0 && datum.value !== void 0 && datum.value !== null) {
					state.event = event;
					return $$.getHeatmapCellData(datum);
				}
			}
		};
		const isTouch = state.inputType === "touch";
		heatmap.on(isTouch ? "touchstart" : "mouseover mousemove", (event) => {
			const data = getTarget(event);
			if (data) {
				$$.showTooltip([data], $$.$el.svg.node());
				/^(touchstart|mouseover)$/.test(event.type) && $$.setOverOut(true, data, event.target);
			}
		}, isTouch ? { passive: true } : void 0).on(isTouch ? "touchend" : "mouseout", (event) => {
			const data = getTarget(event);
			if (config.interaction_onout) {
				$$.hideTooltip();
				$$.setOverOut(false, data, event.target);
			}
		}).on("click", (event) => {
			const data = getTarget(event);
			data && config.data_onclick.bind($$.api)(data, event.target);
		});
	},
	/**
	* Update targets for heatmap.
	* The cells are made from all the series together, on redraw.
	* @private
	*/
	updateTargetsForHeatmap() {
		const $$ = this;
		!$$.$el.heatmap && $$.initHeatmap();
	},
	/**
	* Draw a text of the axis or of the color bar
	* @param {d3Selection} sel Text selection
	* @param {boolean} withTransition Whether to transit
	* @private
	*/
	setHeatmapText(sel, withTransition) {
		const $$ = this;
		sel.each(function(d) {
			select(this).attr("class", $HEATMAP.heatmapAxis).text(d.text).attr("dy", DY[d.baseline]).style("text-anchor", ANCHOR[d.align]);
		});
		$$.$T(sel, withTransition).attr("x", (d) => d.x).attr("y", (d) => d.y);
	},
	/**
	* Render heatmap
	* @param {boolean} withTransition Whether to transit
	* @private
	*/
	redrawHeatmap(withTransition) {
		const $$ = this;
		const { $el: { heatmap }, config, state } = $$;
		const { cells, rows, axisX, axisY, colorbar } = $$.getHeatmapLayout();
		const radius = config.heatmap_cell_radius;
		const borderWidth = config.heatmap_cell_border_width;
		const byRow = new Map(rows.map((id) => [id, []]));
		cells.forEach((d) => byRow.get(d.id)?.push(d));
		const row = heatmap.select(`.${$HEATMAP.heatmapRows}`).selectAll(`.${$HEATMAP.heatmapRow}`).data(rows, (d) => d);
		row.exit().remove();
		row.enter().append("g").merge(row).attr("class", (id) => $HEATMAP.heatmapRow + $$.classTarget(id)).each(function(id) {
			const g = select(this);
			const rowCells = byRow.get(id);
			const cell = g.selectAll(`.${$HEATMAP.heatmapCell}`).data(rowCells, (d) => d.index);
			cell.exit().remove();
			const cellMerge = cell.enter().append("rect").style("opacity", "0").merge(cell).attr("class", (d) => `${$SHAPE.shape} ${$SHAPE.shape}-${d.index} ${$HEATMAP.heatmapCell}`).style("fill", (d) => d.color).style("stroke", borderWidth ? config.heatmap_cell_border_color : null).style("stroke-width", borderWidth ? `${borderWidth}px` : null).attr("rx", radius || null);
			$$.$T(cellMerge, withTransition).attr("x", (d) => d.x0).attr("y", (d) => d.y0).attr("width", (d) => Math.max(0, d.x1 - d.x0)).attr("height", (d) => Math.max(0, d.y1 - d.y0)).style("opacity", null);
			const label = g.selectAll(`.${$HEATMAP.heatmapLabel}`).data(config.heatmap_label_show ? rowCells.filter((d) => d.value !== null) : [], (d) => d.index);
			label.exit().remove();
			label.enter().append("text").merge(label).attr("class", $HEATMAP.heatmapLabel).attr("x", (d) => (d.x0 + d.x1) / 2).attr("y", (d) => (d.y0 + d.y1) / 2).attr("dy", ".35em").style("text-anchor", "middle").style("fill", (d) => $$.getHeatmapLabelColor(d)).text((d) => $$.getHeatmapLabel(d));
		});
		const axis = heatmap.select(`.${$HEATMAP.heatmapNames}`).selectAll("text").data(axisX.concat(axisY), (d) => `${d.align}${d.text}`);
		axis.exit().remove();
		$$.setHeatmapText(axis.enter().append("text").merge(axis), withTransition);
		const bar = heatmap.select(`.${$HEATMAP.heatmapColorbar}`);
		const gradientId = `${state.datetimeId}-heatmap-colorbar`;
		bar.selectAll("*").remove();
		heatmap.select("defs").selectAll("*").remove();
		if (colorbar) {
			heatmap.select("defs").append("linearGradient").attr("id", gradientId).attr("x1", 0).attr("x2", colorbar.horizontal ? 1 : 0).attr("y1", 0).attr("y2", colorbar.horizontal ? 0 : 1).selectAll("stop").data(colorbar.stops).enter().append("stop").attr("offset", (d) => d[0]).attr("stop-color", (d) => d[1]);
			bar.append("rect").attr("x", colorbar.x).attr("y", colorbar.y).attr("width", colorbar.width).attr("height", colorbar.height).style("fill", `url(#${gradientId})`);
			$$.setHeatmapText(bar.selectAll("text").data(colorbar.labels).enter().append("text"));
		}
		$$.fitHeatmapHeight();
		heatmap.selectAll(`.${$HEATMAP.heatmapRow}`).classed($FOCUS.defocused, (id) => $$.isHeatmapDefocused(id));
	}
};
export { heatmap_default as default };
