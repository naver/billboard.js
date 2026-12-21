/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import subchart_default from "../../../Chart/api/subchart.js";
import Chart from "../../../Chart/Chart.js";
import ChartInternal from "../../../ChartInternal/ChartInternal.js";
import subchart_default$1 from "../../../ChartInternal/interactions/subchart.js";
import { extend } from "../../../module/util/object.js";
import subchart_default$2 from "../../Options/interaction/subchart.js";
import Options from "../../Options/Options.js";
// src/config/resolver/interaction/subchart.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
let subchartModule = () => {
	extend(ChartInternal.prototype, subchart_default$1);
	extend(Chart.prototype, subchart_default);
	Options.setOptions([subchart_default$2]);
	return (subchartModule = () => true)();
};
export { subchartModule };
