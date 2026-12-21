/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.0
*/
// src/config/Options/shape/boxplot.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
/**
* boxplot config options
*/
var boxplot_default = {
	/**
	* Set boxplot options
	* - **NOTE:**
	*   - Each data value is the five-number summary: `[min, q1, median, q3, max]`. The list can have
	*     the outliers (array) and the mean (number) after them: `[min, q1, median, q3, max, [outliers], mean]`.
	*   - Each data value can be an object of the pre-computed values instead:
	*     `{min, p25, median, p75, p95, max, mean, outliers}`. `q1` and `q3` are the aliases of `p25` and `p75`.
	*     `min`, `p25`, `median` and `p75` are required, and `max` is required unless `boxplot.max.show` is false.
	*     `p95` is drawn as a tick across the upper whisker. The object form is not affected by `boxplot.samples`.
	*   - When `boxplot.samples` is set, each data value is the list of the samples instead, and the
	*     chart calculates the quartiles (linear interpolation, the default method of Plotly), the whiskers,
	*     the outliers and the mean from it.
	*   - The color of the box is the color of the data (`data.colors`, `color.pattern`). The stroke and
	*     the opacity of the parts are set by CSS (`.bb-boxplot-box`, `.bb-boxplot-median`, `.bb-boxplot-whisker`,
	*     `.bb-boxplot-outlier`, `.bb-boxplot-mean`, `.bb-boxplot-percentile`), or by the canvas theme when the chart is rendered on canvas.
	*   - The data labels and the subchart are not supported.
	* @name boxplot
	* @memberof Options
	* @type {object}
	* @property {object} boxplot Boxplot object
	* @property {boolean} [boxplot.samples=false] Set true to give the samples as the data value, instead of the five-number summary.
	* @property {number} [boxplot.width] Change the width.
	* @property {number} [boxplot.width.ratio=0.6] Change the width by ratio.
	* @property {number} [boxplot.width.max] The maximum width value for ratio.
	* @property {number} [boxplot.width.dataname] Change the width for indicated dataset only.
	* @property {number} [boxplot.width.dataname.ratio=0.6] Change the width of the dataset by ratio.
	* @property {number} [boxplot.width.dataname.max] The maximum width value for ratio.
	* @property {number} [boxplot.whisker.width=0.5] Set the width of the cap at the end of the whiskers, by the ratio of the width of the box. 0 hides the caps.
	* @property {number} [boxplot.whisker.iqr=1.5] Set how far the whiskers reach, by the multiple of the interquartile range. A sample out of it is an outlier. Applied when `boxplot.samples` is set.
	* @property {boolean} [boxplot.outlier.show=true] Show the outliers.
	* @property {number} [boxplot.outlier.r=3] Set the radius of the outliers.
	* @property {boolean} [boxplot.mean.show=false] Show the mean.
	* @property {number} [boxplot.mean.r=4] Set the size of the mean marker.
	* @property {boolean} [boxplot.max.show=true] Show the max. When false, the upper whisker ends at the 95th percentile (or at q3 when there is no 95th percentile), and the max is left out of the tooltip and the domain of y. The whisker still ends at the 95th percentile when `boxplot.percentile.show` is false.
	* @property {boolean} [boxplot.percentile.show=true] Show the tick and the tooltip row of the 95th percentile (`p95`) of the object form of the value. It doesn't change where the upper whisker ends.
	* @property {number} [boxplot.percentile.width=0.5] Set the width of the tick of the 95th percentile, by the ratio of the width of the box.
	* @property {string} [boxplot.percentile.label="95th"] Set the name of the 95th percentile in the tooltip.
	* @see [Demo](https://naver.github.io/billboard.js/demo/#Chart.BoxplotChart)
	* @example
	*  data: {
	*      columns: [
	*          // min, q1, median, q3, max
	*          ["data1", [1, 3, 5, 7, 9], [2, 4, 6, 8, 10]],
	*
	*          // with the outliers and the mean: min, q1, median, q3, max, [outliers], mean
	*          ["data2", [1, 3, 5, 7, 9, [14, 15], 5.5], [2, 4, 6, 8, 10, [], 6.1]],
	*
	*          // the pre-computed values, with the 95th percentile
	*          ["data3", {min: 1, p25: 3, median: 5, p75: 7, p95: 8.5, max: 9}]
	*      ],
	*      type: "boxplot"
	*  },
	*  boxplot: {
	*      // give the samples, and get the quartiles calculated
	*      samples: false,
	*
	*      width: 10,
	*
	*      // or
	*      width: {
	*         	ratio: 0.2,
	*         	max: 20
	*      },
	*
	*      // or specify width per dataset
	*      width: {
	*         	data1: 20,
	*         	data2: {
	*         	    ratio: 0.2,
	*         		max: 20
	*         	}
	*      },
	*
	*      whisker: {
	*          width: 0.5,
	*          iqr: 1.5
	*      },
	*      outlier: {
	*          show: true,
	*          r: 3
	*      },
	*      mean: {
	*          show: false,
	*          r: 4
	*      },
	*
	*      // hide the max: the upper whisker ends at the 95th percentile
	*      max: {
	*          show: false
	*      },
	*      percentile: {
	*          show: true,
	*          width: 0.5,
	*          label: "95th"
	*      }
	*  }
	*/
	boxplot_samples: false,
	boxplot_width: void 0,
	boxplot_width_ratio: .6,
	boxplot_width_max: void 0,
	boxplot_whisker_width: .5,
	boxplot_whisker_iqr: 1.5,
	boxplot_outlier_show: true,
	boxplot_outlier_r: 3,
	boxplot_mean_show: false,
	boxplot_mean_r: 4,
	boxplot_max_show: true,
	boxplot_percentile_show: true,
	boxplot_percentile_width: .5,
	boxplot_percentile_label: "95th"
};
export { boxplot_default as default };
