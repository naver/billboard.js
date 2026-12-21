/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.0
*/
import ChartInternal from "../../../ChartInternal/ChartInternal.js";
import { customTypeHooks } from "../../../ChartInternal/shape/core/heatmap.js";
import heatmap_default from "../../../ChartInternal/shape/heatmap.js";
import { extend } from "../../../module/util/object.js";
import Options from "../../Options/Options.js";
import heatmap_default$1 from "../../Options/shape/heatmap.js";
import { registerCustomType } from "../customType.js";
// src/config/resolver/shape/heatmap.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
let heatmap = () => (extend(ChartInternal.prototype, [heatmap_default]), Options.setOptions([heatmap_default$1]), registerCustomType("heatmap", { hooks: customTypeHooks }), (heatmap = () => "heatmap")());
export { heatmap };
