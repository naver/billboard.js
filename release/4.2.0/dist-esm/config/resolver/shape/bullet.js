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
import bullet_default from "../../../ChartInternal/shape/bullet.js";
import { customTypeHooks } from "../../../ChartInternal/shape/core/bullet.js";
import { extend } from "../../../module/util/object.js";
import Options from "../../Options/Options.js";
import bullet_default$1 from "../../Options/shape/bullet.js";
import { registerCustomType } from "../customType.js";
// src/config/resolver/shape/bullet.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
let bullet = () => (extend(ChartInternal.prototype, [bullet_default]), Options.setOptions([bullet_default$1]), registerCustomType("bullet", { hooks: customTypeHooks }), (bullet = () => "bullet")());
export { bullet };
