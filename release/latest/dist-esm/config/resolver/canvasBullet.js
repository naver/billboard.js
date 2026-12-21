/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import bullet_default from "../../canvas/bullet.js";
import bullet_default$1, { customTypeHooks } from "../../ChartInternal/shape/core/bullet.js";
import bullet_default$2 from "../Options/shape/bullet.js";
import { extendAxisModules } from "./axis.core.js";
import { registerCustomType } from "./customType.js";
// src/config/resolver/canvasBullet.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Register modules and options required for canvas bullet charts.
* Canvas mode draws bullets through the module of the type: bundles without it do not carry it.
* @returns {string} Bullet chart type
*/
let bullet = () => (extendAxisModules([bullet_default$1], [bullet_default$2]), registerCustomType("bullet", {
	hooks: customTypeHooks,
	canvas: bullet_default
}), (bullet = () => "bullet")());
export { bullet };
