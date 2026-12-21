/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import sankey_default from "../../canvas/sankey.js";
import ChartInternal from "../../ChartInternal/ChartInternal.js";
import sankey_default$1, { customTypeHooks } from "../../ChartInternal/shape/core/sankey.js";
import { extend } from "../../module/util/object.js";
import Options from "../Options/Options.js";
import sankey_default$2 from "../Options/shape/sankey.js";
import { registerCustomType } from "./customType.js";
// src/config/resolver/canvasSankey.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Register modules and options required for canvas sankey charts.
* Canvas mode draws the sankey through the module of the type: bundles without it do not carry it.
* @returns {string} Sankey chart type
*/
let sankey = () => (extend(ChartInternal.prototype, [sankey_default$1]), Options.setOptions([sankey_default$2]), registerCustomType("sankey", {
	hooks: customTypeHooks,
	canvas: sankey_default
}), (sankey = () => "sankey")());
export { sankey };
