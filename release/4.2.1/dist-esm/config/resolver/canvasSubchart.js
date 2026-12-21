/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import subchart_default, { subchartDraw } from "../../canvas/subchart.js";
import ChartInternal from "../../ChartInternal/ChartInternal.js";
import { extend } from "../../module/util/object.js";
import { registerCanvasFeature } from "./canvasType.js";
import { subchartModule } from "./interaction/subchart.js";
// src/config/resolver/canvasSubchart.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Enable subchart for the canvas entry: the subchart module with the canvas drawing and brush.
* @returns {boolean} true
*/
let subchart = () => {
	subchartModule();
	extend(ChartInternal.prototype, subchart_default);
	registerCanvasFeature("subchart", subchartDraw);
	return (subchart = () => true)();
};
export { subchart };
