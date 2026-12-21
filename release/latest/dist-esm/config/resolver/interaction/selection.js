/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import selection_default from "../../../Chart/api/selection.js";
import Chart from "../../../Chart/Chart.js";
import ChartInternal from "../../../ChartInternal/ChartInternal.js";
import selection_default$1 from "../../../ChartInternal/internals/selection.js";
import { extend } from "../../../module/util/object.js";
import selection_default$2 from "../../Options/data/selection.js";
import Options from "../../Options/Options.js";
// src/config/resolver/interaction/selection.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
let selectionModule = () => {
	extend(ChartInternal.prototype, selection_default$1);
	extend(Chart.prototype, selection_default);
	Options.setOptions([selection_default$2]);
	return (selectionModule = () => true)();
};
export { selectionModule };
