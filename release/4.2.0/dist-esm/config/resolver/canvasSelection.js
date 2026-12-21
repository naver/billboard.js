/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.0
*/
import selection_default, { selectionDraw } from "../../canvas/selection.js";
import ChartInternal from "../../ChartInternal/ChartInternal.js";
import { extend } from "../../module/util/object.js";
import { registerCanvasFeature } from "./canvasType.js";
import { selectionModule } from "./interaction/selection.js";
// src/config/resolver/canvasSelection.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Enable data selection for the canvas entry: the selection module with the canvas selection.
* @returns {boolean} true
*/
let selection = () => {
	selectionModule();
	extend(ChartInternal.prototype, selection_default);
	registerCanvasFeature("selection", selectionDraw);
	return (selection = () => true)();
};
export { selection };
