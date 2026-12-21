/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.0
*/
import treemap_default from "../../../ChartInternal/shape/treemap.js";
import { TYPE } from "../../const.js";
import treemap_default$1 from "../../Options/shape/treemap.js";
import { extendAxis } from "./axis.helpers.js";
// src/config/resolver/shape/treemap.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
let treemap = () => (extendAxis([treemap_default], [treemap_default$1]), (treemap = () => TYPE.TREEMAP)());
export { treemap };
