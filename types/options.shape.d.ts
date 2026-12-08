/**
 * Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 */
import {DataItem, GaugeTypes} from "./types.js";
import {Chart} from "./chart.js";

/**
 * Label line configuration for arc chart types (donut, pie, polar, gauge).
 * Enable labels to be displayed outside the shape with connector lines.
 */
export interface LabelLineOptions {
	/**
	 * Show or hide connector lines.
	 */
	show?: boolean;

	/**
	 * Set the distance of the horizontal part of the connector line in pixels.
	 */
	distance?: number;

	/**
	 * Show text at the end of the connector line (outside the shape).
	 * - `true`: show data "id" text
	 * - `false`: use default formatter (label.format) to show text
	 * - `function(value, ratio, id)`: Custom formatter function for the text.
	 */
	text?: boolean | ((this: Chart, value: number, ratio: number, id: string) => string);
}

export interface ArcOptions {
	/**
	 *  Set corner radius of Arc(donut/gauge/pie/polar) shape.
	 *  - **NOTE:**
	 * 	  - Corner radius can't surpass the `(outerRadius - innerRadius) /2` of indicated shape.
	 */
	cornerRadius?: number | ((id: string, value: number, outerRadius: number) => number) | {
		ratio?: number
	};

	/**
	 * Set needle options.
	 */
	needle?: {
		/**
		 * Show or hide needle.
		 */
		show?: boolean;

		/**
		 * Set needle filled color.
		 */
		color?: string;

		/**
		 * Set custom needle path function.
		 *  - **NOTE:**
		 *   - The path should be starting from 0,0 (which is center) to top center coordinate.
		 *   - The function will receive, `length`{number} parameter which indicating the needle length in pixel relative to radius.
		 */
		path?: string;

		/**
		 * Set needle value.
		 *  - **NOTE:**
		 *   - For single gauge chart, needle will point the data value by default, otherwise will point 0(zero).
		 */
		value?: number;

		/**
		 * Set needle value.
		 *  - **NOTE:**
		 *   - For single gauge chart, needle will point the data value by default, otherwise will point 0(zero).
		 */
		length?: number;

		/**
		 * Set needle top options.
		 */
		top?: {
			/**
			 * Set needle top [rx radius value](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d#elliptical_arc_curve).
			 */
			rx?: number;

			/**
			 * Set needle top [ry radius value](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d#elliptical_arc_curve).
			 */
			ry?: number

			/**
			 * Set needle top width in pixel.
			 */
			width?: number;
		}

		bottom?: {
			/**
			 * Set needle bottom [rx radius value](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d#elliptical_arc_curve).
			 */
			rx?: number;

			/**
			 * Set needle bottom [ry radius value](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d#elliptical_arc_curve).
			 */
			ry?: number

			/**
			 * Set needle bottom width in pixel.
			 */
			width?: number;

			/**
			 * Set needle bottom length in pixel. Setting this value, will make bottom larger starting from center.
			 */
			len?: number;
		}
	};

	/**
	 * Set range text options.
	 */
	rangeText?: {
		/**
		 * Set range text values to be shown around Arc.
		 * - When `unit: 'absolute'`: Given values are treated as absolute values.
		 * - When `unit: '%'`: Given values are treated as percentages.
		 */
		values?: number[];

		/**
		 * Specify the range text unit.
		 */
		unit?: "absolute" | "%";

		/**
		 * Set if range text shown will be fixed w/o data toggle update. Only available for gauge chart.
		 */
		fixed?: boolean;

		/**
		 * Set format function for the range text.
		 */
		format?: (v: number) => number;

		/**
		 * Set position function or object for the range text.
		 */
		position?: ((v: number) => {x?: number; y?: number})|{x?: number, y?: number};
	}
}

export interface AreaOptions {
	/**
	 * Set background area above the data chart line.
	 */
	above?: boolean;

	/**
	 * Set background area `below` the data chart line.
	 *  - **NOTE**: Can't be used along with `above` option. When above & below options are set to true, `above` will be prioritized.
	 */
	below?: boolean;

	/**
	 * Set area node to be positioned over line node.
	 */
	front?: boolean;

	/**
	 * Set the linear gradient on area.<br><br>
	 * Or customize by giving below object value:
	 *  - x {Array}: `x1`, `x2` value
	 *  - y {Array}: `y1`, `y2` value
	 *  - stops {Array}: Each item should be having `[offset, stop-color, stop-opacity]` values.
	 */
	linearGradient?: boolean | LinearGradientOptions;

	/**
	 * Set if min or max value will be 0 on area chart.
	 */
	zerobased?: boolean;
}

type TConnectLine = "start-start" | "start-end" | "end-start" | "end-end";

export interface BarOptions {
	connectLine?: TConnectLine | {
		[key: string]: TConnectLine;
	};

	/**
	 * Set 'bar' to be positioned over(on the top) other shapes elements.
	 */
	front?: boolean;

	/**
	 * Remove nullish data on bar indices positions.
	 */
	indices?: {
		removeNull?: boolean;
	};

	/**
	 * Set threshold ratio to show/hide labels.
	 */
	label?: {
		threshold?: number;
	};

	/**
	 * Set the linear gradient on bar.<br><br>
	 * Or customize by giving below object value:
	 *  - x {Array}: `x1`, `x2` value
	 *  - y {Array}: `y1`, `y2` value
	 *  - stops {Array}: Each item should be having `[offset, stop-color, stop-opacity]` values.
	 */
	linearGradient?: boolean | LinearGradientOptions;

	/**
	 * Bars will be rendered at same position, which will be overlapped each other. (for non-grouped bars only)
	 */
	overlap?: boolean;

	/**
	 * The padding pixel value between each bar.
	 */
	padding?: number;

	/**
	 * Set the radius of bar edge in pixel.
	 * - NOTE: Only for non-stacking bars.
	 */
	radius?: number | {
		/**
		 * Set the radius ratio of bar edge in relative the bar's width.
		 */
		ratio?: number;
	};

	/**
	 * The sensitivity offset value for interaction boundary.
	 */
	sensitivity?: number;

	/**
	 * Change the width of bar chart. If ratio is specified, change the width of bar chart by ratio.
	 */
	width?: number | (
		/**
		 * Specify width callback
		 * The callback will receive width, targetsNum, maxDataCount as arguments.
	 	 * - width: chart area width
	 	 * - targetsNum: number of targets
	 	 * - maxDataCount: maximum data count among targets
		 */
		(width: number, targetsNum: number, maxDataCount: number) => number
	) | {
		/**
		 * Set the width of each bar by ratio
		 */
		ratio: number;

		/**
		 * Set max width of each bar
		 */
		max?: number;
	} | {
		/**
		 * Set the width option for specific dataset
		 */
		[key: string]: number | {
			ratio: number;
			max: number;
		}
	};

	/**
	 * Set if min or max value will be 0 on bar chart.
	 */
	zerobased?: boolean;
}

export interface BubbleOptions {
	/**
	 * Set the max bubble radius value
	 */
	maxR?: ((this: Chart, d: {}) => number) | number;

	/**
	 * Set if min or max value will be 0 on bubble chart.
	 */
	zerobased?: boolean;
}

export interface BoxplotOptions {
	/**
	 * Set true to give the samples as the data value, instead of the five-number summary.
	 * The chart calculates the quartiles, the whiskers, the outliers and the mean.
	 */
	samples?: boolean;

	whisker?: {
		/**
		 * Width of the cap at the end of the whiskers, by the ratio of the width of the box.
		 */
		width?: number;

		/**
		 * How far the whiskers reach, by the multiple of the interquartile range.
		 * Applied when `samples` is set.
		 */
		iqr?: number;
	};

	outlier?: {
		/**
		 * Show the outliers.
		 */
		show?: boolean;

		/**
		 * Radius of the outliers.
		 */
		r?: number;
	};

	mean?: {
		/**
		 * Show the mean.
		 */
		show?: boolean;

		/**
		 * Size of the mean marker.
		 */
		r?: number;
	};

	max?: {
		/**
		 * Show the max. When false, the upper whisker ends at the 95th percentile
		 * (or at q3 when there is no 95th percentile), and the max is left out of the tooltip and the domain of y.
		 */
		show?: boolean;
	};

	percentile?: {
		/**
		 * Show the 95th percentile (`p95`) of the object form of the value.
		 */
		show?: boolean;

		/**
		 * Width of the tick of the 95th percentile, by the ratio of the width of the box.
		 */
		width?: number;

		/**
		 * Name of the 95th percentile in the tooltip.
		 */
		label?: string;
	};

	/**
	 * Change the width of the box. If ratio is specified, change the width by ratio.
	 */
	width?: number | {
		/**
		 * Set the width of each box by ratio
		 */
		ratio: number;

		/**
		 * Set max width of each box
		 */
		max?: number;
	} | {
		/**
		 * Set the width option for specific dataset
		 */
		[key: string]: number | {
			ratio: number;
			max: number;
		}
	};
}

export interface CandlestickOptions {
	/**
	 * Change the width of bar chart. If ratio is specified, change the width of bar chart by ratio.
	 */
	width?: number | {
		/**
		 * Set the width of each bar by ratio
		 */
		ratio: number;

		/**
		 * Set max width of each bar
		 */
		max?: number;
	} | {
		/**
		 * Set the width option for specific dataset
		 */
		[key: string]: number | {
			ratio: number;
			max: number;
		}
	};

	color?: {
		/**
		 * Change down value color.
		 */
		down: string | {
			/**
			 * Change down value color for indicated dataset only.
			 */
			[key: string]: string;
		}
	};
}

export interface DonutOptions {
	label?: {
		/**
		 * Show or hide label on each donut piece.
		 */
		show?: boolean;

		/**
		 * Set formatter for the label on each donut piece.
		 */
		format?: (this: Chart, value: number, ratio: number, id: string) => string;

		/**
		 * Set ratio of labels position.
		 */
		ratio?: number | ((this: Chart, d: DataItem, radius: number, h: number) => number)

		/**
		 * Set threshold ratio to show/hide labels.
		 */
		threshold?: number;

		/**
		 * Enable label with lines (displayed outside with connector lines).
		 * - `true`: Enable label with lines with default settings
		 * - `false`: Labels are displayed inside the donut slices (default behavior)
		 * - `LabelLineOptions`: Enable with custom settings
		 */
		line?: boolean | LabelLineOptions;

		/**
		 * Set image to be displayed next to the label text.
		 * @example
		 * image: {
		 *    url: "./sample.svg",
		 *    // use placeholder to dynamically set image URL based on data ID
		 *    url: "./images/{=ID}.svg",  // will be replaced to "./images/data1.svg", "./images/data2.svg", etc.
		 *    width: 35,
		 *    height: 35,
		 *    pos: {
		 *       x: 0,
		 *       y: 0
		 *    }
		 * }
		 * 
		 * // or use function to return image configuration dynamically
		 * image: function(v, id, i) {
		 *    // Return different images based on value
		 *    if (v > 500) {
		 *       return {
		 *          url: "./high-value.svg",
		 *          width: 40,
		 *          height: 40,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if (v > 100) {
		 *       return {
		 *          url: "./medium-value.svg",
		 *          width: 30,
		 *          height: 30,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if(v < 5) {
		 *       // Return null in case don't want to show image
		 *       return null;
		 *    } else {
		 *       return {
		 *          url: "./low-value.svg",
		 *          width: 20,
		 *          height: 20,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    }
		 * }
		 */
		image?: {
			/**
			 * Image URL path. Can use placeholder `{=ID}` which will be replaced with the data ID.
			 */
			url: string;
			/**
			 * Image width in pixels.
			 */
			width: number;
			/**
			 * Image height in pixels.
			 */
			height: number;
			/**
			 * Image position relative to the label text.
			 */
			pos?: {
				x?: number;
				y?: number;
			};
		} | ((this: Chart, v: number, id: string, i: number) => {
			url: string;
			width: number;
			height: number;
			pos?: {
				x?: number;
				y?: number;
			};
		} | null);
	};

	/**
	 * Enable or disable expanding donut pieces.
	 */
	expand?: boolean | {
		/**
		 * Set expand transition time in ms.
		 */
		duration?: number;

		/**
		 * Set expand rate.
		 */
		rate?: number;
	};

	/**
	 * Set padding between data.
	 */
	padAngle?: number;

	/**
	 * Set starting angle where data draws.
	 */
	startingAngle?: number;

	/**
	 * Set width of donut chart.
	 */
	width?: number;

	/**
	 * Set title of donut chart.
	 */
	title?: string;
}

export interface BulletOptions {
	/**
	 * Set bullet orientation.
	 * When `false` (default), bullets are rendered horizontally (measure grows to the right).
	 * When `true`, bullets are rendered vertically (measure grows upward).
	 */
	rotated?: boolean;

	/**
	 * Set how the measure value is rendered.
	 * - `bar`: render the measure as a solid bar growing from the baseline.
	 * - `dot`: render the measure as a dot marker positioned at the measure value.
	 */
	type?: "bar" | "dot";

	/**
	 * Set the dot radius (in px) used when `type="dot"`.
	 * When `0`, the radius is derived from the bullet thickness, 10px at most.
	 */
	marker?: {
		size?: number;
	};

	/**
	 * Set the qualitative range band thresholds.
	 * - `Array`: shared ascending thresholds applied to every bullet.
	 * - `object`: per-data-id thresholds.
	 * - `Function`: callback returning thresholds per bullet.
	 * When omitted, three bands are generated automatically from the measure/target domain.
	 */
	ranges?: number[] | {[key: string]: number[]} | ((id: string, value: number) => number[]);

	/**
	 * Set the comparative target marker value.
	 * Can be given as a `number` or an `Array` of numbers, an `object` keyed by data id, or a `Function`.
	 * An `Array` draws more than one marker for a bullet. All the markers share the same style.
	 */
	target?:
		| number
		| number[]
		| {[key: string]: number | number[]}
		| ((id: string, value: number) => number | number[]);

	/**
	 * Set the thickness of the measure and the length of the target marker.
	 */
	width?: {
		/**
		 * Set the measure thickness as a ratio (0~1) of the bullet band.
		 */
		ratio?: number;

		/**
		 * Set the target marker length.
		 */
		target?: {
			/**
			 * Set the target marker length as a ratio (0~1) of the bullet band.
			 * @default 0.6
			 */
			ratio?: number;
		};
	};

	/**
	 * Set the qualitative range band colors.
	 * - `Array`: color strings ordered from the smallest to the largest band.
	 * - `Function`: callback returning a color per band.
	 * When omitted, the grayscale of the theme is used. Its lightness is set by the CSS variables
	 * `--bb-bullet-range-min` and `--bb-bullet-range-max` of `.bb-chart-bullets`.
	 */
	range?: {
		colors?: string[] | ((index: number, length: number) => string);
	};

	/**
	 * Set the padding (in px) between each bullet band.
	 */
	padding?: number;

	/**
	 * Set the quantitative scale axis drawn under (beside, when rotated) each bullet.
	 */
	axis?: {
		/**
		 * Show or hide the axis.
		 * @default true
		 */
		show?: boolean;

		/**
		 * Set the min value of the scale of every bullet.
		 * When not given, the scale of each bullet is calculated from its values and ranges.
		 * Set both `min` and `max` to make the bullets share the same scale.
		 */
		min?: number;

		/**
		 * Set the max value of the scale of every bullet. See `min`.
		 */
		max?: number;

		tick?: {
			/**
			 * Set the approximate number of the ticks.
			 */
			count?: number;

			/**
			 * Set the values of the ticks. It takes precedence over `count`.
			 */
			values?: number[];

			/**
			 * Set the format of the tick labels.
			 */
			format?: (value: number) => string | number;
		};
	};

	/**
	 * Set the title of each bullet. It is drawn on the left of the bullet (under the column, when rotated).
	 */
	title?: {
		/**
		 * Show or hide the title.
		 * @default false
		 */
		show?: boolean;

		/**
		 * Set the text of the title. By default it is the data name, or the data id.
		 * Can be given as an `object` keyed by data id, or a `Function`.
		 */
		text?: {[key: string]: string} | ((id: string, value: number) => string);
	};

	/**
	 * Set the measure value label.
	 * The label is a data label: it is drawn when `data.labels` is set.
	 */
	label?: {
		/**
		 * Show or hide the measure value label.
		 * @default true
		 */
		show?: boolean;

		/**
		 * Set a formatter for the measure value label.
		 * Takes precedence over `data.labels.format`.
		 */
		format?: (value: number, id: string) => string | number;
	};
}

export interface FunnelOptions {
	neck?: {
		/**
		 * Set funnel neck width.
		 */
		width?: number | {
			ratio: number
		};

		/**
		 * Set funnel neck height.
		 */
		height?: number | {
			ratio: number
		};
	};

	/**
	 * Set funnel direction rotated.
	 * When set to `true`, the funnel will be rendered horizontally (left to right) instead of vertically (top to bottom).
	 */
	rotated?: boolean;

	/**
	 * Enable spline (curved) edges for the funnel.
	 */
	spline?: boolean;
}

export interface GaugeOptions {
	/**
	 * Set background color. (The `.bb-chart-arcs-background` element)
	 */
	background?: string;

	/**
	 * Whether this should be displayed
	 * as a full circle instead of a
	 * half circle.
	 */
	fullCircle?: boolean;

	label?: {
		/**
		 * Show or hide label on gauge.
		 */
		show?: boolean;

		/**
		 * Set formatter for the label on gauge.
		 */
		format?(this: Chart, value: any, ratio: number, id: string): string;

		/**
		 * Set customized min/max label text.
		 */
		extents?(this: Chart, value: number, isMax: boolean): string | number;

		/**
		 * Set ratio of labels position.
		 */
		ratio?: ((this: Chart, d: DataItem, radius: number, h: number) => void) | number

		/**
		 * Set threshold ratio to show/hide labels.
		 */
		threshold?: number;

		/**
		 * Enable label with lines (displayed outside with connector lines).
		 * - `true`: Enable label with lines with default settings
		 * - `false`: Labels are displayed inside the gauge (default behavior)
		 * - `LabelLineOptions`: Enable with custom settings
		 * - **NOTE:** Not available for multi gauge type.
		 */
		line?: boolean | LabelLineOptions;

		/**
		 * Set image to be displayed next to the label text.
		 * @example
		 * image: {
		 *    url: "./sample.svg",
		 *    // use placeholder to dynamically set image URL based on data ID
		 *    url: "./images/{=ID}.svg",  // will be replaced to "./images/data1.svg", "./images/data2.svg", etc.
		 *    width: 35,
		 *    height: 35,
		 *    pos: {
		 *       x: 0,
		 *       y: 0
		 *    }
		 * }
		 * 
		 * // or use function to return image configuration dynamically
		 * image: function(v, id, i) {
		 *    // Return different images based on value
		 *    if (v > 500) {
		 *       return {
		 *          url: "./high-value.svg",
		 *          width: 40,
		 *          height: 40,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if (v > 100) {
		 *       return {
		 *          url: "./medium-value.svg",
		 *          width: 30,
		 *          height: 30,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if(v < 5) {
		 *       // Return null in case don't want to show image
		 *       return null;
		 *    } else {
		 *       return {
		 *          url: "./low-value.svg",
		 *          width: 20,
		 *          height: 20,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    }
		 * }
		 */
		image?: {
			/**
			 * Image URL path. Can use placeholder `{=ID}` which will be replaced with the data ID.
			 */
			url: string;
			/**
			 * Image width in pixels.
			 */
			width: number;
			/**
			 * Image height in pixels.
			 */
			height: number;
			/**
			 * Image position relative to the label text.
			 */
			pos?: {
				x?: number;
				y?: number;
			};
		} | ((this: Chart, v: number, id: string, i: number) => {
			url: string;
			width: number;
			height: number;
			pos?: {
				x?: number;
				y?: number;
			};
		} | null);
	};

	/**
	 * Enable or disable expanding gauge pieces.
	 */
	expand?: boolean | {
		/**
		 * Set expand transition time in ms.
		 */
		duration?: number;

		/**
		 * Set expand rate.
		 */
		rate?: number;
	};

	/**
	 * Set type of the gauge.
	 */
	type?: GaugeTypes;

	/**
	 * Enforce to given min/max value.
	 * **Note:** Only works for single data series.
	 * 	- When `gauge.min=50` and given value is `30`, gauge will render as empty value.
	 * 	- When `gauge.max=100` and given value is `120`, gauge will render till 100, not surpassing max value.
	 */
	enforceMinMax?: boolean;

	/**
	 * Set min value of the gauge.
	 */
	min?: number;

	/**
	 * Set max value of the gauge.
	 */
	max?: number;

	/**
	 * Set starting angle where data draws.
	 */
	startingAngle?: number;

	/**
	 * Set title of gauge chart. Use `\n` character to enter line break.
	 */
	title?: string;

	/**
	 * Set units of the gauge.
	 */
	units?: string;

	/**
	 * Set width of gauge chart.
	 */
	width?: number;

	/**
	 * Set minimal width of gauge arcs until the innerRadius disappears.
	 */
	arcs?: {
		minWidth?: number;
	};

	/**
	 * Set the length of the arc to be drawn in percent from -100 to 100.
	 * Negative value will draw the arc **counterclockwise**.
	 */
	arcLength?: number;
}

export interface LineOptions {
	/**
	 * Set if null data point will be connected or not.
	 * If true set, the region of null data will be connected without any data point.
	 * If false set, the region of null data will not be connected and get empty.
	 */
	connectNull?: boolean;

	/**
	 * Change step type for step chart.
	 * 'step', 'step-before' and 'step-after' can be used.
	 */
	step?: {
		type?: "step" | "step-before" | "step-after";
	};

	/**
	 * Set if min or max value will be 0 on line chart.
	 */
	zerobased?: boolean;

	/**
	 * If set, used to set a css class on each line.
	 */
	classes?: string[];

	/**
	 * Set to false to not draw points on linecharts. Or pass an array of line ids to draw points for.
	 */
	point?: boolean | string[];
}

export interface PieOptions {
	label?: {
		/**
		 * Show or hide label on each pie piece.
		 */
		show?: boolean;

		/**
		 * Set threshold ratio to show/hide labels.
		 */
		threshold?: number;

		/**
		 * Set formatter for the label on each pie piece.
		 */
		format?(this: Chart, value: number, ratio: number, id: string): string;

		/**
		 * Set ratio of labels position.
		 */
		ratio?: ((this: Chart, d: DataItem, radius: number, h: number) => void) | number;

		/**
		 * Enable label with lines (displayed outside with connector lines).
		 * - `true`: Enable label with lines with default settings
		 * - `false`: Labels are displayed inside the pie slices (default behavior)
		 * - `LabelLineOptions`: Enable with custom settings
		 */
		line?: boolean | LabelLineOptions;

		/**
		 * Set image to be displayed next to the label text.
		 * @example
		 * image: {
		 *    url: "./sample.svg",
		 *    // use placeholder to dynamically set image URL based on data ID
		 *    url: "./images/{=ID}.svg",  // will be replaced to "./images/data1.svg", "./images/data2.svg", etc.
		 *    width: 35,
		 *    height: 35,
		 *    pos: {
		 *       x: 0,
		 *       y: 0
		 *    }
		 * }
		 * 
		 * // or use function to return image configuration dynamically
		 * image: function(v, id, i) {
		 *    // Return different images based on value
		 *    if (v > 500) {
		 *       return {
		 *          url: "./high-value.svg",
		 *          width: 40,
		 *          height: 40,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if (v > 100) {
		 *       return {
		 *          url: "./medium-value.svg",
		 *          width: 30,
		 *          height: 30,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if(v < 5) {
		 *       // Return null in case don't want to show image
		 *       return null;
		 *    } else {
		 *       return {
		 *          url: "./low-value.svg",
		 *          width: 20,
		 *          height: 20,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    }
		 * }
		 */
		image?: {
			/**
			 * Image URL path. Can use placeholder `{=ID}` which will be replaced with the data ID.
			 */
			url: string;
			/**
			 * Image width in pixels.
			 */
			width: number;
			/**
			 * Image height in pixels.
			 */
			height: number;
			/**
			 * Image position relative to the label text.
			 */
			pos?: {
				x?: number;
				y?: number;
			};
		} | ((this: Chart, v: number, id: string, i: number) => {
			url: string;
			width: number;
			height: number;
			pos?: {
				x?: number;
				y?: number;
			};
		} | null);
	};

	/**
	 * Enable or disable expanding pie pieces.
	 */
	expand?: boolean | {
		/**
		 * Set expand transition time in ms.
		 */
		duration?: number;

		/**
		 * Set expand rate.
		 */
		rate?: number;
	};

	/**
	 * Sets the inner radius of pie arc.
	 */
	innerRadius?: number | {
		[key: string]: number
	};

	/**
	 * Sets the outer radius of pie arc.
	 */
	outerRadius?: number | {
		[key: string]: number
	};

	/**
	 * Set padding between data.
	 */
	padAngle?: number;

	/**
	 * Sets the gap between pie arcs.
	 */
	padding?: number;

	/**
	 * Set starting angle where data draws.
	 */
	startingAngle?: number;
}

export interface PolarOptions {
	label?: {
		/**
		 * Show or hide label on each polar piece.
		 */
		show?: boolean;

		/**
		 * Set threshold ratio to show/hide labels.
		 */
		threshold?: number;

		/**
		 * Set formatter for the label on each polar piece.
		 */
		format?(this: Chart, value: number, ratio: number, id: string): string;

		/**
		 * Set ratio of labels position.
		 */
		ratio?: ((this: Chart, d: DataItem, radius: number, h: number) => void) | number;

		/**
		 * Enable label with lines (displayed outside with connector lines).
		 * - `true`: Enable label with lines with default settings
		 * - `false`: Labels are displayed inside the polar slices (default behavior)
		 * - `LabelLineOptions`: Enable with custom settings
		 */
		line?: boolean | LabelLineOptions;

		/**
		 * Set image to be displayed next to the label text.
		 * @example
		 * image: {
		 *    url: "./sample.svg",
		 *    // use placeholder to dynamically set image URL based on data ID
		 *    url: "./images/{=ID}.svg",  // will be replaced to "./images/data1.svg", "./images/data2.svg", etc.
		 *    width: 35,
		 *    height: 35,
		 *    pos: {
		 *       x: 0,
		 *       y: 0
		 *    }
		 * }
		 * 
		 * // or use function to return image configuration dynamically
		 * image: function(v, id, i) {
		 *    // Return different images based on value
		 *    if (v > 500) {
		 *       return {
		 *          url: "./high-value.svg",
		 *          width: 40,
		 *          height: 40,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if (v > 100) {
		 *       return {
		 *          url: "./medium-value.svg",
		 *          width: 30,
		 *          height: 30,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    } else if(v < 5) {
		 *       // Return null in case don't want to show image
		 *       return null;
		 *    } else {
		 *       return {
		 *          url: "./low-value.svg",
		 *          width: 20,
		 *          height: 20,
		 *          pos: { x: 0, y: 0 }
		 *       };
		 *    }
		 * }
		 */
		image?: {
			/**
			 * Image URL path. Can use placeholder `{=ID}` which will be replaced with the data ID.
			 */
			url: string;
			/**
			 * Image width in pixels.
			 */
			width: number;
			/**
			 * Image height in pixels.
			 */
			height: number;
			/**
			 * Image position relative to the label text.
			 */
			pos?: {
				x?: number;
				y?: number;
			};
		} | ((this: Chart, v: number, id: string, i: number) => {
			url: string;
			width: number;
			height: number;
			pos?: {
				x?: number;
				y?: number;
			};
		} | null);
	};
	level?: {
		/**
		 * Set the level depth.
		 */
		depth?: number;

		/**
		 * Set level max value.
		 */
		max?: number;

		/**
		 * Show or hide level.
		 */
		show?: boolean;

		text?: {
			/**
			 * Set label text's background color.
			 */
			backgroundColor?: string;

			/**
			 * Set format function for the level value.
			 */
			format?: (this: Chart, x: string) => string;

			/**
			 * Show or hide level text.
			 */
			show?: boolean;
		}
	};

	/**
	 * Set padding between data.
	 */
	padAngle?: number;

	/**
	 * Sets the gap between pie arcs.
	 */
	padding?: number;

	/**
	 * Set starting angle where data draws.
	 */
	startAngle?: number;
}

export interface HeatmapCellData {
	id: string;
	x: string;
	index: number;
	value: number | null;
	name: string;
}

export interface HeatmapOptions {
	color?: {
		/**
		 * The colors from the min to the max value (two or more).
		 */
		range?: string[];

		/**
		 * The colors by the ranges of the values, instead of a color range spread on the values.
		 * The first range that has the value is used. A value in no range is of `none`.
		 */
		ranges?: {from?: number; to?: number; color: string; name?: string}[];

		/**
		 * The value of the first color. When it isn't set, the min value of the data is used.
		 */
		min?: number;

		/**
		 * The value of the last color. When it isn't set, the max value of the data is used.
		 */
		max?: number;

		/**
		 * The color of a cell without a value. Set `null` to draw nothing there.
		 */
		none?: string | null;
	};

	cell?: {
		/**
		 * The ratio of the width to the height of the cells: 1 makes them squares.
		 * The chart is as high as the cells need, from its width. When `size.height` is set, the cells are the biggest of the ratio that fit in it. When it isn't set, the cells fill the chart.
		 */
		ratio?: number;

		/**
		 * The gap between the cells in pixels.
		 */
		padding?: number;

		/**
		 * The radius of the corners of the cells in pixels.
		 */
		radius?: number;

		border?: {
			/**
			 * The width of the border of the cells in pixels.
			 */
			width?: number;

			/**
			 * The color of the border of the cells.
			 */
			color?: string;
		};
	};

	label?: {
		/**
		 * Show the values in the cells.
		 */
		show?: boolean;

		/**
		 * Set the formatter of the values in the cells.
		 */
		format?: (this: Chart, value: number, x: string, id: string) => string;

		/**
		 * The color of the values. When it isn't set, black or white is used to read on the cell.
		 */
		color?: string;
	};

	axis?: {
		x?: {
			/**
			 * Show the names of the columns.
			 */
			show?: boolean;

			/**
			 * The position of the names of the columns.
			 */
			position?: "bottom" | "top";
		};

		y?: {
			/**
			 * Show the names of the rows.
			 */
			show?: boolean;
		};
	};

	colorbar?: {
		/**
		 * Show the color bar, with the min and the max value.
		 */
		show?: boolean;

		/**
		 * The position of the color bar: right (vertical), bottom or top (horizontal).
		 */
		position?: "right" | "bottom" | "top";

		/**
		 * Set the formatter of the values of the color bar.
		 */
		format?: (this: Chart, value: number) => string;
	};
}

export interface SankeyNodeData {
	id: string;
	index: number;
	value: number;
	name: string;
}

export interface SankeyOptions {
	/**
	 * Make the flow go down instead of to the right.
	 */
	rotated?: boolean;

	node?: {
		/**
		 * The thickness of the nodes along the flow in pixels.
		 */
		width?: number;

		/**
		 * The space between the nodes of a step in pixels.
		 */
		padding?: number;

		/**
		 * How the nodes are placed in the columns.
		 */
		align?: "justify" | "left" | "right" | "center";

		/**
		 * The order of the nodes in a step.
		 * - auto: the layout orders them, to have less crossing links
		 * - data: the order the nodes appear in the data
		 * - asc, desc: by the value of the nodes
		 * - function: a comparator of the data of two nodes
		 */
		sort?: "auto" | "data" | "asc" | "desc" | ((this: Chart, a: SankeyNodeData, b: SankeyNodeData) => number);

		border?: {
			/**
			 * The width of the border of the nodes in pixels.
			 */
			width?: number;

			/**
			 * The color of the border of the nodes.
			 */
			color?: string;
		};
	};

	link?: {
		/**
		 * The color of the links.
		 * - source: the color of the source node
		 * - target: the color of the target node
		 * - gradient: a gradient from the color of the source node to the color of the target node
		 */
		color?: "source" | "target" | "gradient";

		/**
		 * The opacity of the links, from 0 to 1. When it isn't set, the opacity is of the stylesheet.
		 */
		opacity?: number;
	};

	/**
	 * The number of the passes to place the nodes vertically.
	 */
	iterations?: number;

	label?: {
		/**
		 * Show the names of the nodes.
		 */
		show?: boolean;

		/**
		 * Set the formatter of the node names.
		 */
		format?: (this: Chart, name: string, value: number, id: string) => string;
	};
}

export interface RadarOptions {
	axis?: {
		/**
		 * The max value of axis. If not given, it'll take the max value from the given data.
		 */
		max?: number;

		line?: {
			/**
			 * Show or hide axis line.
			 */
			show?: boolean;
		};

		text?: {
			position?: {
				/**
				 * x coordinate position, relative the original
				 */
				x?: number;

				/**
				 * y coordinate position, relative the original
				 */
				y?: number;
			};

			/**
			 * Show or hide axis text.
			 */
			show?: boolean;
		};
	};

	direction?: {
		/**
		 * Set the direction to be drawn.
		 */
		clockwise?: boolean;
	};

	level?: {
		/**
		 * Set the level depth.
		 */
		depth?: number;

		/**
		 * Show or hide level.
		 */
		show?: boolean;

		text?: {
			/**
			 * Set format function for the level value.
			 */
			format?: (this: Chart, x: string) => string;

			/**
			 * Show or hide level text.
			 */
			show?: boolean;
		};
	};

	size?: {
		/**
		 * Set size ratio.
		 */
		ratio?: number;
	};
}

export interface ScatterOptions {
	/**
	 * Set if min or max value will be 0 on scatter chart.
	 */
	zerobased?: boolean;
}

export interface SplineOptions {
	interpolation?: {
		/**
		 * Set custom spline interpolation
		 */
		type?: "basis"
		| "basis-open"
		| "bundle"
		| "cardinal"
		| "cardinal-closed"
		| "cardinal-open"
		| "catmull-rom"
		| "catmull-rom-closed"
		| "catmull-rom-open"
		| "monotone-x"
		| "monotone-y"
		| "natural"
		| "linear-closed"
		| "linear"
		| "step"
		| "step-after"
		| "step-before"
	};
}

export interface LinearGradientOptions {
	/**
	 * x1, x2 attributes
	 */
	x?: [number, number];

	/**
	 * y1, y2 attributes
	 */
	y?: [number, number];

	/**
	 * The ramp of colors to use on a gradient
	 *
	 * offset, stop-color, stop-opacity
	 * - setting 'null' for stop-color, will set its original data color
	 * - setting 'function' for stop-color, will pass data id as argument. It should return color string or null value
	 */
	stops?: Array<[number, string | null | ((this: Chart, id: string) => string), number]>;
}

export interface RadialGradientOptions {
	/**
	 * cx attribute
	 */
	cx?: number;

	/**
	 * cy attribute
	 */
	cy?: number;

	/**
	 * r attribute
	 */
	r?: number;

	/**
	 * The ramp of colors to use on a gradient
	 *
	 * offset, stop-color, stop-opacity
	 * - setting 'null' for stop-color, will set its original data color
	 * - setting 'function' for stop-color, will pass data id as argument. It should return color string or null value
	 */
	stops?: Array<[number, string | null | ((this: Chart, id: string) => string), number]>;
}

export interface TreemapOptions {
	/**
	 * Treemap tile type
	 * - **Available tile type values:**
	 *  - binary (d3.treemapBinary)
	 *  - dice (d3.treemapDice)
	 * 	- slice (d3.treemapSlice)
	 * 	- sliceDice (d3.treemapSliceDice)
	 * 	- squrify (d3.treemapSquarify)
	 * 	- resquarify (d3.treemapResquarify)
	 */
	tile?: string;

	label?: {
		/**
		 * Show or hide label text.
		 */
		show?: boolean;

		/**
		 * Set formatter for the label.
		 */
		format?: (this: Chart, value: number, ratio: number, id: string, size: {width: number, height: number}) => string;

		/**
		 * Set threshold ratio to show/hide labels.
		 */
		threshold?: number
	};
}
