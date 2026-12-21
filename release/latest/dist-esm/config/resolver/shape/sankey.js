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
import { customTypeHooks } from "../../../ChartInternal/shape/core/sankey.js";
import sankey_default from "../../../ChartInternal/shape/sankey.js";
import { extend } from "../../../module/util/object.js";
import Options from "../../Options/Options.js";
import sankey_default$1 from "../../Options/shape/sankey.js";
import { registerCustomType } from "../customType.js";
// src/config/resolver/shape/sankey.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
let sankey = () => (extend(ChartInternal.prototype, [sankey_default]), Options.setOptions([sankey_default$1]), registerCustomType("sankey", { hooks: customTypeHooks }), (sankey = () => "sankey")());
export { sankey };
