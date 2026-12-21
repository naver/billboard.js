/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.0
*/
import boxplot_default from "../../canvas/boxplot.js";
import boxplot_default$1 from "../../ChartInternal/shape/core/boxplot.js";
import point_default from "../Options/common/point.js";
import boxplot_default$2 from "../Options/shape/boxplot.js";
import { extendAxisModules } from "./axis.core.js";
import { registerAxisType } from "./customType.js";
import { boxplotAxisType } from "./shape/boxplot.js";
// src/config/resolver/canvasBoxplot.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Canvas boxplot shape marker.
* Installed to satisfy chart type import checks without importing the SVG boxplot renderer.
* @private
*/
const canvasBoxplotModule = {
	/**
	* No-op canvas boxplot initializer.
	* Canvas mode draws boxplots through the module of the type.
	* @private
	*/
	initBoxplot() {},
	/**
	* No-op: boxplot has no SVG elements in canvas mode.
	* @private
	*/
	updateTargetsForBoxplot() {}
};
/**
* Register modules and options required for canvas boxplot charts.
* Canvas mode draws the boxplot through the module of the type: bundles without it do not carry it.
* @returns {string} Boxplot chart type
*/
let boxplot = () => (extendAxisModules([canvasBoxplotModule, boxplot_default$1], [point_default, boxplot_default$2]), registerAxisType("boxplot", {
	...boxplotAxisType,
	canvas: boxplot_default
}), (boxplot = () => "boxplot")());
export { boxplot };
