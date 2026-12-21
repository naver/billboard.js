/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import heatmap_default from "../../canvas/heatmap.js";
import ChartInternal from "../../ChartInternal/ChartInternal.js";
import heatmap_default$1, { customTypeHooks } from "../../ChartInternal/shape/core/heatmap.js";
import { extend } from "../../module/util/object.js";
import Options from "../Options/Options.js";
import heatmap_default$2 from "../Options/shape/heatmap.js";
import { registerCustomType } from "./customType.js";
// src/config/resolver/canvasHeatmap.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Register modules and options required for canvas heatmap charts.
* Canvas mode draws the heatmap through the module of the type: bundles without it do not carry it.
* @returns {string} Heatmap chart type
*/
let heatmap = () => (extend(ChartInternal.prototype, [heatmap_default$1]), Options.setOptions([heatmap_default$2]), registerCustomType("heatmap", {
	hooks: customTypeHooks,
	canvas: heatmap_default
}), (heatmap = () => "heatmap")());
export { heatmap };
