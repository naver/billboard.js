/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import funnel_default, { customTypeHooks } from "../../../ChartInternal/shape/funnel.js";
import classes_default, { $FUNNEL } from "../../classes.js";
import { TYPE } from "../../const.js";
import funnel_default$1 from "../../Options/shape/funnel.js";
import { registerCustomType } from "../customType.js";
import { extendArc } from "./arc.helpers.js";
// src/config/resolver/shape/funnel.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
let funnel = () => (extendArc([funnel_default], [funnel_default$1]), Object.assign(classes_default, $FUNNEL), registerCustomType("funnel", { hooks: customTypeHooks }), (funnel = () => TYPE.FUNNEL)());
export { funnel };
