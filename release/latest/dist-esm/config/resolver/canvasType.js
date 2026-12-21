/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import ChartInternal from "../../ChartInternal/ChartInternal.js";
// src/config/resolver/canvasType.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Register the canvas parts of a chart type, by the name of the type.
* The parts of a type are kept apart from those of the others, so a bundle has the canvas code
* of the types it imports only. Registering a name again adds to what is there.
* @param {string} name Chart type name
* @param {object} parts Canvas parts of the type
* @private
*/
function registerCanvasType(name, parts) {
	const proto = ChartInternal.prototype;
	const types = proto.canvasTypes || (proto.canvasTypes = {});
	types[name] = {
		...types[name],
		...parts
	};
}
/**
* Register the canvas drawing of an optional feature (grid, flow, subchart...), by feature name.
* The module of the feature adds it, so bundles without the module do not carry it.
* The functions are called with the chart (ChartInternal) as `this`.
* @param {string} name Feature name
* @param {object} parts Canvas functions of the feature
* @private
*/
function registerCanvasFeature(name, parts) {
	const proto = ChartInternal.prototype;
	const features = proto.canvasFeatures || (proto.canvasFeatures = {});
	features[name] = {
		...features[name],
		...parts
	};
}
export { registerCanvasFeature, registerCanvasType };
