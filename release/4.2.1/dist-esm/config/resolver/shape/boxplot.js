/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.1
*/
import boxplot_default from "../../../ChartInternal/shape/boxplot.js";
import boxplot_default$1, { $BOXPLOT } from "../../../ChartInternal/shape/core/boxplot.js";
import point_default from "../../../ChartInternal/shape/core/point.js";
import { $COMMON } from "../../classes.js";
import point_default$1 from "../../Options/common/point.js";
import boxplot_default$2 from "../../Options/shape/boxplot.js";
import { registerAxisType } from "../customType.js";
import { extendAxis } from "./axis.helpers.js";
// src/config/resolver/shape/boxplot.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
const boxplotAxisType = {
	padded: true,
	domainValues: ($$, row) => boxplot_default$1.getBoxplotDomainValues.call($$, row),
	hit: ($$, d) => `.${$BOXPLOT.chartBoxplot}.${$COMMON.target}${$$.getTargetSelectorSuffix(d.id)} .${$BOXPLOT.boxplot}-${d.index} .${$BOXPLOT.boxplotBox}`,
	tooltipRows: ($$, row, format, param) => boxplot_default$1.getBoxplotTooltipRows.call($$, row, format, param)
};
let boxplot = () => (extendAxis([boxplot_default, point_default], [boxplot_default$2, point_default$1]), registerAxisType("boxplot", boxplotAxisType), (boxplot = () => "boxplot")());
export { boxplot, boxplotAxisType };
