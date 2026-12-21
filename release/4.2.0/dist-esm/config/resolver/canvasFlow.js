/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.0
*/
import flow_default from "../../canvas/flow.js";
import ChartInternal from "../../ChartInternal/ChartInternal.js";
import { extend } from "../../module/util/object.js";
import { flow as flow$1 } from "./flow.js";
// src/config/resolver/canvasFlow.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Enable chart flow API for the canvas entry: the flow module with the canvas animation.
* @returns {object} Empty options object (safe to spread into bb.generate())
*/
let flow = () => {
	flow$1();
	extend(ChartInternal.prototype, flow_default);
	return (flow = () => ({}))();
};
export { flow };
