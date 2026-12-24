/**
 * Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 */
/* eslint-disable */
import {afterEach, beforeAll, beforeEach, describe, expect, it} from "vitest";
import sinon from "sinon";
import {select as d3Select} from "d3-selection";
import {active as d3Active} from "d3-transition";
import util from "../assets/util";
import {$AXIS, $BAR, $GAUGE} from "../../src/config/classes";
import bb from "../../src";

describe("API chart", () => {
	let chart;
	let args: any = {
		data: {
			columns: [
				["data1", 30, 200, 100, 400],
				["data2", 500, 800, 500, 2000]
			]
		},
		transition: {
			duration: 0
		}
	};

	beforeEach(() => {
		chart = util.generate(args);
	});

	describe("flush()", () => {
		it("should be flushed correctly", () => {
			const svg = d3Select(chart.$.main.node().parentNode);
			const width = +svg.attr("width");

			svg.attr("width", 100);
			chart.flush();

			expect(+svg.attr("width")).to.be.equal(width);
		});
	});

	describe("groups()", () => {
		it("set options ", () => {
			args.data.type = "bar";
		});

		it("should not have any group set", () => {
			expect(chart.groups().length).to.be.equal(0);
		});

		it("should update groups correctly", function() {
			const main = chart.$.main;
			const path = main.select(`.${$BAR.bars}-data1 path`);
			const barWidth = util.getBBox(path).width;

			// when
			chart.groups([
				["data1", "data2"]
			]);

			// check for the groups data set
			expect(chart.groups()[0].length).to.be.equal(chart.data().length);

			// check for the bars were stacked
			expect(util.getBBox(path).width).to.be.closeTo(barWidth * 2, 1);
		});
	});

	describe("resize()", () => {
		it("should resize correctly", () => {
			const newSize = {width: 1200, height: 1400};

			chart.resize(newSize);

			expect(chart.internal.getCurrentWidth()).to.be.equal(newSize.width);
			expect(chart.internal.getCurrentHeight()).to.be.equal(newSize.height);
		});

		it("set options resize.auto=false", () => {
			args.resize = {
				auto: false
			}
		});

		it("event <rect> element should resize", () => {
			const {eventRect} = chart.internal.$el;
			const height = +eventRect.attr("height");

			// when
			chart.resize({height:600});

			expect(+eventRect.attr("height")).to.be.above(height);
		});

		it("updating event rect during resize state", () => {
			// force resizing state
			chart.internal.state.resizing = true;

			expect(
				chart.internal.updateEventRect()
			).to.not.throw;
		});
	});

	describe("destroy()", () => {
		it("should be destroyed", () => {
			chart.destroy();

			expect(d3Select("#chart svg").empty()).to.be.true;
			
			// all methods should be ressetted
			Object.keys(chart).forEach(key => {
				expect(chart[key]()).to.be.undefined;
				expect(/^\(\)\s?=\>\s?\{/.test(chart[key].toString())).to.be.true;
			});

			// @ts-ignore
			expect(bb.instance.indexOf(chart) === -1).to.be.true;

			const el = <HTMLDivElement>document.getElementById("chart");

			// should revert removing className and styles
			expect(el.classList.contains("bb")).to.be.false;
			expect(el.style.position).to.be.equal("");
		});

		it("should be destroyed without throwing error", () => new Promise(done => {
			chart = util.generate({
				data: {
					columns: [["data1", 50, 20]]
				}
			});

			setTimeout(() => {
				chart.load({
					columns: [["data1", 100, 150]],
					unload: ["data1"]
				});

				chart.destroy();
				setTimeout(done, 500);
			}, 350);
		}));

		it("should not throw error when already destroyed", () => {
			chart.destroy();
			chart.destroy();
		});

		it("should interrupt an active donut unload when destroyed", async () => {
			chart = util.generate({
				data: {
					columns: [["data1", 50], ["data2", 20]],
					type: "donut"
				},
				transition: {duration: 600}
			});
			const target = chart.internal.$el.svg.select(".bb-target-data1").node();

			chart.unload({ids: ["data1"]});
			await expect.poll(() => d3Active(target)).not.toBeNull();

			chart.destroy();

			expect(d3Active(target)).toBeNull();
		});

		it("events should be unbound on destroy", () => {
			const {internal} = chart;
			const {$el: {eventRect}} = internal;

			// all bound events are removed
			chart.internal.unbindAllEvents();

			["mouseover", "mousemove", "mouseout"].forEach(event => {
				expect(eventRect.on(event)).to.be.undefined;
			});

			chart.destroy();
		});

		describe("before asynchronous work is done", () => {
			const url = "/test/assets/data/test.json";
			const errors: string[] = [];
			const onError = e => {
				errors.push(e.message ?? e.reason?.message);
				e.preventDefault();
			};
			const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
			// resolves once the response has been handled, however long it takes to arrive
			const waitResponse = (request: () => void) => {
				const send = sinon.spy(XMLHttpRequest.prototype, "send");

				request();
				send.restore();

				return new Promise(resolve => {
					send.firstCall.thisValue.addEventListener("loadend", resolve);
				});
			};

			beforeEach(() => {
				errors.length = 0;
				window.addEventListener("error", onError);
				window.addEventListener("unhandledrejection", onError);
			});

			afterEach(() => {
				window.removeEventListener("error", onError);
				window.removeEventListener("unhandledrejection", onError);
			});

			it("shouldn't throw when the 'data.url' response arrives", async () => {
				await waitResponse(() => {
					chart = util.generate({data: {url, mimeType: "json"}});
					chart.destroy();
				});

				expect(errors).to.be.deep.equal([]);
			});

			it("shouldn't throw when the '.load({url})' response arrives", async () => {
				await waitResponse(() => {
					chart.load({url, mimeType: "json"});
					chart.destroy();
				});

				expect(errors).to.be.deep.equal([]);
			});

			it("shouldn't throw when the hidden element is shown", async () => {
				chart.destroy();

				const el = <HTMLDivElement>document.getElementById("chart");

				el.style.display = "none";
				chart = util.generate({
					data: {columns: [["data1", 10, 20]]}
				});
				chart.destroy();
				el.style.display = "block";

				await wait(100);

				expect(errors).to.be.deep.equal([]);
			});

			it("shouldn't throw when a visible lazy chart is destroyed", async () => {
				chart.destroy();

				chart = util.generate({
					data: {columns: [["data1", 10, 20]]},
					render: {lazy: true}
				});
				chart.destroy();

				await wait(100);

				expect(errors).to.be.deep.equal([]);
			});

			it("shouldn't throw when the worker result arrives", async () => {
				const columns = [["data1", 10, 20]];
				const boost = {useWorker: true};

				// the chart of beforeEach() stays: the shared worker is terminated with the last one
				[
					{columns},
					{rows: [["data1"], [10], [20]]},
					{json: [{data1: 10}, {data1: 20}], keys: {value: ["data1"]}}
				].forEach(data => util.generate({data, boost}).destroy());

				// the worker answers in order: once this chart is rendered, the results
				// for the destroyed ones have arrived
				await new Promise(resolve => {
					chart = util.generate({data: {columns}, boost, onafterinit: resolve});
				});
				await wait(100);

				expect(errors).to.be.deep.equal([]);
			});

			it("shouldn't initialize the destroyed chart when the response arrives", async () => {
				const oninit = sinon.spy();
				const onafterinit = sinon.spy();
				let destroyed;

				await waitResponse(() => {
					destroyed = util.generate({data: {url, mimeType: "json"}, oninit, onafterinit});
					destroyed.destroy();
				});

				expect(oninit.called).to.be.false;
				expect(onafterinit.called).to.be.false;
				expect(bb.instance.indexOf(destroyed)).to.be.equal(-1);
				expect(errors).to.be.deep.equal([]);
			});

			it("shouldn't draw the destroyed chart into a chart created on the same element", async () => {
				let renewed;

				chart.destroy();

				await waitResponse(() => {
					util.generate({data: {url, mimeType: "json"}}).destroy();
					renewed = util.generate({data: {columns: [["renewed", 10, 20]]}});
				});

				chart = renewed;

				expect(chart.data().map(v => v.id)).to.be.deep.equal(["renewed"]);
				expect(document.querySelectorAll("#chart svg").length).to.be.equal(1);
				expect(errors).to.be.deep.equal([]);
			});

			it("shouldn't throw when the '.flow()' worker result arrives", async () => {
				const columns = [["data1", 10, 20]];
				const boost = {useWorker: true};
				const flowing = await new Promise<any>(resolve => {
					const c = util.generate({data: {columns}, boost, onafterinit: () => resolve(c)});
				});

				flowing.flow({columns: [["data1", 30]]});
				flowing.destroy();

				// the worker answers in order: once this conversion is done, the flow result has arrived
				await new Promise(resolve => {
					chart = util.generate({data: {columns}, boost, onafterinit: resolve});
				});
				await wait(100);

				expect(errors).to.be.deep.equal([]);
			});
		});
	});

	describe("config()", () => {
		beforeAll(() => {
			args = {
				data: {
					columns: [
						["data", 91.4]
					],
					type: "gauge"
				},
				gauge: {
					max: 1000
				}
			};
		});

		it("check for the getter/setter functionality", () => {
			let expected;
			let max;

			// check for getter
			expected = 1000;
			max = +chart.config("gauge.max");
			expect(max).to.be.equal(expected);

			// check for setter
			expected = 50;
			max = +chart.config("gauge.max", expected);
			expect(max).to.be.equal(expected);

			expected = null;
			max = chart.config("gauge.max", expected);
			expect(max).to.be.equal(expected);

			// check for the setter and redraw
			expected = 100;
			max = +chart.config("gauge.max", expected, true);

			expect(max).to.be.equal(expected);
			expect(+chart.$.arc.select(`.${$GAUGE.chartArcsGaugeMax}`).text()).to.be.equal(expected);
		});

		it("set options", () => {
			args = {
				data: {
					columns: [
							["data1", 30, 20, 50, 40, 60]
					]
				},
				axis: {
					y: {
						tick: {
							count: 3
						}
					}
				}
			};
		});

		it("check for the axis config update", () => {
			const axisYTick = chart.$.main.selectAll(`.${$AXIS.axisY} .tick`);
			const expected: {[key: string]: number}[] = [];

			// axis y tick is outer
			axisYTick.each(function() {
				const line = this.querySelector("line");
				const text = this.querySelector("text");
				const tspan = text.querySelector("tspan");

				expected.push({
					line: +line.getAttribute("x2"),
					text: +text.getAttribute("x"),
					tspan: +tspan.getAttribute("x")
				});

				expect(text.style.textAnchor).to.be.equal("end");
			});

			// when
			chart.config("axis.y.inner", true, true);

			// axis y tick is inner
			axisYTick.each(function(d, i) {
				const line = this.querySelector("line");
				const text = this.querySelector("text");
				const tspan = text.querySelector("tspan");

				expect(+line.getAttribute("x2")).to.be.equal(Math.abs(expected[i].line));
				expect(+text.getAttribute("x")).to.be.equal(Math.abs(expected[i].text));
				expect(text.style.textAnchor).to.be.equal("start");
				expect(+tspan.getAttribute("x")).to.be.equal(Math.abs(expected[i].tspan));
			});
		});

		it("should return generation options object.", () => {
			expect(args).to.be.deep.equal(chart.config());
		});

		it("should data.color applied", () => new Promise(done => {
			const color = "rgb(255, 0, 0)";

			chart.config("data.color", function (c, d) {
			      return {
					data1: color
				}[d.id];
			}, true);

			setTimeout(() => {
				const {$: {legend, line: {lines}}} = chart;

				expect(legend.select("line").style("stroke")).to.be.equal(color);
				expect(lines.style("stroke")).to.be.equal(color);

				done(1);
			}, 350);
		}));
	});
});
