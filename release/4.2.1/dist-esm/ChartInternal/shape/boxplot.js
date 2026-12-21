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
import { $COMMON } from "../../config/classes.js";
import { getRandom } from "../../module/util/object.js";
import boxplot_default$1, { $BOXPLOT } from "./core/boxplot.js";
// src/ChartInternal/shape/boxplot.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
var boxplot_default = {
	...boxplot_default$1,
	/**
	* Initialize the container of the boxplot elements
	* @private
	*/
	initBoxplot() {
		const { $el } = this;
		$el.boxplot = $el.main.select(`.${$COMMON.chart}`).append("g").attr("class", $BOXPLOT.chartBoxplots);
	},
	/**
	* Update targets by its data
	* @param {Array} targets Filtered target by type
	* @private
	*/
	updateTargetsForBoxplot(targets) {
		const $$ = this;
		const { $el } = $$;
		!$$.$el.boxplot && $$.initBoxplot();
		$el.main.select(`.${$BOXPLOT.chartBoxplots}`).selectAll(`.${$BOXPLOT.chartBoxplot}`).data($$.filterNullish(targets)).attr("class", (d) => $BOXPLOT.chartBoxplot + $$.classTarget(d.id)).enter().append("g").attr("class", (d) => $BOXPLOT.chartBoxplot + $$.classTarget(d.id)).style("pointer-events", "none");
	},
	/**
	* Generate/Update elements
	* @param {boolean} withTransition Transition for exit elements
	* @private
	*/
	updateBoxplot(withTransition) {
		const $$ = this;
		const { $el, $T } = $$;
		const boxplot = $el.main.selectAll(`.${$BOXPLOT.chartBoxplot}`).selectAll(`.${$BOXPLOT.boxplot}`).data((d) => $$.getBoxplotRows(d));
		$T(boxplot.exit(), withTransition).style("opacity", "0").remove();
		const enter = boxplot.enter().append("g").attr("class", (d) => $$.generateClass($BOXPLOT.boxplot, d.index).trim());
		enter.append("path").attr("class", $BOXPLOT.boxplotWhisker);
		enter.append("path").attr("class", $BOXPLOT.boxplotBox);
		enter.append("path").attr("class", $BOXPLOT.boxplotMedian);
		enter.append("path").attr("class", $BOXPLOT.boxplotPercentile);
		$el.boxplot = boxplot.merge(enter).attr("class", (d) => $$.generateClass($BOXPLOT.boxplot, d.index).trim()).style("opacity", $$.initialOpacity.bind($$));
	},
	/**
	* Get the rows of a target that have a boxplot value
	* @param {object} d Target
	* @returns {Array} Data rows
	* @private
	*/
	getBoxplotRows(d) {
		return this.isBoxplotType(d) ? d.values.filter((v) => this.getBoxplotData(v)) : [];
	},
	/**
	* Get draw function
	* @param {object} indices Indice data
	* @param {boolean} isSub Subchart draw
	* @returns {function}
	* @private
	*/
	generateDrawBoxplot(indices, isSub) {
		const $$ = this;
		const getPoints = $$.generateGetBoxplotPoints(indices, isSub);
		const P = $$.config.axis_rotated ? (i, v) => `${v},${i}` : (i, v) => `${i},${v}`;
		return (d, i, g) => {
			const points = getPoints(d, i);
			if (!points) return;
			const { config } = $$;
			const [[x0, q1], [x1, q3], [xc, min, upper], [median], outliers, mean, percentile] = points;
			const cap = (x1 - x0) * config.boxplot_whisker_width / 2;
			const capPath = cap > 0 ? `M${P(xc - cap, upper)}L${P(xc + cap, upper)}M${P(xc - cap, min)}L${P(xc + cap, min)}` : "";
			const tick = (x1 - x0) * config.boxplot_percentile_width / 2;
			g.select(`.${$BOXPLOT.boxplotBox}`).attr("d", `M${P(x0, q1)}L${P(x1, q1)}L${P(x1, q3)}L${P(x0, q3)}z`).style("fill", $$.color(d));
			g.select(`.${$BOXPLOT.boxplotMedian}`).attr("d", `M${P(x0, median)}L${P(x1, median)}`);
			g.select(`.${$BOXPLOT.boxplotWhisker}`).attr("d", `M${P(xc, upper)}L${P(xc, q3)}M${P(xc, q1)}L${P(xc, min)}${capPath}`);
			g.select(`.${$BOXPLOT.boxplotPercentile}`).attr("d", percentile.length && tick > 0 ? `M${P(xc - tick, percentile[0])}L${P(xc + tick, percentile[0])}` : null);
			const el = select(g.node());
			const r = config.boxplot_outlier_r;
			const m = config.boxplot_mean_r;
			el.selectAll(`.${$BOXPLOT.boxplotOutlier}`).data(outliers).join("path").attr("class", $BOXPLOT.boxplotOutlier).attr("d", (v) => {
				const [cx, cy] = config.axis_rotated ? [v, xc] : [xc, v];
				return `M${cx - r},${cy}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
			});
			el.selectAll(`.${$BOXPLOT.boxplotMean}`).data(mean).join("path").attr("class", $BOXPLOT.boxplotMean).attr("d", (v) => `M${P(xc - m, v)}L${P(xc, v - m)}L${P(xc + m, v)}L${P(xc, v + m)}z`);
		};
	},
	/**
	* Redraw function
	* @param {function} drawFn Returned function from .generateDrawBoxplot()
	* @param {boolean} withTransition With or without transition
	* @returns {Array}
	* @private
	*/
	redrawBoxplot(drawFn, withTransition) {
		const { $el, $T } = this;
		const rand = getRandom(true);
		return [$el.boxplot.each(function(d, i) {
			drawFn(d, i, $T(select(this), withTransition, rand));
		}).style("opacity", null)];
	}
};
export { boxplot_default as default };
