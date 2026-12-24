/**
 * Copyright (c) 2021 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 */
/* eslint-disable */
import {beforeEach, beforeAll, afterAll, describe, expect, it} from "vitest";
import sinon from "sinon";
import TableView, {isValidTableViewOptions} from "../../../src/Plugin/tableview";
import {defaultStyle} from "../../../src/Plugin/tableview/const";
import util from "../../assets/util";
import {toArray} from "../../../src/module/util";

describe("PLUGIN: TABLE-VIEW", () => {
	let chart;
	let args;
	const pluginArgs = {
		selector: <string|undefined> undefined,
		categoryTitle: <string|undefined> undefined,
		categoryFormat: <Function|undefined> undefined,
		class: <string|undefined> undefined,
		numberFormat: <Function|undefined> undefined,
		style: true,
		title: "어쩌고 저쩌고222",
		updateOnToggle: true
	};

	beforeEach(() => {
		chart = util.generate(args);
	});

	describe("default style", () => {
		let spy;

		beforeAll(() => {
			args = {
				data: {
					columns: [
						["data1", 30, 20, 50],
						["data2", 200, 130, 90],
						["data3", 300, 200, 160]
					],
				},
				plugins: [
					new TableView(pluginArgs)
				]
			};
		});

		function checkDataRows(table) {
			const rows: any = [];

			toArray(table.querySelectorAll("tbody tr")).forEach(v => {
				toArray(v.querySelectorAll("td")).forEach((d, j) => {
					if (!rows[j]) {
						rows[j] = [];
					}

					rows[j].push(+d.innerHTML);
				});
			});

			rows.forEach((v, i) => {
				expect(v).to.deep.equal(chart.data.values(`data${i + 1}`));
			});
		}

		it("Table view generated correctly?", () => {
			const table = document.querySelector(`table.${defaultStyle.class}`) as HTMLTableElement;
			const rows = [];

			expect(table).to.be.ok;
			expect(table.querySelector("caption")?.innerHTML).to.be.equal(pluginArgs.title);

			// check if values are shown correctly
			checkDataRows(table);
		});

		it("should update on data toggle", ()=> {
			const table = document.querySelector(`table.${defaultStyle.class}`) as HTMLTableElement;
			const len = table.querySelectorAll("tbody td").length || 0;

			// when
			chart.hide("data3");

			expect(table.querySelectorAll("tbody td").length).to.be.below(len);

			// check if values are shown correctly
			checkDataRows(table);
		});

		it("set options", () => {
			pluginArgs.updateOnToggle = false;
		});

		it("shouldn't update on data toggle", ()=> {
			const table = document.querySelector(`table.${defaultStyle.class}`) as HTMLTableElement;
			const len = table.querySelectorAll("tbody td").length;

			// when
			chart.hide("data3");

			expect(table.querySelectorAll("tbody td").length).to.be.equal(len);

			// check if values are shown correctly
			checkDataRows(table);
		});

		it("set options", () => {
			pluginArgs.style = false;
			pluginArgs.class = "test-abcd";
			pluginArgs.categoryTitle = "MyCategory";
		});

		it("check if used defined options are applied", () => {
			const table = document.querySelector(`table.${pluginArgs.class}`) as HTMLTableElement;

			expect(table).to.be.ok;
			expect(table.querySelector("thead th")?.innerHTML).to.be.equal(pluginArgs.categoryTitle);
		});

		it("set options: categoryFormat", () => {
			spy = sinon.spy(v => `ab${v}`);
			pluginArgs.categoryFormat = spy;
		});

		it("should apply categoryFormat function value", () => {
			const table = document.querySelector(`table.${pluginArgs.class}`) as HTMLTableElement;

			// categoryFormat callback should be called as the data length's times
			expect(spy.callCount).to.be.equal(args.data.columns.length);

			toArray(table?.querySelectorAll("tbody th")).forEach((v, i) => {
				expect(v.innerHTML).to.be.equal(pluginArgs.categoryFormat?.(i));
			});
		});

		it("check if table resizes on body width's change", () => {
			const table = document.querySelector(`table.${pluginArgs.class}`) as HTMLTableElement;
			const width = 600;
			
			// when
			table.style.width = "100%";
			document.body.style.width = `${width}px`;

			expect(table.getBoundingClientRect().width).to.be.equal(width);

			// reset body width
			document.body.style.width = ``;
		});

		it("set options", () => {
			pluginArgs.categoryTitle = "<img onload='alert(1)' src=''>MyCategory";
			pluginArgs.title = '<SCRIPT >alert(1)<\/SCRIPT>어쩌고 저쩌고222';
		});

		it("check if 'title' and 'categoryTitle' are escaped", () => {
			const table = document.querySelector(`table.${pluginArgs.class}`) as HTMLTableElement;

			expect(table.querySelector("caption")?.innerHTML).to.not.include("script");
			expect(table.querySelector("thead th")?.innerHTML).to.not.include("onload");
		});
	});

	describe("Specify non table element as target", () => {
		const divId = "tableView_div_wrapper";

		beforeAll(() => {
			args = {
				data: {
					columns: [
						["data1", 30, 20, 50],
						["data2", 200, 130, 90],
						["data3", 300, 200, 160]
					],
				},
				plugins: [
					new TableView({
						selector: `#${divId}`
					})
				]
			};

			// append div for table view test
			const div = document.createElement("div");

			div.id = divId;

			document.body.appendChild(div);
		});

		afterAll(() => {
			document.getElementById(divId)?.remove();
		});

		it("check if table is generated on non <table> element", () => {
			const table = document.querySelector("table") as HTMLTableElement;

			expect(table.tagName).to.be.equal("TABLE");
			expect(document.getElementById(divId)?.querySelector("table")).to.be.ok;
		});
	});

	describe("different x axis types", () => {
		beforeAll(() => {
			args = {
				data: {
					x: "x",
					columns: [
						["x", "Type A", "Type B", "Type C"],
						["data1", 30, 20, 50],
						["data2", 200, 130, 90],
						["data3", 300, 200, 160]
					],
				},
				axis: {
					x: {
						type: "category"
					}
				},
				plugins: [
					new TableView({
						style: true,
						title: "Category",
						updateOnToggle: true
					})
				]
			}
		});
		
		it("check if category names are displayed correctly.", () => {
			const table = document.querySelector(`table.${defaultStyle.class}`) as HTMLTableElement;
			const categories = chart.categories();

			table.querySelectorAll("th[scope=row]").forEach((th, i) => {
				expect(th.textContent).to.be.equal(categories[i]);
			});

			expect(table.querySelector("caption")?.innerHTML).to.be.equal(args.plugins[0].options.title);
		});

		it("set options: axis.x.type='timeseries'", () => {
			args.data = {
				x: "x",
				columns: [
					["x", "2023-08-08", "2023-08-09", "2023-08-10"],
					["data1", 30, 20, 50],
					["data2", 200, 130, 90],
					["data3", 300, 200, 160]
				]
			};
			args.axis.x.type = "timeseries";
		});

		it("check if dates are displayed correctly.", () => {
			const table = document.querySelector(`table.${defaultStyle.class}`) as HTMLTableElement;
			const dates = chart.x().data1.map(v => v.toLocaleDateString());

			table.querySelectorAll("th[scope=row]").forEach((th, i) => {
				expect(th.textContent).to.be.equal(dates[i]);
			});
		});

		it("when chart is destroyed, table also should destroyed.", () => {
			chart.internal.charts.length = 1;  // force to make remove style also
			chart.destroy();

			expect(document.querySelector(".bb-tableview")).to.be.null;
			expect(document.querySelector(`#${defaultStyle.id}`)).to.be.null;
		});

		it("shouldn't throw when chart is destroyed before it's rendered", () => {
			chart = util.generate({...args, plugins: [new TableView()], render: {lazy: true}});

			expect(() => chart.destroy()).to.not.throw();
		});
	});

	describe("nullString option", () => {
		beforeAll(() => {
			args = {
				data: {
					x: "x",
					columns: [
						["x", "2023", "2024", "2025", "2026"],
						["data1", 1230, null, null, 1238],
						["data2", 500, 120, 100, null]
					],
				},
				axis: {
					x: {
					  type: "category"
					}
				},
				plugins: [
					new TableView({
						title: "My Yearly Data List",
						categoryTitle: "Year",
						style: true
					})
				]
			};
		});

		it("check default nullString value: '-'", () => {
			const tr = document.querySelectorAll(".bb-tableview tr");

			[].slice.call(tr).forEach(v => {
				const x = v.querySelector("th").textContent;

				if (/202(4|5|6)/.test(x)) {
					expect(v.querySelectorAll("td")[x === "2026" ? 1 : 0].textContent).to.be.equal("-");
				}
			});
		});

		it("set options: nullString='N/A'", () => {
			args.plugins = [
				new TableView({
					title: "My Yearly Data List",
					categoryTitle: "Year",
					style: true,
					nullString: "N/A"
				})
			];
		});

		it("when nullString value is specified: 'N/A'", () => {
			const tr = document.querySelectorAll(".bb-tableview tr");

			[].slice.call(tr).forEach(v => {
				const x = v.querySelector("th").textContent;

				if (/202(4|5|6)/.test(x)) {
					expect(v.querySelectorAll("td")[x === "2026" ? 1 : 0].textContent).to.be.equal("N/A");
				}
			});
		});
	});

	describe("isValidTableViewOptions", () => {
		it("should treat an empty object as valid (all options fall back to defaults)", () => {
			expect(isValidTableViewOptions({})).to.be.true;
		});

		it("should accept an object with every supported option of the correct type", () => {
			expect(isValidTableViewOptions({
				selector: "#holder",
				categoryTitle: "Category",
				categoryFormat: v => `${v}`,
				class: "my-class",
				style: false,
				title: "My Table",
				updateOnToggle: true,
				nullString: "N/A",
				numberFormat: v => `${v}`
			})).to.be.true;
		});

		it("should accept a partial object with a subset of supported options", () => {
			expect(isValidTableViewOptions({title: "My Table"})).to.be.true;
			expect(isValidTableViewOptions({style: true, nullString: "-"})).to.be.true;
		});

		it("should allow an explicit 'undefined' value for a supported option", () => {
			expect(isValidTableViewOptions({numberFormat: undefined})).to.be.true;
			expect(isValidTableViewOptions({selector: undefined, class: undefined})).to.be.true;
		});

		it("should ignore unknown keys", () => {
			expect(isValidTableViewOptions({unknownOption: true})).to.be.true;
			expect(isValidTableViewOptions({title: "ok", typoOption: 1})).to.be.true;
		});

		it("should reject a supported option holding a value of the wrong type", () => {
			expect(isValidTableViewOptions({style: "true"})).to.be.false;
			expect(isValidTableViewOptions({title: 123})).to.be.false;
			expect(isValidTableViewOptions({numberFormat: "not a function"})).to.be.false;
			expect(isValidTableViewOptions({updateOnToggle: 1})).to.be.false;
		});

		it("should reject non-object values", () => {
			expect(isValidTableViewOptions(null)).to.be.false;
			expect(isValidTableViewOptions(undefined)).to.be.false;
			expect(isValidTableViewOptions("string")).to.be.false;
			expect(isValidTableViewOptions(42)).to.be.false;
			expect(isValidTableViewOptions(true)).to.be.false;
		});

		it("should reject arrays", () => {
			expect(isValidTableViewOptions([])).to.be.false;
			expect(isValidTableViewOptions(["selector"])).to.be.false;
		});

		it("constructor should not throw when given invalid options (warns and falls back to defaults)", () => {
			// supported option with a value of the wrong type
			expect(() => new TableView({style: "true"} as any)).to.not.throw();
			// non-object value
			expect(() => new TableView("nope" as any)).to.not.throw();
		});

		it("constructor should warn when given invalid options", () => {
			const spy = sinon.spy(console, "error");

			new TableView({style: "true"} as any);

			expect(spy.calledOnce).to.be.true;
			spy.restore();
		});

		it("constructor should not throw when given an unknown option", () => {
			expect(() => new TableView({unknownOption: true} as any)).not.to.throw();
		});

		it("constructor should not throw for valid options", () => {
			expect(() => new TableView()).to.not.throw();
			expect(() => new TableView({title: "My Table"})).to.not.throw();
		});
	});

	describe("numberFormat option", () => {
		beforeAll(() => {
			args = {
				data: {
					x: "x",
					columns: [
						["x", "2023", "2024", "2025", "2026"],
						["data1", 1230, 1234, 1238, 1238],
						["data2", 500, 120, 100, 80]
					],
				},
				axis: {
					x: {
					  type: "category"
					}
				},
				plugins: [
					new TableView({
						title: "My Yearly Data List",
						categoryTitle: "Year",
						style: true,
						numberFormat: v => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v)
					})
				]
			};
		});

		it("check if numberFormat function is applied correctly.", () => {
			const tr = document.querySelectorAll(".bb-tableview tr");
			const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

			[].slice.call(tr).forEach(v => {
				const x = v.querySelector("th").textContent;

				if (/202(3|4|5|6)/.test(x)) {
					expect(v.querySelectorAll("td")[0].textContent).to.be.equal(formatter.format(x === "2023" ? 1230 : (x === "2024" ? 1234 : (x === "2025" ? 1238 : 1238))));
					expect(v.querySelectorAll("td")[1].textContent).to.be.equal(formatter.format(x === "2023" ? 500 : (x === "2024" ? 120 : (x === "2025" ? 100 : 80))));
				}
			});
		});

		it("set options: numberFormat=undefined", () => {
			args.plugins = [
				new TableView({
					title: "My Yearly Data List",
					categoryTitle: "Year",
					style: true,
					numberFormat: undefined
				})
			];
		});

		it("when numberFormat function is set to undefined, should show number value as formatted by toLocaleString.", () => {
			const tr = document.querySelectorAll(".bb-tableview tr");
			const formatter = v => v.toLocaleString();

			[].slice.call(tr).forEach(v => {
				const x = v.querySelector("th").textContent;

				if (/202(3|4|5|6)/.test(x)) {
					expect(v.querySelectorAll("td")[0].textContent).to.be.equal(formatter(x === "2023" ? 1230 : (x === "2024" ? 1234 : (x === "2025" ? 1238 : 1238))));
					expect(v.querySelectorAll("td")[1].textContent).to.be.equal(formatter(x === "2023" ? 500 : (x === "2024" ? 120 : (x === "2025" ? 100 : 80))));
				}
			});
		});
	});
});
