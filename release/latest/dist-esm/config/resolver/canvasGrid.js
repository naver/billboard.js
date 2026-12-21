/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import grid_default from "../../canvas/grid.js";
import { registerCanvasFeature } from "./canvasType.js";
import { grid as grid$1 } from "./grid.js";
// src/config/resolver/canvasGrid.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* Enable grid for the canvas entry: the grid module with the canvas drawing of the grid.
* @returns {object} Empty options object (safe to spread into bb.generate())
*/
let grid = () => {
	grid$1();
	registerCanvasFeature("grid", grid_default);
	return (grid = () => ({}))();
};
export { grid };
