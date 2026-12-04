/**
 * Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 */
/* eslint-disable */
var demos = {
	Chart: {
		AreaChart: {
			options: {
				data: {
					columns: [
						["data1", 300, 350, 300, 0, 0, 0],
						["data2", 130, 100, 140, 200, 150, 50]
					],
					types: {
						data1: "area",
						data2: 'area-spline'
					}
				}
			}
		},
		AreaRangeChart: [
			{
				options: {
					title: {
						text: "Area line range"
					},
					data: {
						x: "x",
						columns: [
							["x", "2024-01-01", "2024-01-02", "2024-01-03", "2024-01-04", "2024-01-05", "2024-01-06"],
							["data1",
								[150, 140, 110],
								[155, 130, 115],
								[160, 135, 120],
								[135, 120, 110],
								[180, 150, 130],
								[199, 160, 125]
							],
							["data2", 130, 340, 200, 500, 250, 350]

						],
						types: {
							data1: "area-line-range"
						}
					},
					axis: {
						x: {

							type: "timeseries",
							tick: {
								format: "%Y-%m-%d"
							}
						}
					},

				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.load({
								columns: [
									["data3", [220, 215, 205], [240, 225, 215], [260, 235, 225], [280, 245, 235], [270, 255, 225], [240, 225, 215]],
								],
								types: {
									data3: "area-spline-range"
								}
							});
						}, 1000),

						setTimeout(function() {
							chart.load({
								columns: [
									["data4",
										{high: 155, low: 145, mid: 150},
										{high: 200, mid: 190, low: 150},
										{high: 230, mid: 215, low: 200},
										{high: 210, mid: 200, low: 180},
										{high: 220, mid: 210, low: 190},
										{high: 200, mid: 180, low: 160}
									]
								],
								types: {
									data4: "area-spline-range"
								}
							});
						}, 1500)
					];
				}
			},
			{
				options: {
					title: {
						text: "Area spline range"
					},
					data: {
						columns: [
							["data1",
								[150, 140, 110],
								[155, 130, 115],
								[160, 135, 120],
								[135, 120, 110],
								[180, 150, 130],
								[199, 160, 125]
							],
							["data2",
								[250, 220, 210],
								[255, 230, 195],
								[260, 150, 100],
								[235, 220, 210],
								[280, 250, 200],
								[299, 260, 230]
							]
						],
						type: "area-spline-range"
					}
				}
			},
			{
				options: {
					title: {
						text: "Area step range"
					},
					data: {
						columns: [
							["data1",
								[70, 40, 30],
								[155, 130, 115],
								[160, 135, 120],
								[200, 120, 110],
								[95, 50, 40],
								[199, 160, 125]
							],
							["data2",
								[350, 220, 110],
								[255, 230, 195],
								[260, 250, 190],
								[235, 220, 210],
								[180, 150, 100],
								[299, 260, 230]
							]
						],
						type: "area-step-range"
					}
				}
			}
		],
		BarChart: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "bar"
					},
					bar: {
						width: {
							ratio: 0.5 // this makes bar width 50% of length between ticks
						}
						// or
						//width: 100 // this makes bar width 100px
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.load({
								columns: [
									["data3", 130, -150, 200, 300, -200, 100]
								]
							});
						}, 1000)
					];
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", -100, 100, 200, [-100, 0], [0, 100], [100, 200]],
							["data2", 100, 300, 500, [0, 100], [100, 300], [200, 500]],
						],
						type: "bar"
					},
					bar: {
						width: {
							ratio: 0.5
						}
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.load({
								columns: [
									["data3", 200, 500, 800, [100, 200], [300, 500], [500, 800]],
								],
								type: "bar"
							});
						}, 1000)
					];
				}
			}
		],
		BoxplotChart: [
			{
				options: {
					data: {
						columns: [
							// min, q1, median, q3, max, [outliers], mean
							["Group A", [12, 25, 33, 41, 58, [75, 80], 35], [15, 28, 37, 45, 60, [], 38], [10, 22, 30, 39, 52, [3], 31]],
							["Group B", [20, 31, 40, 52, 70, [], 43], [18, 30, 42, 55, 68, [90], 44], [25, 35, 46, 58, 74, [], 48]]
						],
						type: "boxplot"
					},
					boxplot: {
						mean: {
							show: true
						},
						outlier: {
							r: 4
						}
					},
					axis: {
						x: {
							type: "category",
							categories: ["Mon", "Tue", "Wed"]
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							// the samples: the quartiles, the whiskers and the outliers are calculated
							["Response time",
								[82, 95, 110, 120, 130, 140, 150, 155, 170, 185, 190, 260, 420],
								[70, 85, 100, 110, 118, 125, 140, 150, 165, 175, 180, 230],
								[90, 105, 125, 140, 160, 170, 185, 200, 220, 240, 250, 310, 330, 520],
								[60, 75, 90, 100, 110, 120, 130, 140, 150, 160, 165, 200]
							]
						],
						colors: {
							"Response time": "#e8590c"
						},
						type: "boxplot"
					},
					boxplot: {
						samples: true,
						width: 24,
						whisker: {
							iqr: 1.5,
							width: 0.3
						},
						outlier: {
							r: 4
						}
					},
					axis: {
						rotated: true,
						x: {
							type: "category",
							categories: ["API", "Web", "Batch", "Cache"]
						},
						y: {
							min: 0,
							max: 600,
							tick: {
								values: [0, 100, 200, 300, 400, 500, 600],
								format: function(v) {
									return v + "ms";
								}
							}
						}
					},
					grid: {
						y: {
							show: true
						}
					},
					legend: {
						show: false
					}
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "2026-01-01", "2026-02-01", "2026-03-01", "2026-04-01", "2026-05-01"],
							["Seoul", [-9, -4, 1, 5, 12, [-14], 1.5], [-6, -1, 4, 8, 14, [], 4.5], [-1, 3, 8, 13, 19, [], 8], [6, 10, 14, 19, 25, [30], 14.5], [12, 16, 20, 24, 30, [], 20]],
							["Busan", [-4, 0, 4, 8, 13, [], 4.5], [-2, 2, 6, 9, 14, [], 6], [2, 6, 10, 14, 18, [], 10], [8, 11, 15, 19, 23, [], 15], [13, 16, 19, 22, 27, [31], 19.5]]
						],
						type: "boxplot"
					},
					boxplot: {
						width: {
							Seoul: {
								ratio: 0.4,
								max: 36
							},
							Busan: {
								ratio: 0.4,
								max: 20
							}
						},
						whisker: {
							width: 1
						},
						mean: {
							show: true,
							r: 3
						},
						outlier: {
							show: true,
							r: 2
						}
					},
					axis: {
						x: {
							type: "timeseries",
							tick: {
								format: "%b"
							}
						}
					},
					legend: {
						position: "right"
					},
					tooltip: {
						format: {
							value: function(v) {
								return v + "°C";
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							// the pre-computed values: {min, p25, median, p75, p95, max, mean, outliers}
							["Latency",
								{min: 12, p25: 20, median: 25, p75: 31, p95: 40, max: 44},
								{min: 8, p25: 14, median: 19, p75: 26, p95: 33, max: 35},
								{min: 15, p25: 24, median: 30, p75: 38, p95: 52, max: 60, mean: 32},
								{min: 10, p25: 18, median: 22, p75: 28, p95: 36, max: 41, outliers: [70]}
							]
						],
						type: "boxplot"
					},
					boxplot: {
						mean: {
							show: true
						},
						percentile: {
							label: "95th"
						}
					},
					axis: {
						x: {
							type: "category",
							categories: ["API", "Web", "Batch", "Cache"]
						},
						y: {
							tick: {
								format: function(v) {
									return v + "ms";
								}
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							// the max is given, but hidden: the upper whisker ends at the 95th percentile
							["Server A",
								{min: 12, p25: 20, median: 25, p75: 31, p95: 40, max: 250},
								{min: 8, p25: 14, median: 19, p75: 26, p95: 33, max: 35}
							],
							// the max can be left out when it is hidden
							["Server B",
								{min: 10, p25: 16, median: 21, p75: 27, p95: 37},
								{min: 9, p25: 15, median: 20, p75: 25, p95: 30}
							]
						],
						type: "boxplot"
					},
					boxplot: {
						max: {
							show: false
						}
					},
					axis: {
						x: {
							type: "category",
							categories: ["Week 1", "Week 2"]
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							// the max is hidden and the tick of the 95th percentile is hidden too:
							// the upper whisker still ends at the 95th percentile
							["Server A",
								{min: 12, p25: 20, median: 25, p75: 31, p95: 40, max: 250},
								{min: 8, p25: 14, median: 19, p75: 26, p95: 33, max: 35}
							]
						],
						type: "boxplot"
					},
					boxplot: {
						max: {
							show: false
						},
						percentile: {
							show: false
						}
					},
					axis: {
						rotated: true,
						x: {
							type: "category",
							categories: ["Week 1", "Week 2"]
						}
					}
				}
			}
		],
		BubbleChart: {
			options: {
				data: {
					columns: [
						["data1", 30, 350, 200, 380, 150, 250, 50, 80, 55, 220],
						["data2", 130, 100, 10, 200, 80, 50, 200, 123, 185, 98],
						["data3", 230, 153, 85, 300, 250, 120, 5, 84, 99, 289]
					],
					type: "bubble",
					labels: true
				},
				bubble: {
					maxR: 50
				},
				axis: {
					x: {
						type: "category"
					},
					y: {
						max: 450
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["data1", 100, 50, 150, 200, 100, 350, 58, 210, 80, 126]
							]
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data2", 305, 350, 55, 25, 335, 29, 258, 310, 180, 226]
							]
						});
					}, 2000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data3", 223, 121, 259, 247, 53, 159, 95, 111, 307, 337]
							]
						});
					}, 3000)
				];
			}
		},
		BubbleDimensionChart: {
			options: {
				data: {
					columns: [
						["data1", 20, 30, 50, 80, 100],
						["data2", [350, 350], 230, [200, 100], [250, 150], [200, 200]],
						["data3", {y: 80, z: 70}, {y: 350, z: 50}, {y: 350, z: 70}, {y: 150, z: 150}, [310, 100]],
						["data4", [270, 150], [100, 200], [300, 100], [450, 150], [400, 60]],
						["data5", [170, 110], [430, 80], [100, 50], [350, 150], [480, 30]],
					],
					type: "bubble",
					labels: true
				},
				bubble: {
					maxR: 50
				},
				axis: {
					x: {
						type: "category"
					},
					y: {
						max: 450
					}
				}
			}
		},
		CandlestickChart: [
			{
				options: {
					data: {
						columns: [
							["data1",
								// open, high, low, close, volume (optional)
								[1327,1369,1289,1348,3650],
								[1348,1371,1314,1320,3100],
								[1320,1412,1314,1394,5060],
								[1394,1458,1393,1453,3880],
								[1453,1501,1448,1500,3380],
								[1500,1510,1492,1496,1720],
								[1496,1496,1448,1448,3320],
								[1448,1490,1433,1490,3540],
								[1490,1544,1490,1537,3560],
								[1537,1563,1534,1544,2240],
								[1544,1550,1511,1525,2360],
								[1525,1609,1517,1604,4890],
								[1604,1614,1585,1592,2030],
								[1592,1632,1586,1620,2820],
								[1620,1633,1609,1622,1800],
								[1622,1697,1620,1687,4380],
								[1687,1691,1624,1648,3720],
								[1648,1689,1640,1671,2980],
								[1671,1702,1671,1695,2490],
								[1695,1727,1689,1724,2820],
								[1724,1733,1691,1696,2960],
								[1696,1733,1696,1731,2550],
								[1731,1756,1716,1748,2410],
								[1748,1769,1734,1762,2250],
								[1762,1792,1752,1778,2460],
								[1778,1783,1763,1769,1800],
								[1769,1791,1740,1755,2840],
								[1755,1755,1711,1725,2910],
								[1725,1739,1683,1701,3210],
								[1701,1731,1694,1730,2760],
								[1730,1739,1703,1715,2550],
								[1715,1745,1710,1731,2570],
								[1731,1732,1643,1643,4910],
								[1643,1662,1608,1615,3000],
								[1615,1667,1615,1665,3300],
								[1665,1689,1663,1671,1900],
								[1671,1671,1587,1588,4830],
								[1588,1599,1521,1533,4270],
								[1533,1554,1476,1490,4130],
								[1490,1494,1432,1443,3740]
							]
						],
						type: "candlestick",
						colors: {
							data1: "green"
						},
						labels: true
					},
					candlestick: {
						color: {
							down: "red"
						},
						width: {
							ratio: 0.5
						}
					},
					axis: {
						x: {
							padding: {
								left: 1,
								right: 1
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "2021-02-20", "2021-02-21"],
							["data1",
								// open, high, low, close, volume (optional)
								{open: 1300, high: 1369, low: 1200, close: 1339, volume: 100},
								{open: 1348, high: 1371, low: 1271, close: 1320},
							],
							["data2",
								[1000, 1100, 850, 870],
								[870, 1250, 830, 1200, 50]
							],
							["data3", 1234, 1111]
						],
						types: {
							data1: "candlestick",
							data2: "candlestick",
							data3: "step"
						},
						labels: true
					},
					candlestick: {
						width: {
							data1: 30,
							data2: 70
						},
						color: {
							down: {
								data1: "red",
								data2: "cyan"
							}
						}
					},
					axis: {
						x: {
							type: "timeseries",
							tick: {
								format: "%Y-%m-%d"
							},
							padding: {
								left: 1000*60*60*12,
								right: 1000*60*60*12
							}
						}
					}
				}
			}
		],
		CombinationChart: {
			options: {
				data: {
					columns: [
						["data1", 30, 20, 50, 40, 60, 50],
						["data2", 200, 130, 90, 240, 130, 220],
						["data3", 300, 200, 160, 400, 250, 250],
						["data4", 200, 130, 90, 240, 130, 220],
						["data5", 130, 120, 150, 140, 160, 150],
						["data6", 90, 70, 20, 50, 60, 120],
						["data7", 283, 170, 275, 143, 220, 255]
					],
					type: "bar",
					types: {
						data3: "spline",
						data4: "line",
						data6: "area",
						data7: "step"
					},
					groups: [
						["data1", "data2"]
					]
				}
			}
		},
		DonutChart: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
					],
					type: "donut",
					onclick: function(d, i) {
						console.log("onclick", d, i);
					},
					onover: function(d, i) {
						console.log("onover", d, i);
					},
					onout: function(d, i) {
						console.log("onout", d, i);
					}
				},
				donut: {
					title: "Iris Petal Width"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["setosa", 0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.3, 0.2, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 0.2, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.4, 0.2, 0.5, 0.2, 0.2, 0.4, 0.2, 0.2, 0.2, 0.2, 0.4, 0.1, 0.2, 0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.6, 0.4, 0.3, 0.2, 0.2, 0.2, 0.2],
								["versicolor", 1.4, 1.5, 1.5, 1.3, 1.5, 1.3, 1.6, 1.0, 1.3, 1.4, 1.0, 1.5, 1.0, 1.4, 1.3, 1.4, 1.5, 1.0, 1.5, 1.1, 1.8, 1.3, 1.5, 1.2, 1.3, 1.4, 1.4, 1.7, 1.5, 1.0, 1.1, 1.0, 1.2, 1.6, 1.5, 1.6, 1.5, 1.3, 1.3, 1.3, 1.2, 1.4, 1.2, 1.0, 1.3, 1.2, 1.3, 1.3, 1.1, 1.3],
								["virginica", 2.5, 1.9, 2.1, 1.8, 2.2, 2.1, 1.7, 1.8, 1.8, 2.5, 2.0, 1.9, 2.1, 2.0, 2.4, 2.3, 1.8, 2.2, 2.3, 1.5, 2.3, 2.0, 2.0, 1.8, 2.1, 1.8, 1.8, 1.8, 2.1, 1.6, 1.9, 2.0, 2.2, 1.5, 1.4, 2.3, 2.4, 1.8, 1.8, 2.1, 2.4, 2.3, 1.9, 2.3, 2.5, 2.3, 1.9, 2.0, 2.3, 1.8],
							]
						});
					}, 1500),

					setTimeout(function() {
						chart.unload({
							ids: "data1"
						});
						chart.unload({
							ids: "data2"
						});
					}, 2500)
				];
			}
		},
		BulletChart: [
			{
				options: {
					title: {
						text: "Horizontal Bullet"
					},
					data: {
						columns: [
							["Revenue", 275],
							["Profit", 55],
							["Orders", 180]
						],
						type: "bullet",
						labels: true
					},
					bullet: {
						ranges: [150, 225, 300],
						target: 250
					}
				}
			},
			{
				options: {
					title: {
						text: "Horizontal Bullet with Dot"
					},
					data: {
						columns: [
							["Revenue", 275],
							["Profit", 55],
							["Orders", 180]
						],
						type: "bullet",
						labels: true
					},
					bullet: {
						type: "dot",
						marker: {
							size: 6
						},
						ranges: [150, 225, 300],
						target: 250
					}
				}
			},
			{
				options: {
					title: {
						text: "Vertical Bullet"
					},
					data: {
						columns: [
							["Revenue", 275],
							["Profit", 55],
							["Orders", 180]
						],
						type: "bullet",
						labels: true
					},
					bullet: {
						rotated: true,
						ranges: [150, 225, 300],
						target: 250
					}
				}
			}
		],
		FunnelChart: [
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 45],
							["data3", 25],
							["data4", 55]
						],
						type: "funnel",
						order: null,
						labels: {
							format: function(v, id, i, texts) {
						return id;
							}
						},
						onclick: function(d, i) {
							console.log("onclick", d, i);
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 130],
							["data2", 245],
							["data3", 425],
							["data4", 325],
							["data5", 555]
						],
						type: "funnel",
						order: "desc",
						labels: {
							format: function(v, id, i, texts) {
						return `${id} ${v}`;
							}
						}
					},
					funnel: {
						neck: {
							width: {
								ratio: 0.3
							},
							height: {
								ratio: 0.5
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Spline Funnel"
					},
					data: {
						columns: [
							["data1", 100],
							["data2", 80],
							["data3", 60],
							["data4", 40],
							["data5", 20]
						],
						type: "funnel",
						order: "desc",
						labels: true
					},
					funnel: {
						spline: true,
						neck: {
							width: {
								ratio: 0.2
							},
							height: {
								ratio: 0.3
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Rotated Funnel"
					},
					data: {
						columns: [
							["Step 1", 1200],
							["Step 2", 900],
							["Step 3", 600],
							["Step 4", 350],
							["Step 5", 350]
						],
						type: "funnel",
						order: "desc",
						labels: {
							format: function(v, id, i, texts) {
						return `${id}\n${v}`;
							}
						}
					},
					funnel: {
						rotated: true,
						neck: {
							width: 80,
							height: 100
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Rotated Spline Funnel"
					},
					data: {
						columns: [
							["Visitors", 5000],
							["Signups", 3500],
							["Trials", 2000],
							["Purchases", 800],
							["Renewals", 700]
						],
						type: "funnel",
						order: "desc",
						labels: true
					},
					funnel: {
						rotated: true,
						spline: true,
						neck: {
							width: {
								ratio: 0.25
							},
							height: {
								ratio: 0.2
							}
						}
					}
				}
			},
		],
		GaugeChart: {
			options: {
				data: {
					columns: [
						["data", 91.4]
					],
					type: "gauge",
					onclick: function(d, i) {
						console.log("onclick", d, i);
					},
					onover: function(d, i) {
						console.log("onover", d, i);
					},
					onout: function(d, i) {
						console.log("onout", d, i);
					}
				},
				gauge: {
					//        label: {
					//            format: function(value, ratio) {
					//                return value;
					//            },
					//            show: false // to turn off the min/max labels.
					//        },
					//    min: 0, // 0 is default, //can handle negative min e.g. vacuum / voltage / current flow / rate of change
					//    max: 100, // 100 is default
					//    units: ' %',
					//    width: 39 // for adjusting arc thickness
				},
				color: {
					pattern: ['#FF0000', '#F97600', '#F6C600', '#60B044'], // the three color levels for the percentage values.
					threshold: {
						// unit: "value", // percentage is default
						// max: 200, // 100 is default
						values: [30, 60, 90, 100]
					}
				},
				size: {
					height: 180
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [["data", 10]]
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							columns: [["data", 50]]
						});
					}, 2000),

					setTimeout(function() {
						chart.load({
							columns: [["data", 70]]
						});
					}, 3000),

					setTimeout(function() {
						chart.load({
							columns: [["data", 0]]
						});
					}, 4000),

					setTimeout(function() {
						chart.load({
							columns: [["data", 100]]
						});
					}, 5000)
				];
			}
		},
		LineChart: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["data1", 230, 190, 300, 500, 300, 400]
							]
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data3", 130, 150, 200, 300, 200, 100]
							]
						});
					}, 1500),

					setTimeout(function() {
						chart.unload({
							ids: "data1"
						});
					}, 2000)
				];
			}
		},
		LineChartWithRegions: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line",
					regions: {
						data1: [
							{start: 1, end: 2, style: {dasharray: "6 2"}},
							{start: 3, style: {dasharray: "2 3"}}
						], // currently "dashed" style only
						data2: [{end: 3}]
					}
				}
			}
		},
		MultipleXYLineChart: {
			options: {
				data: {
					xs: {
						"data1": "x1",
						"data2": "x2",
					},
					columns: [
						["x1", 10, 30, 45, 50, 70, 100],
						["x2", 30, 50, 75, 100, 120],
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 20, 180, 240, 100, 190]
					],
					type: "line"
				}
			}
		},
		PieChart: {
			options: {
				data: {
					// iris data from R
					columns: [
						["data1", 30],
						["data2", 120],
					],
					type: "pie",
					onclick: function(d, i) {
						console.log("onclick", d, i);
					},
					onover: function(d, i) {
						console.log("onover", d, i);
					},
					onout: function(d, i) {
						console.log("onout", d, i);
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["setosa", 0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.3, 0.2, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 0.2, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.4, 0.2, 0.5, 0.2, 0.2, 0.4, 0.2, 0.2, 0.2, 0.2, 0.4, 0.1, 0.2, 0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.6, 0.4, 0.3, 0.2, 0.2, 0.2, 0.2],
								["versicolor", 1.4, 1.5, 1.5, 1.3, 1.5, 1.3, 1.6, 1.0, 1.3, 1.4, 1.0, 1.5, 1.0, 1.4, 1.3, 1.4, 1.5, 1.0, 1.5, 1.1, 1.8, 1.3, 1.5, 1.2, 1.3, 1.4, 1.4, 1.7, 1.5, 1.0, 1.1, 1.0, 1.2, 1.6, 1.5, 1.6, 1.5, 1.3, 1.3, 1.3, 1.2, 1.4, 1.2, 1.0, 1.3, 1.2, 1.3, 1.3, 1.1, 1.3],
								["virginica", 2.5, 1.9, 2.1, 1.8, 2.2, 2.1, 1.7, 1.8, 1.8, 2.5, 2.0, 1.9, 2.1, 2.0, 2.4, 2.3, 1.8, 2.2, 2.3, 1.5, 2.3, 2.0, 2.0, 1.8, 2.1, 1.8, 1.8, 1.8, 2.1, 1.6, 1.9, 2.0, 2.2, 1.5, 1.4, 2.3, 2.4, 1.8, 1.8, 2.1, 2.4, 2.3, 1.9, 2.3, 2.5, 2.3, 1.9, 2.0, 2.3, 1.8],
							]
						});
					}, 1500),

					setTimeout(function() {
						chart.unload({ ids: "data1" });
						chart.unload({ ids: "data2" });
					}, 2500)
				]
			}
		},
		PolarChart: {
			options: {
				data: {
					columns: [
						["data1", 60],
						["data2", 120],
						["data3", 75]
					],
					type: "polar",
					order: null
				},
				polar: {
					label: {
						format: function(value, ratio, id) {
 return value +"\n"+ (ratio * 100).toFixed(0) +"%"; },
						ratio: 1.07
					},
					level:{
						depth: 5,
						max: 150,
						text: {
							backgroundColor: "yellow"
						}
					},
				}
			}
		},
		RadarChart: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", "Data A", "Data B", "Data C", "Data D", "Data E"],
						["data1", 330, 350, 200, 380, 150],
						["data2", 130, 100, 30, 200, 80],
						["data3", 230, 153, 85, 300, 250]
					],
					type: "radar",
					labels: true,
					onclick: function(d, i) {
						console.log("onclick", d, i);
					}
				},
				radar: {
					axis: {
						max: 400
					},
					level: {
						depth: 4
					},
					direction: {
						clockwise: true
					}
				}
			}
		},
		HeatmapChart: [
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
							["9am", 12, 25, 30, 28, 20, 5, 2],
							["12pm", 45, 60, 72, 65, 50, 15, 8],
							["3pm", 38, 55, 68, 70, 48, 22, 10],
							["6pm", 20, 30, 35, 42, 60, 48, 30],
							["9pm", 5, 8, 10, 15, 35, 40, 25]
						],
						type: "heatmap",
						onclick: function(d) {
							console.log("onclick", d);
						}
					},
					heatmap: {
						colorbar: {
							position: "bottom"
						}
					},
					legend: {
						show: false
					}
				}
			},
			{
				// dense: 7 days x 52 weeks
				options: (function() {
					var weeks = ["x"];
					var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
					var rows = days.map(function(day) {
						return [day];
					});

					for (var w = 0; w < 52; w++) {
						weeks.push("W" + (w + 1));

						rows.forEach(function(row, d) {
							// a pseudo random count: deterministic, more on weekdays
							var n = Math.abs(Math.sin((w + 1) * 12.9898 + (d + 1) * 78.233) * 43758.5453) % 1;

							row.push(Math.round(n * (d < 5 ? 12 : 5)));
						});
					}

					return {
						data: {
							x: "x",
							columns: [weeks].concat(rows),
							type: "heatmap"
						},
						heatmap: {
							color: {
								ranges: [
									{to: 0, color: "#ebedf0", name: "0"},
									{from: 1, to: 3, color: "#9be9a8", name: "1-3"},
									{from: 4, to: 6, color: "#40c463", name: "4-6"},
									{from: 7, to: 9, color: "#30a14e", name: "7-9"},
									{from: 10, color: "#216e39", name: "10+"}
								]
							},
							cell: {
								ratio: 1,
								padding: 1,
								radius: 2
							},
							colorbar: {
								position: "top"
							}
						},
						legend: {
							show: false
						}
					};
				})()
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "Q1", "Q2", "Q3", "Q4"],
							["Seoul", 0.2, 0.5, 0.9, 0.4],
							["Busan", 0.1, 0.4, 0.8, 0.3],
							["Jeju", null, 0.6, 1, 0.5]
						],
						type: "heatmap"
					},
					heatmap: {
						color: {
							range: ["#ffffcc", "#41b6c4", "#0c2c84"],
							min: 0,
							max: 1,
							none: "#eee"
						},
						cell: {
							padding: 3,
							radius: 4
						},
						label: {
							show: true,
							format: function(value) {
								return Math.round(value * 100) + "%";
							}
						},
						axis: {
							x: {
								position: "top"
							}
						}
					}
				}
			}
		],
		SankeyChart: [
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "Organic", "Paid", "Referral", "Sign up", "Leave", "Free", "Pro"],
							["Visit", 420, 260, 120, 0, 0, 0, 0],
							["Organic", 0, 0, 0, 180, 240, 0, 0],
							["Paid", 0, 0, 0, 150, 110, 0, 0],
							["Referral", 0, 0, 0, 90, 30, 0, 0],
							["Sign up", 0, 0, 0, 0, 0, 300, 120]
						],
						type: "sankey",
						onclick: function(d) {
							console.log("onclick", d);
						}
					},
					legend: {
						show: false
					}
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "Electricity", "Heat", "Industry", "Homes", "Transport", "Loss"],
							["Coal", 120, 40, 0, 0, 0, 0],
							["Gas", 90, 70, 0, 0, 0, 0],
							["Oil", 10, 0, 30, 0, 140, 0],
							["Electricity", 0, 0, 80, 90, 10, 40],
							["Heat", 0, 0, 50, 60, 0, 0]
						],
						type: "sankey",
						names: {
							Loss: "Conversion loss"
						}
					},
					sankey: {
						node: {
							width: 16,
							padding: 14,
							align: "left"
						},
						link: {
							color: "gradient"
						},
						label: {
							format: function(name, value) {
								return name + " (" + value + ")";
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "Online", "Store", "Profit", "Cost", "Tax"],
							["Product A", 40, 20, 0, 0, 0],
							["Product B", 25, 35, 0, 0, 0],
							["Product C", 15, 10, 0, 0, 0],
							["Online", 0, 0, 30, 40, 10],
							["Store", 0, 0, 20, 35, 10]
						],
						type: "sankey"
					},
					size: {
						height: 480
					},
					sankey: {
						rotated: true,
						node: {
							padding: 30,
							sort: "desc",
							border: {
								width: 1,
								color: "#fff"
							}
						},
						link: {
							color: "target",
							opacity: 0.6
						}
					}
				}
			}
		],
		ScatterPlot: {
			options: {
				data: {
					xs: {
						setosa: "setosa_x",
						versicolor: "versicolor_x",
					},
					// iris data from R
					columns: [
						["setosa_x", 3.5, 3.0, 3.2, 3.1, 3.6, 3.9, 3.4, 3.4, 2.9, 3.1, 3.7, 3.4, 3.0, 3.0, 4.0, 4.4, 3.9, 3.5, 3.8, 3.8, 3.4, 3.7, 3.6, 3.3, 3.4, 3.0, 3.4, 3.5, 3.4, 3.2, 3.1, 3.4, 4.1, 4.2, 3.1, 3.2, 3.5, 3.6, 3.0, 3.4, 3.5, 2.3, 3.2, 3.5, 3.8, 3.0, 3.8, 3.2, 3.7, 3.3],
						["versicolor_x", 3.2, 3.2, 3.1, 2.3, 2.8, 2.8, 3.3, 2.4, 2.9, 2.7, 2.0, 3.0, 2.2, 2.9, 2.9, 3.1, 3.0, 2.7, 2.2, 2.5, 3.2, 2.8, 2.5, 2.8, 2.9, 3.0, 2.8, 3.0, 2.9, 2.6, 2.4, 2.4, 2.7, 2.7, 3.0, 3.4, 3.1, 2.3, 3.0, 2.5, 2.6, 3.0, 2.6, 2.3, 2.7, 3.0, 2.9, 2.9, 2.5, 2.8],
						["setosa", 0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.3, 0.2, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 0.2, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.4, 0.2, 0.5, 0.2, 0.2, 0.4, 0.2, 0.2, 0.2, 0.2, 0.4, 0.1, 0.2, 0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.6, 0.4, 0.3, 0.2, 0.2, 0.2, 0.2],
						["versicolor", 1.4, 1.5, 1.5, 1.3, 1.5, 1.3, 1.6, 1.0, 1.3, 1.4, 1.0, 1.5, 1.0, 1.4, 1.3, 1.4, 1.5, 1.0, 1.5, 1.1, 1.8, 1.3, 1.5, 1.2, 1.3, 1.4, 1.4, 1.7, 1.5, 1.0, 1.1, 1.0, 1.2, 1.6, 1.5, 1.6, 1.5, 1.3, 1.3, 1.3, 1.2, 1.4, 1.2, 1.0, 1.3, 1.2, 1.3, 1.3, 1.1, 1.3],
					],
					type: "scatter"
				},
				axis: {
					x: {
						label: "Sepal.Width",
						tick: {
							fit: false
						}
					},
					y: {
						label: "Petal.Width"
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							xs: {
								virginica: "virginica_x"
							},
							columns: [
								["virginica_x", 3.3, 2.7, 3.0, 2.9, 3.0, 3.0, 2.5, 2.9, 2.5, 3.6, 3.2, 2.7, 3.0, 2.5, 2.8, 3.2, 3.0, 3.8, 2.6, 2.2, 3.2, 2.8, 2.8, 2.7, 3.3, 3.2, 2.8, 3.0, 2.8, 3.0, 2.8, 3.8, 2.8, 2.8, 2.6, 3.0, 3.4, 3.1, 3.0, 3.1, 3.1, 3.1, 2.7, 3.2, 3.3, 3.0, 2.5, 3.0, 3.4, 3.0],
								["virginica", 2.5, 1.9, 2.1, 1.8, 2.2, 2.1, 1.7, 1.8, 1.8, 2.5, 2.0, 1.9, 2.1, 2.0, 2.4, 2.3, 1.8, 2.2, 2.3, 1.5, 2.3, 2.0, 2.0, 1.8, 2.1, 1.8, 1.8, 1.8, 2.1, 1.6, 1.9, 2.0, 2.2, 1.5, 1.4, 2.3, 2.4, 1.8, 1.8, 2.1, 2.4, 2.3, 1.9, 2.3, 2.5, 2.3, 1.9, 2.0, 2.3, 1.8],
							]
						});
					}, 1000),

					setTimeout(function() {
						chart.unload({
							ids: "setosa"
						});
					}, 2000),

					setTimeout(function() {
						chart.load({
							columns: [
								["virginica", 0.2, 0.2, 0.2, 0.2, 0.2, 0.4, 0.3, 0.2, 0.2, 0.1, 0.2, 0.2, 0.1, 0.1, 0.2, 0.4, 0.4, 0.3, 0.3, 0.3, 0.2, 0.4, 0.2, 0.5, 0.2, 0.2, 0.4, 0.2, 0.2, 0.2, 0.2, 0.4, 0.1, 0.2, 0.2, 0.2, 0.2, 0.1, 0.2, 0.2, 0.3, 0.3, 0.2, 0.6, 0.4, 0.3, 0.2, 0.2, 0.2, 0.2],
							]
						});
					}, 3000)
				];
			}
		},
		SimpleXYLineChart: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", 30, 50, 100, 230, 300, 310],
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 300, 200, 300, 250, 450]
					],
					type: "line"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["data1", 100, 250, 150, 200, 100, 350]
							]
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data3", 80, 150, 100, 180, 80, 150]
							]
						});
					}, 1500),

					setTimeout(function() {
						chart.unload({
							ids: "data2"
						});
					}, 2000)
				];
			}
		},
		SplineChart: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 100, 140, 200, 150, 50]
					],
					type: "spline"
				}
			}
		},
		StackedAreaChart: {
			options: {
				data: {
					columns: [
						["data1", 300, 350, 300, 0, 0, 120],
						["data2", 130, 100, 140, 200, 150, 50]
					],
					types: {
						data1: 'area-spline',
						data2: 'area-spline'
						// "line", "spline", "step", "area", 'area-step' are also available to stack
					},
					groups: [
						["data1", "data2"]
					]
				}
			}
		},
		StackedBarChart: [
			{
				options: {
					data: {
						columns: [
							["data1", -30, 200, 200, 400, -150, 250],
							["data2", 130, 100, -100, 200, -150, 50],
							["data3", -230, 200, 200, -300, 250, 250]
						],
						type: "bar",
						groups: [
							["data1", "data2"]
						]
					},
					grid: {
						y: {
							lines: [{value: 0}]
						}
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.groups([["data1", "data2", "data3"]])
						}, 1000),

						setTimeout(function() {
							chart.load({
								columns: [["data4", 100, -50, 150, 200, -300, -100]]
							});
						}, 1500),

						setTimeout(function() {
							chart.groups([["data1", "data2", "data3", "data4"]])
						}, 2000)
					];
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", -100, 100, 200, [-100, 0], [0, 100], [100, 200]],
							["data2", 100, 300, 500, [0, 100], [100, 300], [200, 500]],
							["data3", 200, 500, 800, [100, 200], [300, 500], [500, 800]],
						],
						type: "bar"
					},
					grid: {
						y: {
							lines: [{value: 0}]
						}
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.groups([["data1", "data2"]])
						}, 1000),

						setTimeout(function() {
							chart.groups([["data1", "data2", "data3"]])
						}, 1500),

						setTimeout(function() {
							chart.load({
								columns: [
									["data4", 500, 900, 1500, [400, 500], [700, 900], [1000, 1500]]
								],
							});
						}, 2000),

						setTimeout(function() {
							chart.groups([["data1", "data2", "data3", "data4"]])
						}, 2500),
					];
				}
			}
		],
		StepChart: [
			{
				options: {
					title: {
						text: "default",
					},
					data: {
						columns: [
							["data1", 300, 350, 300, 20, 240, 100],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						types: {
							data1: "step",
							data2: 'area-step'
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "step-before",
					},
					data: {
						columns: [
							["data1", 300, 350, 300, 20, 240, 100],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						types: {
							data1: "step",
							data2: 'area-step'
						}
					},
					line: {
						step: {
							type: "step-before",
							tooltipMatch: true,
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "step-after",
					},
					data: {
						columns: [
							["data1", 300, 350, 300, 20, 240, 100],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						types: {
							data1: "step",
							data2: 'area-step'
						}
					},
					line: {
						step: {
							type: "step-after",
							tooltipMatch: true
						}
					}
				}
			}
		],
		TimeseriesChart: {
			options: {
				data: {
					x: "x",
					//  xFormat: "%Y%m%d", // "xFormat" can be used as custom format of "x"
					columns: [
						["x", '2013-01-01', '2013-01-02', '2013-01-03', '2013-01-04', '2013-01-05', '2013-01-06'],
						// ["x", "20130101", "20130102", "20130103", "20130104", "20130105", "20130106"],
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 340, 200, 500, 250, 350]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries",
						tick: {
							format: '%Y-%m-%d'
						}
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["data3", 400, 500, 450, 700, 600, 500]
							]
						});
					}, 1000)
				];
			}
		},
		TreemapChart: [
			{
				options: {
					title: {
						text: "'binary' tile",
					},
					padding: {
						top: 10,
						bottom: 15
					},
					data: {
						columns: [
							["data1", 1300],
							["data2", 200],
							["data3", 500],
							["data4", 50],
							["data5", 100],
							["data6", 70],
							["data7", 200],
							["data8", 133],
							["data9", 220],
							["data10", 15],
						],
						type: "treemap",
						labels: {
							colors: "#fff"
						},
						onclick: function(d, i) {
							console.log("onclick", d, i);
						}
					},
					treemap: {
						label:{
							threshold: 0.03
						}
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.load({
								columns: [
									["data4", 1000],
									["data5", 280],
								],
								unload: ["data1"]
							});
						}, 1500)
					];
				}
			},
			{
				options: {
					title: {
						text: "'dice' tile",
					},
					padding: {
						top: 10,
						bottom: 15
					},
					data: {
						rows: [
							["data1", "data2", "data3", "data4"],
							[300, 200, 500, 380]
						],
						type: "treemap",
						order: "asc",
						labels: {
							colors: {
								data1: "red",
								data2: "#fff",
								data3: "blue",
								data4: "purple"
							},
							centered: true
						}
					},
					tooltip: {
						format: {
							value: function(value, ratio, id, index) { 
								return value;
							}
						}
					},
					treemap: {
						tile: "dice",
						label: {
							format: function(value, ratio, id) {
								return value;
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "'slice' tile",
					},
					padding: {
						top: 10
					},
					data: {
						json: [
							{"data1": 250, "data2": 200, "data3": 250, "data4": 150, "data5": 150}
						],
						keys: {
							value: ["data1", "data2", "data3", "data4", "data5"]
						},
						type: "treemap",
						labels: {
							centered: true,
							colors: "#000",
							backgroundColors: "yellow",
						},
						order: null
					},
					treemap: {
						tile: "slice"
					}
				}
			},
			{
				options: {
					title: {
						text: "label with image & text",
					},
					padding: {
						top: 10
					},
					data: {
						columns: [
							["data1", 50],
							["data2", 120],
							["data3", 90]
						],
						type: "treemap",
						labels: {
							image: {
								url: "./assets/{=ID}.svg",
								width: 40,
								height: 40
							},
							centered: true
						}
					}
				}
			}
		]
	},
	Axis: {
		AdditionalYAxis: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line",
					axes: {
						data1: "y",
						data2: "y2"
					}
				},
				axis: {
					y2: {
						show: true
					}
				}
			}
		},
		AxisEvalTextSize: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 50, 20, 10, 40, 15, 25]
						],
					},
					axis: {
						y2: {
							show: true
						}
					}
				},
				style: [
					"#axisEvalTextSize_1 .bb-axis-x text{font-size: 20px;}",
					"#AxisEvalTextSize_1 .bb-axis-y text{font-size: 35px;}",
					"#AxisEvalTextSize_1 .bb-axis-y2 text{font-size: 25px;}"
				]
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 50, 20, 10, 40, 15, 25]
						],
					},
					axis: {
						y2: {
							show: true
						},
						evalTextSize: function(text, id) {
						// specify manual axis text character size
						return {
							x: { w: 30, h: 30},
						    y: { w: 25, h: 20},
						    y2: { w: 15.5, h: 20}
						}[id];
						}
					}
				}
			}
		],
		AxisLabel: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250],
						["sample2", 130, 300, 200, 500, 250, 350]
					],
					type: "line",
					axes: {
						sample2: "y2"
					}
				},
				axis: {
					x: {
						label: 'X Label'
					},
					y: {
						label: 'Y Label'
					},
					y2: {
						show: true,
						label: 'Y2 Label'
					}
				}
			}
		},
		AxisLabelPosition: {
			options: {
				data: {
					columns: [
						["sample1", 30, 200, 100, 400, 150, 250],
						["sample2", 430, 300, 500, 400, 650, 250]
					],
					type: "line",
					axes: {
						sample1: "y",
						sample2: "y2"
					}
				},
				axis: {
					x: {
						label: {
							text: 'X Label',
							position: 'outer-center'
							// inner-right : default
							// inner-center
							// inner-left
							// outer-right
							// outer-center
							// outer-left
						}
					},
					y: {
						label: {
							text: 'Y Label',
							position: 'outer-middle'
							// inner-top : default
							// inner-middle
							// inner-bottom
							// outer-top
							// outer-middle
							// outer-bottom
						}
					},
					y2: {
						show: true,
						label: {
							text: 'Y2 Label',
							position: 'outer-middle'
							// inner-top : default
							// inner-middle
							// inner-bottom
							// outer-top
							// outer-middle
							// outer-bottom
						}
					}
				}
			}
		},
		AxisTooltip: [
			{
				options: {
					data: {
						columns: [
							["data1", 300, 350, 300, 120, 220, 250],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "line",
						axes: {
							data1: "y",
							data2: "y2"		
						}
					},
					axis: {
						tooltip: {
							backgroundColor: {
								x: "red",
								y: "blue",
								y2: "green"
							}
						},
						y2: {
							show: true
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 300, 350, 300, 120, 220, 250],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "line"
					},
					axis: {
						rotated: true,
						tooltip: {
							backgroundColor: {
								x: "red",
								y: "blue"
							}
						},
						y2: {
							show: true
						}
					}
				}
			}		
		],
		ForceAsSingle: [
			{
				description: "Force the x axis to interact as single rather than multiple x axes.",
				options: {
					data: {
						columns: [
							["data1", 300, 350, 300, 120, 220, 250],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "scatter"
					},
					axis: {
						x: {
							forceAsSingle: true
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["x1", 1, 3, 6, 7, 9],
							["x2", 2, 4, 6, 8, 10],
							["data1", 300, 350, 300, 120, 220, 250],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "line",
						xs: {
							data1: "x1",
							data2: "x2"
						}
					},
					axis: {
						x: {
							forceAsSingle: true
						}
					}
				}
			},
		],
		CategoryAxis: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250, 50, 100, 250]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "category",
						categories: ["cat1", "cat2", "cat3", "cat4", "cat5", "cat6", "cat7", "cat8", "cat9"]
					}
				}
			}
		},
		HideTickLineText: {
			options: {
				data: {
					columns: [
						["data1", 90, 100, 140, 200, 100, 400, 90, 100, 140, 200, 100, 400],
						["data2", 130, 40, 200, 310, 230, 325, 163, 230, 222, 240, 160, 310]
					],
					types: {
						data1: "bar",
						data2: "area-spline"
					}
				},
				axis: {
					x: {
						tick: {
							show: false,
							text: {
								show: false
							}
						}
					},
					y: {
						tick: {
							show: false,
							text: {
								show: false
							}
						}
					},
					y2: {
						show: true,
						tick: {
							show: false,
							text: {
								show: false
							}
						}
					}
				}
			}
		},
		IndexedAxis: [
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", 495, 940, 1500, 3000, 4500, 6000, 7500, 9000, 10500, 12000, 13500, 15000],
							["data", 47.911, 47.915, 48.437, 49.117, 49.583, 50.28, 51.712, 53.103, 54.456, 55.955, 56.752, 56.851]
						],
						type: "line"
					},
					axis: {
						x: {
							tick: {
								culling: false
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", 0.1, 0.3, 0.6, 0.9, 10],
							["data1", 4, 1, 6, 8, 10]
						  ],
						  type:"line"
					  },
					  axis: {
						x: {
							tick: {
								values: [0, 2.5, 5, 7.5, 10]
							}
						}
					}
				}
			}
		],
		InvertedAxis: [
			{
				options: {
					title: {
						text: "inverted timeseries x Aaxis"
					},
					data: {
						x: "x",
						columns: [
							["x", "2023-01-01", "2023-01-02", "2023-01-03", "2023-01-04", "2023-01-06"],
							["data1", 30, 200, 100, 400, 150]
						],
						type: "line"
					},
					axis: {
						x: {
							inverted: true,
							type: "timeseries",
							tick: {
								format: "%Y-%m-%d"
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "inverted indexed x & y Aaxis"
					},
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150],
							["data2", 330, 150, 210, 330, 270]
						],
						types: {
							data1: "bar",
							data2: "area-spline"
						}
					},
					axis: {
						x: {
							inverted: true
						},
						y: {
							inverted: true
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "inverted category x Aaxis"
					},
					data: {
						x: "x",
						columns: [
							["x", "Type A", "Type B", "Type C", "Type D", "Type E"],
							["data1", 130, 300, 200, 300, 260],
							["data2", 30, 200, 100, 400, 150]
						],
						type: "line",
						axes: {
							data1: "y",
							data2: "y2"
						}
					},
					axis: {
						x: {
							inverted: true,
							type: "category"
						},
						y2: {
							show: true,
							inverted: true
						}
					}
				}
			}
		],
		LogScales: {
			options: {
				data: {
					x: "x"  ,
					columns: [
						["x", 100, 395, 740, 1500, 3000, 4500],
						["data1", 210, 1150, 12000, 100000, 1000000],
						["data2", 100, 200, 150, 90, 250]
					],
					axes: {
						data1: "y",
						data2: "y2"
					},
					types: {
					  data1: "bar",
					  data2: "line"
					}
				  },
				  axis: {
					x: {
						type: "log",
						min: 50,
						max: 6000
					},
					y: {
					  type: "log",
					  max: 100000000
					},
					y2: {
						show: true,
						type: "indexed",
						min: 30,
						max: 300
					}
				}
			}
		},
		MultiAxes: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150],
							["data2", 50, 20, 10, 40, 15]
						],
						type: "line"
					},
					axis: {
						//rotated: true,
						x: {
							axes: [
								{
									tick: {
										outer: false,
										count: 9
									}
								},
								{
									tick: {
										values: [0.3, 1.4, 2.6, 3.1, 3.9]
									}
								}
							]
						},
						y: {
							axes: [
								{
									tick: {
										format: function(x) { return x +"%"; },
										count: 2
									}
								}
							]
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150],
							["data2", 50, 20, 10, 40, 15]
						],
						type: "bar",
						axes: {
							data1: "y2",
							data2: "y2",
						}
					},
					axis: {
						rotated: true,
						y: {
							show: false
						},
						y2: {
							show: true,
							axes: [
								{
									tick: {
										outer: false,
										format: function(x) { return x +"%"; },
										count: 2
									}
								}
							]
						}
					}
				}
			},
		],
		MultiAxesDomain: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150],
						["data2", 50, 20, 10, 40, 15]
					],
					type: "line",
					axes: {
						data1: "y",
						data2: "y2"
					},
				},
				clipPath: false,
				axis: {
					y: {
						min: 0,
						padding: {
							top: 0,
							bottom: 0
						},
						axes: [
							{
								domain: [500, 1000]
							}
						]
					},
					y2: {
						show: true,
						min: 0,
						padding: {
							top: 0,
							bottom: 0
						},
						axes: [
							{
								domain: [0, 500],
								tick: {
									count: 5
								}
							}
						]
					}
				}
			}
		},
		PaddingForYAxis: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line",
					axes: {
						data1: "y",
						data2: "y2"
					}
				},
				axis: {
					y: {
						padding: {top: 200, bottom: 0}
					},
					y2: {
						padding: {top: 100, bottom: 100},
						show: true
					}
				}
			}
		},
		StepSizeForYAxis: {
			options: {
				data: {
					columns: [
						["data1", 40, 30, 30, 40, 250],
						["data2", 130, 100, 140, 200, 150]
					],
					type: "line",
					axes: {
						data2: "y2"
					}
				},
				axis: {
					y: {
						tick: {
							stepSize: 33
						}
					},
					y2: {
						show: true,
						tick: {
							stepSize: 20
						}
					}
				}
			}
		},
		TickInner: [
			{
				options: {
					data: {
						columns: [
							["data1", 300, 350, 300, 120, 80, 100],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "line"
					},
					axis: {
						x: {
							tick: {
								inner: true
							}
						},
						y: {
							tick: {
								inner: true
							}
						},
						y2: {
							show: true,
							tick: {
								inner: true
							}
						}
					}
				}
			}
		],
		RangeForYAxis: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				axis: {
					y: {
						max: 400,
						min: -400
						// Range includes padding, set 0 if no padding needed
						// padding: {top:0, bottom:0}
					}
				}
			}
		},
		RotatedAxis: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					types: {
						data1: "bar",
						data2: "line"
					}
				},
				axis: {
					rotated: true
				}
			}
		},
		RotatedAxisGroupedBar: {
			options: {
				data: {
					columns: [
						["Male", -83, -143, -100, -120, -150, -85],
						["Female", 130, 100, 140, 175, 150, 50]
					],
					type: "bar",
					groups: [["Male", "Female"]],
					labels: {
						format: function(v, id) {
							return Math.abs(v);
						}
					}
				},
				axis: {
					rotated: true,
					x: {
						show: false
					},
					y: {
						tick: {
							format: function(v) {
								return Math.abs(v);
							}
						}
					}
				},
				grid: {
					y: {
						show: true,
						lines: [
							{
								value: 0,
								class: "base-line"
							},
						]
					}
				},
				tooltip: {
					format: {
						value: function(v) {
							return Math.abs(v);
						}
					}
				}
			},
			style: [
				"#rotatedAxisGroupedBar .base-line line { stroke-width: 3px; stroke: #000; }"
			]
		},
		RotateXAxisTickText: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", "www.somesitename1.com", "www.somesitename2.com", "www.somesitename3.com", "www.somesitename4.com", "www.somesitename5.com", "www.somesitename6.com", "www.somesitename7.com", "www.somesitename8.com", "www.somesitename9.com", "www.somesitename10.com", "www.somesitename11.com", "www.somesitename12.com"],
						["pv", 90, 100, 140, 200, 100, 400, 90, 100, 140, 200, 100, 400]
					],
					type: "bar"
				},
				axis: {
					x: {
						type: "category",
						tick: {
							rotate: -70,
							multiline: false,
							tooltip: true
						}
					}
				}
			}
		},
		XAxisTickAutorotate: [
			{
				options: {
					title: {
						text: "Category type x Axis"
					},
					data: {
						x: "x",
						columns: [
							["x", "CATEGORY 0000", "CATEGORY 0001", "CATEGORY 0002", "CATEGORY 0003", "CATEGORY 0004", "CATEGORY 0005"],
							["pv", 30, 200, 100, 400, 150, 250],
						],
						type: "line"
					},
					axis: {
						x: {
							type: "category",
							tick: {
								fit: true,
								multiline: false,
								autorotate: true,
								rotate: 15,
								culling: false
							},
							clipPath: false
						}
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.resize({width: window.innerWidth * 0.4});
						}, 1000),

						setTimeout(function() {
							chart.resize();
						}, 3000)
					];
				}
			},
			{
				options: {
					title: {
						text: "Timeseries type x Axis"
					},
					data: {
						json: {
							Temperature: ["29.39", "29.7", "29.37", "28.87", "28.62", "27.72", "27.61", "27.82", "27.48", "26.78", "26.62", "26.64", "26.29", "26.01", "25.84", "25.07", "24.85", "24.01", "23.83", "22.8", "23", "22.64", "22.77", "22.64"],
							x: [
								"01-01-2018 00:00",
								"02-01-2018 00:00",
								"03-01-2018 00:00",
								"04-01-2018 00:00",
								"05-01-2018 00:00",
								"06-01-2018 00:00",
								"07-01-2018 00:00",
								"08-01-2018 00:00",
								"09-01-2018 00:00",
								"10-01-2018 00:00",
								"11-01-2018 00:00",
								"12-01-2018 00:00",
								"01-01-2019 00:00",
								"02-01-2019 00:00",
								"03-01-2019 00:00",
								"04-01-2019 00:00",
								"05-01-2019 00:00",
								"06-01-2019 00:00",
								"07-01-2019 00:00",
								"08-01-2019 00:00",
								"09-01-2019 00:00",
								"10-01-2019 00:00",
								"11-01-2019 00:00",
								"12-01-2019 00:00"
							]
						},
						x: "x",
						type: "area",
						xFormat: "%m-%d-%Y %H:%M"
					},
					axis: {
						x: {
							type: "timeseries",
							tick: {
								fit: true,
								multiline: false,
								autorotate: true,
								rotate: 15,
								culling: false,
								count: 8,
								format: "%m-%d-%Y %H:%M:%S"
							},
							clipPath: false
						}
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() {
							chart.resize({width: window.innerWidth * 0.4});
						}, 1000),

						setTimeout(function() {
							chart.resize();
						}, 3000)
					];
				}
			}
		],
		XAxisTickCount: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", '2013-01-01', '2013-01-02', '2013-01-03', '2013-01-04', '2013-01-05', '2013-01-06', '2013-01-07', '2013-01-08', '2013-01-09', '2013-01-10', '2013-01-11', '2013-01-12'],
						["sample", 30, 200, 100, 400, 150, 250, 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries",
						tick: {
							count: 4,
							format: '%Y-%m-%d'
						}
					}
				}
			}
		},
		XAxisTickCulling: [
			{
				options: {
					data: {
						columns: [
							["sample", 30, 200, 100, 400, 150, 250, 30, 200, 100, 400, 150, 250, 30, 200, 100, 400, 150, 250, 200, 100, 400, 150, 250]
						],
						type: "line"
					},
					axis: {
						x: {
							type: "category",
							tick: {
								culling: {
									max: 4 // the number of tick texts will be adjusted to less than this value
								}
								// for normal axis, default on
								// for category axis, default off
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Culling to start from the first tick",
					},
					data: {
						x: 'periods',
						type: "line",
						columns: [
							["periods", '1999', '2000', '2001', '2002', '2003','2004','2005', '2006', '2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015','2016'],
							["data1", 0, 70, 200, 100, 170, 150, 350, 320, 200, 100, 170, 150, 250, 30, 200, 100, 170, 390],
						]
					},
					axis: {
						x: {
							tick: {
								outer: false,
								culling: {
									max: 6
								}
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Culling to start from the last('reversed' way) tick",
					},
					data: {
						x: 'periods',
						type: "line",
						columns: [
							["periods", '1999', '2000', '2001', '2002', '2003','2004','2005', '2006', '2007', '2008', '2009', '2010', '2011', '2012', '2013', '2014', '2015','2016'],
							["data1", 0, 70, 200, 100, 170, 150, 350, 320, 200, 100, 170, 150, 250, 30, 200, 100, 170, 390],
						]
					},
					axis: {
						x: {
							tick: {
								outer: false,
								culling: {
									max: 6,
									reverse: true
								}
							}
						}
					}
				}
			}
		],
		XAxisTickFitting: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", '2013-10-31', '2013-12-31', '2014-01-31', '2014-02-28'],
						["sample", 30, 100, 400, 150]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries",
						tick: {
							fit: true,
							format: "%e %b %y"
						}
					}
				}
			}
		},
		XAxisTickFormat: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", '2010-01-01', '2011-01-01', '2012-01-01', '2013-01-01', '2014-01-01', '2015-01-01'],
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries",
						tick: {
							format: function(x) {
							// format string is also available for timeseries data
							// format: "%Y"
							return x.getFullYear();
							}
						}
					}
				}
			}
		},
		XAxisTickInner: [
			{
				options: {
					data: {
						x: "x",
						xFormat: "%Y",
						columns: [
							["x", "2020", "2021", "2022", "2023", "2024"],
							["data1", 30, 200, 100, 400, 150],
							["data2", 130, 340, 200, 500, 250]
						],
						type: "line"
				  },
				  axis: {
					x: {
						type: "timeseries",
						tick: {
							format: "%Y-%m-%d %H:%M:%S"
						}
					}, 
					y: {
						show: false
					}
				  }
				}
			},
			{
				options: {
					title: {
						text: "axis.x.tick.text.inner = true",
						padding: {
							top: 20
						}
					},
					data: {
						x: "x",
						xFormat: "%Y",
						columns: [
							["x", "2020", "2021", "2022", "2023", "2024"],
							["data1", 30, 200, 100, 400, 150],
							["data2", 130, 340, 200, 500, 250]
						],
						type: "line"
				  },
				  axis: {
					x: {
						type: "timeseries",
						tick: {
							text: {
								inner: true
							},
							format: "%Y-%m-%d %H:%M:%S"
						}
					}, 
					y: {
						show: false
					}
				  }
				}
			},
			{
				options: {
					title: {
						text: "axis.x.tick.text.inner.last = true",
						padding: {
							top: 20
						}
					},
					data: {
						x: "x",
						xFormat: "%Y",
						columns: [
							["x", "2020", "2021", "2022", "2023", "2024"],
							["data1", 30, 200, 100, 400, 150],
							["data2", 130, 340, 200, 500, 250]
						],
						type: "line"
				  },
				  axis: {
					x: {
						type: "timeseries",
						tick: {
							text: {
								inner: {
									last: true
								}
							},
							format: "%Y-%m-%d %H:%M:%S"
						}
					}, 
					y: {
						show: false
					}
				  }
				}
			}
		],
		XAxisTickMultiline: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", "First Q\n2018", "Second\nQ 2018", "3Q\nYear\n2018", "Forth\nQuarter\n2018"],
						["data", 30, 100, 400, 150]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "category"
					}
				}
			}
		},
		XAxisTickPosition: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", "John", "Aron", "David", "Chris", "Tyler", "Mike"],
						["data1", 130, 200, 320, 400, 530, 750],
						["data2", 130, 10, 130, 200, 150, 250],
						["data3", 130, 50, 10, 200, 250, 150]
					],
					type: "bar",
					groups: [["data1", "data2", "data3"]]
				},
				axis: {
					rotated: true,
					x: {
						type: "category",
						clipPath: false,
						inner: false,
						tick: {
							text: {
								position: {
									x: 35,
									y: -23
								}
							}
						}
					},
					y: {
						show: false
					}
				}
			},
			style: [
				"#xAxisTickPosition .bb-axis-x line, #xAxisTickPosition .bb-axis-x path { visibility: hidden; }"
			]
		},
		XAxisTickTimeseries: {
			description: "Drag over the chart area and check out the x Axis tick text label",
			options: {
				data: {
					x: "x",
					json: {
						"Temperature": [
						"29.39",
							"29.7",
							"29.37",
							"28.87",
							"28.62",
							"27.72",
							"27.61",
							"27.82",
							"27.48",
							"26.78",
							"26.62",
							"26.64",
							"26.29",
							"26.01",
							"25.84",
							"25.07",
							"24.85",
							"24.01",
							"23.83",
							"22.8",
							"23",
							"22.64",
							"22.77",
							"22.64",
							"22.64",
							"22.62",
							"22.51",
							"21.42",
							"21.18",
							"20.93",
							"20.66",
							"20.48",
							"20.7",
							"21.24",
							"22.14",
							"22.78",
							"23.43",
							"23.16",
							"27.48",
							"26.78",
							"26.62",
							"26.64",
							"26.29",
							"26.01",
							"25.84",
							"25.07",
							"24.85",
							"24.01"
						],
						"x": [
					"01-01-2015 00:00",
					"02-01-2015 00:00",
					"03-01-2015 00:00",
					"04-01-2015 00:00",
					"05-01-2015 00:00",
					"06-01-2015 00:00",
					"07-01-2015 00:00",
					"08-01-2015 00:00",
					"09-01-2015 00:00",
					"10-01-2015 00:00",
					"11-01-2015 00:00",
					"12-01-2015 00:00",
					"01-01-2016 00:00",
					"02-01-2016 00:00",
					"03-01-2016 00:00",
					"04-01-2016 00:00",
					"05-01-2016 00:00",
					"06-01-2016 00:00",
					"07-01-2016 00:00",
					"08-01-2016 00:00",
					"09-01-2016 00:00",
					"10-01-2016 00:00",
					"11-01-2016 00:00",
					"12-01-2016 00:00",
					"01-01-2017 00:00",
					"02-01-2017 00:00",
					"03-01-2017 00:00",
					"04-01-2017 00:00",
					"05-01-2017 00:00",
					"06-01-2017 00:00",
					"07-01-2017 00:00",
					"08-01-2017 00:00",
					"09-01-2017 00:00",
					"10-01-2017 00:00",
					"11-01-2017 00:00",
					"12-01-2017 00:00",
					"01-01-2018 00:00",
					"02-01-2018 00:00",
					"03-01-2018 00:00",
					"04-01-2018 00:00",
					"05-01-2018 00:00",
					"06-01-2018 00:00",
					"07-01-2018 00:00",
					"08-01-2018 00:00",
					"09-01-2018 00:00",
					"10-01-2018 00:00",
					"11-01-2018 00:00",
					"12-01-2018 00:00"
						]
					},
					type: "area",
					xFormat: "%m-%d-%Y %H:%M",
				},
				axis: {
					x: {
						tick: {
							fit: false,
							count: 5,
						},
						type: "timeseries"
					}
				},
				zoom: {
					enabled: "zoom()",
					type: "drag"
				},
				tooltip: {
					format: {
						title: function(x) {
							return d3.timeFormat("%Y-%m-%d")(x);
						}
					}
				},
				point: {
					focus: {
						only: true
					}
				}
			}
		},
		XAxisTickValues: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", '2013-01-01', '2013-01-02', '2013-01-03', '2013-01-04', '2013-01-05', '2013-01-06', '2013-01-07', '2013-01-08', '2013-01-09', '2013-01-10', '2013-01-11', '2013-01-12'],
						["sample", 30, 200, 100, 400, 150, 250, 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries",
						tick: {
							// this also works for non timeseries data
							values: ['2013-01-05', '2013-01-10']
						}
					}
				}
			}
		},
		XAxisTimezone: {
			options: {
				data: {
					x: "x",
					xFormat: "%Y",
					columns: [
						["x", "2010", "2011", "2012", "2013", "2014", "2015"],
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 340, 200, 500, 250, 350]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries",
						// if true, treat x value as localtime (Default)
						// if false, convert to UTC internally
						localtime: false,
						tick: {
							format: "%Y-%m-%d %H:%M:%S"
						}
					}
				}
			}
		},
		YAxisTickCulling: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250, 30, 200, 100, 400, 150, 250, 30, 200, 100, 400, 150, 250, 200, 100, 400, 150, 250],
						["data2", 130, 100, 200, 250, 250, 150, 230, 300, 200, 300, 250, 150, 330, 100, 200, 100, 350, 50, 100, 200, 300, 250, 150]
					],
					axes: {
						data2: "y2"
					},
					types: {
						data1: "bar",
						data2: "line"
					}
				},
				axis: {
					y: {
						tick: {
							culling: {
								max: 3
							}
						}
					},
					y2: {
						show: true,
						tick: {
							culling: true
						}
					}
				}
			}
		},
		YAxisTickFormat: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 2500]
					],
					type: "line"
				},
				axis: {
					y: {
						tick: {
							format: function(x) { return d3.format("$,")(x); }
						}
					}
				}
			}
		},

	},
	Data: {
		ColumnOrientedData: {
			options: {
				data: {
					columns: [
						["data1", 30, 20, 50, 40, 60, 50],
						["data2", 200, 130, 90, 240, 130, 220],
						["data3", 300, 200, 160, 400, 250, 250]
					],
					type: "line"
				}
			}
		},
		RowOrientedData: {
			options: {
				data: {
					rows: [
						["data1", "data2", "data3"],
						[90, 120, 300],
						[40, 160, 240],
						[50, 200, 290],
						[120, 160, 230],
						[80, 130, 300],
						[90, 220, 320]
					],
					type: "line"
				}
			}
		},
		JSONData: {
			options: {
				data: {
					json: {
						data1: [30, 20, 50, 40, 60, 50],
						data2: [200, 130, 90, 240, 130, 220],
						data3: [300, 200, 160, 400, 250, 250]
					},
					type: "line"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						var options = {
							bindto: "#JSONData",
							data: {
								type: "line",
								json: [
									{name: "www.site1.com", upload: 200, download: 200, total: 400},
									{name: "www.site2.com", upload: 100, download: 300, total: 400},
									{name: "www.site3.com", upload: 300, download: 200, total: 500},
									{name: "www.site4.com", upload: 400, download: 100, total: 500}
								],
								keys: {
									// x: "name", // it's possible to specify "x" when category axis
									value: ["upload", "download"],
								}
							},
							axis: {
								x: {
									// type: "category"
								}
							}
						};

						chart = bb.generate(billboardDemo.applyRenderMode(options));
					}, 1000),

					setTimeout(function() {
						chart.load({
							json: [
								{name: "www.site1.com", upload: 800, download: 500, total: 400},
								{name: "www.site2.com", upload: 600, download: 600, total: 400},
								{name: "www.site3.com", upload: 400, download: 800, total: 500},
								{name: "www.site4.com", upload: 400, download: 700, total: 500}
							],
							keys: {
								value: ["upload", "download"]
							}
						});
					}, 2000)
				];
			}
		},
		DataFromURL: {
			options: {
				data: {
					url: "./data/test.csv",
					type: "line"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							url: "./data/test.json",
							mimeType: "json",
							type: "bar"
						});
					}, 1000)
				];
			}
		},
		CategoryData: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", "www.site1.com", "www.site2.com", "www.site3.com", "www.site4.com"],
						["download", 30, 200, 100, 400],
						["loading", 90, 100, 140, 200]
					],
					groups: [
						["download", "loading"]
					],
					type: "bar"
				},
				axis: {
					x: {
						type: "category" // this needed to load string x value
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["x", "www.siteA.com", "www.siteB.com", "www.siteC.com", "www.siteD.com"],
								["download", 130, 200, 150, 350],
								["loading", 190, 180, 190, 140]
							],
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							columns: [
								["x", "www.siteE.com", "www.siteF.com", "www.siteG.com"],
								["download", 30, 300, 200],
								["loading", 90, 130, 240]
							],
						});
					}, 2000),

					setTimeout(function() {
						chart.load({
							columns: [
								["x", "www.site1.com", "www.site2.com", "www.site3.com", "www.site4.com"],
								["download", 130, 300, 200, 470],
								["loading", 190, 130, 240, 340]
							],
						});
					}, 3000),

					setTimeout(function() {
						chart.load({
							columns: [
								["download", 30, 30, 20, 170],
								["loading", 90, 30, 40, 40]
							],
						});
					}, 4000),

					setTimeout(function() {
						chart.load({
							url: './data/string_x.csv'
						});
					}, 5000)
				];
			}
		},
		LoadData: {
			options: {
				data: {
					url: './data/test.csv',
					type: "line"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							url: './data/test2.csv'
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data1", 130, 120, 150, 140, 160, 150],
								["data4", 30, 20, 50, 40, 60, 50]
							],
							unload: ["data2", "data3"]
						});
					}, 2000),

					setTimeout(function() {
						chart.load({
							rows: [
								["data2", "data3"],
								[120, 300],
								[160, 240],
								[200, 290],
								[160, 230],
								[130, 300],
								[220, 320]
							],
							unload: "data4"
						});
					}, 3000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data4", 30, 20, 50, 40, 60, 50, 100, 200]
							],
							type: "bar"
						});
					}, 4000),

					setTimeout(function() {
						chart.unload({
							ids: "data4"
						});
					}, 5000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data2", null, 30, 20, 50, 40, 60, 50]
							]
						});
					}, 6000),

					setTimeout(function() {
						chart.unload();
					}, 7000),

					setTimeout(function() {
						chart.load({
							rows: [
								["data4", "data2", "data3"],
								[90, 120, 300],
								[40, 160, 240],
								[50, 200, 290],
								[120, 160, 230],
								[80, 130, 300],
								[90, 220, 320]
							],
							type: "bar"
						});
					}, 8000),

					setTimeout(function() {
						chart.load({
							rows: [
								["data5", "data6"],
								[190, 420],
								[140, 460],
								[150, 500],
								[220, 460],
								[180, 430],
								[190, 520]
							],
							type: "line"
						});
					}, 9000),

					setTimeout(function() {
						chart.unload({
							ids: ["data2", "data3"]
						});
					}, 10000)
				];
			}
		},
		DataName: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line",
					names: {
						data1: 'Name 1',
						data2: 'Name 2'
					}
				}
			}
		},
		DataColor: {
			options: {
				data: {
					columns: [
						["data1", 30, 20, 50, 40, 60, 50],
						["data2", 200, 130, 90, 240, 130, 220],
						["data3", 300, 200, 160, 400, 250, 250]
					],
					type: "bar",
					colors: {
						data1: "#ff0000",
						data2: "#00ff00",
						data3: "#0000ff"
					},
					color: function(color, d) {
						// d will be "id" when called for legends
						return (d.id && d.id === "data3") ?
							d3.rgb(color).darker(d.value / 150).toString() : color;
					}
				}
			}
		},
		DataOrder: {
			options: {
				data: {
					columns: [
						["data1", 130, 200, 320, 400, 530, 750],
						["data2", -130, 10, 130, 200, 150, 250],
						["data3", -130, -50, -10, -200, -250, -150]
					],
					type: "bar",
					groups: [
						["data1", "data2", "data3"]
					],
					order: "desc" // stack order by sum of values descendantly. this is default.
					// order: "asc"  // stack order by sum of values ascendantly.
					// order: null   // stack order by data definition.
				},
				grid: {
					y: {
						lines: [{value: 0}]
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["data4", 1200, 1300, 1450, 1600, 1520, 1820]
							]
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							columns: [
								["data5", 200, 300, 450, 600, 520, 820]
							]
						});
					}, 2000),

					setTimeout(function() {
						chart.groups([
							["data1", "data2", "data3", "data4", "data5"]
						]);
					}, 3000)
				];
			}
		},
		DataLabel: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, -200, -100, 400, 150, 250],
							["data2", -50, 150, -150, 150, -50, -150],
							["data3", -100, 100, -40, 100, -150, -50]
						],
						groups: [
							["data1", "data2"]
						],
						type: "bar",
						labels: true
					},
					grid: {
						y: {
							lines: [{value: 0}]
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 230, -200, 400],
							["data2", -250, 350, -170],
							["data3", -123, 100, -240]
						],
						groups: [
							["data1", "data2"]
						],
						type: "bar",
						labels: {
							colors: "white",
							centered: true
						}
					},
					grid: {
						y: {
							lines: [{value: 0}]
						}
					}
				}
			}
		],
		DataLabelBorder: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 50, 150, 150, 150, 50, 150],
							["data3", 100, 100, 40, 100, 150, 50]
						],
						types: {
							data1: "line",
							data2: "area",
							data3: "bar"
						},
						labels: {
							border: {
								padding: "3 5",
								radius: 0,
								strokeWidth: 1,
								stroke: "#ccc",
								fill: "none"
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 130, 280, 200, 300, 250, 180]
						],
						type: "bar",
						labels: {
							position: {
								y: -15
							},
							border: {
								padding: {
									top: 5,
									bottom: 7,
									left: 10,
									right: 15
								},
								radius: 13,
								fill: "none",
								stroke: "#000",
								strokeWidth: 2
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 200, 350, 150, 400, 300, 220],
							["data2", 180, 200, 300, 180, 250, 350]
						],
						type: "bar",
						labels: {
							border: {
								padding: 7,
								radius: 5,
								strokeWidth: 2,
								stroke: "#ff6b6b",
								fill: "rgba(255, 255, 255, 1)"
							}
						}
					},
					axis: {
						rotated: true
					}
				}
			}
		],
		DataLabelColors: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, -200, -100, 400, 150, 250],
							["data2", -50, 150, -150, 150, -50, -150],
						],
						type: "bar",
						labels: {
							backgroundColors: "yellow",
							colors: "red"
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, -200, -100, 400, 150, 250],
							["data2", -50, 150, -150, 150, -50, -150],
						],
						type: "line",
						labels: {
							backgroundColors: {
								data1: "rgba(0, 0, 0, 0.2)"
							},
							colors: {
								data1: "fuchsia",
								data2: "blue"
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 100, 150, 300],
							["data2", 130, 210, 140],
							["data3", 220, 150, 50]
						],
						type: "bar",
						labels: {
							colors: function(color, d) { return d.value > 200 ? "cyan" : color; }
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, -200, -100],
							["data2", -50, 150, -150]
						],
						type: "bar",
						labels: {
							backgroundColors: function(color, d) {
								return d.id === "data1" ? color : "green";
							},
							colors: "white"
						}
				  }
				}
			}
		],
		DataLabelFormat: {
			options: {
				data: {
					columns: [
						["data1", 30, -200, -100, 400, 150, 250],
						["data2", -50, 150, -150, 150, -50, -150],
						["data3", -100, 100, -40, 100, -150, -50]
					],
					groups: [
						["data1", "data2"]
					],
					type: "bar",
					labels: {
						// format: function(v, id, i, j) { return "Default Format"; },
						format: {
							data1: function(x) { return d3.format('$')(x); }
							// data1: function(v, id, i, j) { return "Format for data1"; },
						}
					}
				},
				grid: {
					y: {
						lines: [{value: 0}]
					}
				}
			}
		},
		DataLabelImage: [
			{
				options: {
					data: {
						columns: [
							["data1", 100, 200, 150, 300, 250],
							["data2", 80, 180, 120, 280, 200]
						],
						type: "bar",
						labels: {
							colors: "#fff",
							image: {
								url: "./assets/data1.svg",
								width: 30,
								height: 30,
								pos: {
									y: -5
								}
							},
							centered: true
						}
					},
					bar: {
						width: {
							ratio: 0.6
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 120],
							["data3", 90]
						],
						type: "treemap",
						labels: {
							colors: "#fff",
							centered: true,
							image: {
								url: "./assets/{=ID}.svg",
								width: 40,
								height: 40
							}
						}

					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250, 50, 100, 250],
							["data2", 130, 100, 140, 200, 150, 50, 80, 70, 180]
						],
						type: "line",
						labels: {
							image: function(v) {						
							if (v > 200) {
							  return {
								url: "./assets/data1.svg",
								width: 30,
								height: 30
							  };
							} else if (v > 100) {
							  return {
								url: "./assets/data2.svg",
								width: 20,
								height: 20
							  };
							} else {
							  return {
								url: "./assets/data3.svg",
								width: 15,
								height: 15
							  };
							}
						  }
						}
					}
				}
			}
		],
		DataLabelMultiline: {
			options: {
				data: {
					columns: [
						["data1", 30,400, -200, -100,  150, 250],
					],
					type: "line",
					labels: {
						format: function(v, id ,i, j) { return v > 0 ? "Ipsum is\nsimply dummy text" : "Lorem Ipsum is simply dummy text"; }
					}
				}
			}
		},
		DataLabelPosition: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, -200, -100, 400, 150, 250]
						],
						type: "line",
						labels: {
							position: {
								x: -25,
								y: 5
							}
						}
					},
					axis: {
						x: {
							type: "category"
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 150, 240, 400, 300, 200],
							["data2", 80, 120, 300, 240, 115]
						],
						type: "spline",
						labels: {
							show: true,
							position: {
								data1: {x: 3, y: -10},
								data2: {x: 3, y: 30}
							}
						}
					},
					axis: {
						x: {
							padding: {
								left: 0.5,
								right: 0.5
							}
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 150, 240, 400, 350, 300],
							["data2", 80, 10, 200, 240, 100]
						],
						type: "step",
						labels: {
							show: true,
							position: function(type, v, id, i, texts) {
						let pos = 0;
						const len = texts.size() / 2 - 1;
			
						if (type === "x" && (i === 0 || i === len)) {
							pos = i === 0 ? 20 : -20;
						}
			
						return pos;
							}
						}
					}
				}
			}
		],
		DataLabelRotate: {
			options: {
				data: {
					columns: [
						["data1", 30, -200, -100, 400, 150, 250]
					],
					type: "bar",
					labels: {
						rotate: 90
					}
				},
				axis: {
					x: {
						type: "category"
					}
				}
			}
		},
		DataSelection: {
			description: "For selection, click data point or drag over data points",
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 230, 280, 320, 218, 250, 150]
					],
					type: "line",
					selection: {
						enabled: "selection()",
						draggable: true
					}
				}
			}
		},
		DataStackNormalized: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 280, 951, 400, 150, 546, 4528],
							["data2", 130, 357, 751, 400, 150, 250, 3957],
							["data3", 30, 280, 320, 218, 150, 150, 5000]
						],
						type: "area",
						groups: [
							["data1", "data2", "data3"]
						],
						stack: {
							normalize: true
						}
					},
					clipPath: false
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "Item1", "Item2", "Item3", "Item4", "Item5", "Item6", "Item7"],
							["data1", 30, 280, 951, 400, 150, 546, 4528],
							["data2", 130, 357, 751, 400, 150, 250, 3957],
							["data3", 30, 280, 320, 218, 150, 150, 5000]
						],
						type: "bar",
						groups: [
							["data1", "data2", "data3"]
						],
						stack: {
							normalize: true
						}
					},
					axis: {
						x: {
							type: "category"
						}
					}
				}
			}
		],
		DataStackNormalizedGroup: [
			{
				options: {
					title: {
						text: "Normalize per group - Multiple groups"
					},
					data: {
						columns: [
							["data1", 100, 200, 150, 300],
							["data2", 200, 400, 350, 200],
							["data3", 50, 100, 80, 120],
							["data4", 150, 200, 220, 180]
						],
						type: "bar",
						groups: [
							["data1", "data2"],
							["data3", "data4"]
						],
						stack: {
							normalize: {
								perGroup: true
							}
						}
					},
					axis: {
						y: {
							label: {
								text: "Percentage (%)",
								position: "outer-middle"
							}
						}
					},
					tooltip: {
						format: {
							title: function(x) { return "Index " + x; }
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Normalize per group - With non-grouped data"
					},
					data: {
						columns: [
							["data1", 100, 200, 150, 300],
							["data2", 200, 400, 350, 200],
							["data3", 50, 100, 80, 120]
						],
						type: "bar", 
						types: {
							"data3": "line"
						},
						groups: [
							["data1", "data2"]
						],
						stack: {
							normalize: {
								perGroup: true
							}
						},
						axes: {
							data3: "y2"
						}
					},
					axis: {
						y: {
							label: {
								text: "Grouped: % | Non-grouped: Absolute",
								position: "outer-middle"
							}
						},
						y2: {
							show: true
						}
					},
					tooltip: {
						format: {
							title: function(x) { return "Index " + x; }
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Normalize per group - Area chart"
					},
					data: {
						columns: [
							["data1", 30, 280, 951, 400, 150],
							["data2", 130, 357, 751, 400, 150],
							["data3", 50, 100, 200, 150, 80],
							["data4", 100, 200, 300, 250, 120]
						],
						types: {
							data1: "area",
							data2: "area",
							data3: "bar",
							data4: "bar",
						},
						groups: [
							["data1", "data2"],
							["data3", "data4"]
						],
						stack: {
							normalize: {
								perGroup: true
							}
						}
					},
					clipPath: false
				}
			}
		],
		DataXSort: [
			{
				options: {
					title: {
						text: "data.xSort = true"
					},
					data: {
						x: "x",
						columns: [
							["x", 5, 2, 1, 4, 3],
							["data1", 30, 280, 951, 400, 150],
							["data2", 130, 357, 751, 200, 350]
						],
						type: "line"
					}
				}
			},
			{
				options: {
					title: {
						text: "data.xSort = false"
					},
					data: {
						x: "x",
						xSort: false,
						columns: [
							["x", 5, 2, 1, 4, 3],
							["data1", 30, 280, 951, 400, 150],
							["data2", 130, 357, 751, 200, 350]
						],
						type: "line"
					}
				}
			}
		],
		Groups: [
			{
				options: {
					title: {
						text: "Groups zero treated as 'positive' value"
					},
					data: {
						columns: [
							["series1", -11, -11, -11, -11],
							["series2", 4, 4, 4, 4],
							["series3", 0, 1, 0, -1]
						],
						type: "area",
						order: null,
						groups: [
						  [
							"series1",
							"series2",
							"series3",
						  ]
						],
						groupsZeroAs: "positive"
					}
				}
			},
			{
				options: {
					title: {
						text: "Groups zero treated as 'negative' value"
					},
					data: {
						columns: [
							["series1", -11, -11, -11, -11],
							["series2", 4, 4, 4, 4],
							["series3", 0, 1, 0, -1]
						],
						type: "area",
						order: null,
						groups: [
						  [
							"series1",
							"series2",
							"series3",
						  ]
						],
						groupsZeroAs: "negative"
					}
				}
			},
			{
				options: {
					title: {
						text: "Groups zero treated as absolute 'zero' value"
					},
					data: {
						columns: [
							["series1", -11, -11, -11, -11],
							["series2", 4, 4, 4, 4],
							["series3", 0, 1, 0, -1]
						],
						type: "area",
						order: null,
						groups: [
						  [
							"series1",
							"series2",
							"series3",
						  ]
						],
						groupsZeroAs: "zero"
					}
				}
			}
		],
		OnMinMaxCallback: {
			options: {
				data: {
					columns: [
						["data1", 30, -200, 100, 200, 190, 280],
						["data2", 30, 200, 120, 400, 150, 150]
					],
					type: "line",
					onmin: function(data) {
						data.forEach(function(v) {
							// select data points
							d3.select(".bb-shapes-" + v.id + " .bb-circle-" + v.index)
								.style("fill", "red")
								.attr("stroke-width", "10");
						});
					},
					onmax: function(data) {
						data.forEach(function(v) {
							// select data points
							d3.select(".bb-shapes-" + v.id + " .bb-circle-" + v.index)
								.style("fill", "green")
								.attr("stroke-width", "10");
						});
					}
				}
			}
		}
	},

	Grid: {
		FocusedGridLines: [
			{
				options: {
					data: {
						columns: [
							["data1", 300, 350, 300, 120, 220, 250],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "line",
						axes: {
							data1: "y",
							data2: "y2"
						}
					},
					axis: {
						y2: {
							show: true
						}
					},
					tooltip: {
						grouped: false
					},
					grid: {
						focus: {
							show: true,
							y: true,
							edge: true
						}
					}
				},
				style: [
					"#focusedGridLines_1 line.bb-xgrid-focus, #focusedGridLines_1 line.bb-ygrid-focus { stroke: blue; stroke-dasharray: 2 2; }"
				]
			},
			{
				options: {
					data: {
						columns: [
							["data1", 300, 350, 300, 120, 220, 250],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "scatter"
					},
					tooltip: {
						grouped: false
					},
					grid: {
						focus: {
							show: true,
							y: true
						}
					}
				}
			}
		],
		GridLines: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250, 120, 200]
					],
					type: "line"
				},
				grid: {
					x: {
						show: true
					},
					y: {
						show: true
					}
				}
			}
		},
		OptionalXGridLines: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				grid: {
					x: {
						lines: [
							{value: 1, text: 'Label 1'},
							{value: 3, text: 'Label 3', position: "middle"},
							{value: 4.5, text: 'Label 4.5', position: "start"}
						]
					}
				}
			}
		},
		OptionalYGridLines: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250],
						["sample2", 1300, 1200, 1100, 1400, 1500, 1250]
					],
					type: "line",
					axes: {
						sample2: "y2"
					}
				},
				axis: {
					y2: {
						show: true
					}
				},
				grid: {
					y: {
						lines: [
							{value: 50, text: 'Label 50 for y'},
							{value: 1300, text: 'Label 1300 for y2', axis: "y2", position: "start"},
							{value: 350, text: 'Label 350 for y', position: "middle"}
						]
					}
				}
			}
		}
	},

	SubChart: {
		BasicSubChart: {
			description: "Drag over the subchart area to zoom the main chart.<br>When zoomed, try dragging the zoom selection element or expand it by dragging each edge (left/right)",
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				subchart: {
					show: "subchart()",
					showHandle: true
				}
			}
		},
		SubchartType: {
			description: "Use a different chart type in the subchart overview.",
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 100, 140, 200, 150, 50]
					],
					type: "line"
				},
				subchart: {
					show: "subchart()",
					type: "bar",
					showHandle: true
				}
			}
		},
		SubchartTypes: {
			description: "Specify chart types per data series in the subchart.",
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 100, 140, 200, 150, 50]
					],
					type: "line"
				},
				subchart: {
					show: "subchart()",
					type: "bar",
					types: {
						data2: "area"
					},
					showHandle: true
				}
			}
		},
		SubchartAxis: {
			description: "Render y/y2 axes and tick options in the subchart.",
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 100, 140, 200, 150, 50]
					],
					axes: {
						data2: "y2"
					},
					type: "line"
				},
				subchart: {
					show: "subchart()",
					axis: {
						y: {
							show: true,
							tick: {
								count: 3
							}
						},
						y2: {
							show: true,
							tick: {
								count: 3
							}
						}
					}
				},
				axis: {
					y2: {
						show: true
					}
				}
			}
		},
		ContinuousFocusGrid: {
			description: "Disable brush interaction and render one continuous x focus grid line across main chart and subchart.",
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 100, 140, 200, 150, 50]
					],
					type: "line"
				},
				subchart: {
					show: "subchart()",
					brush: {
						enabled: false
					},
					grid: {
						focus: {
							continuous: true
						}
					}
				}
			}
		},
		CandlestickSubchartBar: {
			description: "Render the main chart as candlestick and the subchart overview as bars of the volume. Without volume, the bars show the body value from zero.",
			options: {
				data: {
					x: "x",
					columns: [
						["x", "2024-01-01", "2024-01-02", "2024-01-03", "2024-01-04", "2024-01-05", "2024-01-06", "2024-01-07", "2024-01-08", "2024-01-09", "2024-01-10", "2024-01-11", "2024-01-12", "2024-01-13", "2024-01-14", "2024-01-15", "2024-01-16", "2024-01-17", "2024-01-18", "2024-01-19", "2024-01-20", "2024-01-21", "2024-01-22", "2024-01-23", "2024-01-24", "2024-01-25", "2024-01-26", "2024-01-27", "2024-01-28", "2024-01-29", "2024-01-30", "2024-01-31", "2024-02-01", "2024-02-02", "2024-02-03", "2024-02-04", "2024-02-05", "2024-02-06", "2024-02-07", "2024-02-08", "2024-02-09"],
						["data1",
							// open, high, low, close, volume
							[1327, 1369, 1289, 1348, 3650],
							[1348, 1371, 1314, 1320, 3100],
							[1320, 1412, 1314, 1394, 5060],
							[1394, 1458, 1393, 1453, 3880],
							[1453, 1501, 1448, 1500, 3380],
							[1500, 1510, 1492, 1496, 1720],
							[1496, 1496, 1448, 1448, 3320],
							[1448, 1490, 1433, 1490, 3540],
							[1490, 1544, 1490, 1537, 3560],
							[1537, 1563, 1534, 1544, 2240],
							[1544, 1550, 1511, 1525, 2360],
							[1525, 1609, 1517, 1604, 4890],
							[1604, 1614, 1585, 1592, 2030],
							[1592, 1632, 1586, 1620, 2820],
							[1620, 1633, 1609, 1622, 1800],
							[1622, 1697, 1620, 1687, 4380],
							[1687, 1691, 1624, 1648, 3720],
							[1648, 1689, 1640, 1671, 2980],
							[1671, 1702, 1671, 1695, 2490],
							[1695, 1727, 1689, 1724, 2820],
							[1724, 1733, 1691, 1696, 2960],
							[1696, 1733, 1696, 1731, 2550],
							[1731, 1756, 1716, 1748, 2410],
							[1748, 1769, 1734, 1762, 2250],
							[1762, 1792, 1752, 1778, 2460],
							[1778, 1783, 1763, 1769, 1800],
							[1769, 1791, 1740, 1755, 2840],
							[1755, 1755, 1711, 1725, 2910],
							[1725, 1739, 1683, 1701, 3210],
							[1701, 1731, 1694, 1730, 2760],
							[1730, 1739, 1703, 1715, 2550],
							[1715, 1745, 1710, 1731, 2570],
							[1731, 1732, 1643, 1643, 4910],
							[1643, 1662, 1608, 1615, 3000],
							[1615, 1667, 1615, 1665, 3300],
							[1665, 1689, 1663, 1671, 1900],
							[1671, 1671, 1587, 1588, 4830],
							[1588, 1599, 1521, 1533, 4270],
							[1533, 1554, 1476, 1490, 4130],
							[1490, 1494, 1432, 1443, 3740]
						]
					],
					type: "candlestick",
					colors: {
						data1: "green"
					}
				},
				candlestick: {
					color: {
						down: "red"
					},
					width: {
						ratio: 0.6
					}
				},
				subchart: {
					show: "subchart()",
					type: "bar",
					brush: {
						enabled: false
					},
					grid: {
						focus: {
							continuous: true
						}
					},
					axis: {
						y: {
							show: true,
							tick: {
								count: 3
							}
						}
					}
				},
				axis: {
					x: {
						type: "timeseries",
						tick: {
							format: "%Y-%m-%d"
						}
					}
				}
			}
		}
	},

	Interaction: {
		PreventScrollOnTouch: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250]
					],
					type: "bar"
				},
				axis: {
					rotated: true
				},
				interaction: {
					inputType: {
						touch: {
							preventDefault: true
						}
					}
				}
			}
		},
		Zoom: {
			description: "For zooming, move the mouse wheel (desktop) or pinch (mobile) over the chart area.<br>When zoomed, navigate by dragging it.",
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250, 150, 200, 170, 240, 350, 150, 100, 400, 150, 250, 150, 200, 170, 240, 100, 150, 250, 150, 200, 170, 240, 30, 200, 100, 400, 150, 250, 150, 200, 170, 240, 350, 150, 100, 400, 350, 220, 250, 300, 270, 140, 150, 90, 150, 50, 120, 70, 40]
					],
					type: "line"
				},
				zoom: {
					enabled: "zoom()"
				}
			}
		},
		DragZoom: {
			description: "Drag over the chart area",
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250, 150, 200, 170, 240, 350, 150, 100, 400, 150, 250, 150, 200, 170, 240, 100, 150, 250, 150, 200, 170, 240, 30, 200, 100, 400, 150, 250, 150, 200, 170, 240, 350, 150, 100, 400, 350, 220, 250, 300, 270, 140, 150, 90, 150, 50, 120, 70, 40]
					],
					type: "line"
				},
				zoom: {
					enabled: "zoom()",
					type: "drag"
				}
			}
		}
	},
	Legend: {
		CustomLegend: {
			options: {
				data: {
					columns: [
						["data1", 100],
						["data2", 300],
						["data3", 200]
					],
					type: "pie"
				},
				legend: {
					show: false
				}
			},
			func: function(chart) {
				function toggle(id) { chart.toggle(id); }

d3.select(".chart_area")
	.insert("div", ".chart")
	.attr("class", "legend")
	.selectAll("span")
	.data(["data1", "data2", "data3"])
	.enter()
	.append("span")
	.attr('data-id', function(id) {
		return id;
	})
	.html(function(id) {
		return id;
	})
	.each(function(id) {
		d3.select(this)
			.style('background-color', chart.color(id));
	})
	.on("mouseover", function(event, id) {
		chart.focus(id);
	})
	.on("mouseout", function(event, id) {
		chart.revert();
	})
	.on("click", function(event, id) {
		chart.toggle(id);
	});
			}
		},
		HideLegend: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				legend: {
					show: false
				}
			}
		},
		LegendFormat: [
			{
				description: "Hover over each legend item to see the full data name text.",
				options: {
					data: {
						columns: [
							["SELECT idx, title, date, count from TEST_TABLE WHERE idx=5", 2, 3, 5],
							["very long long data name needed to be", 1, 2, 2],
						],
						type: "line"
					},
					legend: {
						format: function(id) {
							if (id.length > 5) {
								id = id.substr(0, 5) + "...";
							}
				
							return id;
						},
						tooltip: true
					}
				}
			}, 
			{
				options: {
					data: {
						names: {
							"data1": "Detailed Name",
							"data2": "Name Detailed"
						},
						columns: [
							["data1", 71.4],
							["data2", 10],
						],
						type: "gauge"
					},
					legend: {
						format: function(id, dataId) {
						return id === "Name Detailed" ? dataId : id;
    },
						tooltip: true
					}
				}
			}
		],
		LegendItemInteraction: [
			{
				description: "<b>Single click + AltKey (Win) / OptionKey (Mac)</b><br>or <b>Double click</b> a legend item to show/hide the data series",
				options: {
					title: {
						text: "Single click"
					},
					data: {
						columns: [
							["data1", 300, 350, 300],
							["data2", 130, 100, 140],
							["data3", 230, 200, 240]
						],
						type: "line"
					}
				}
			},
			{
				options: {
					title: {
						text: "Double click"
					},
					data: {
						columns: [
							["data1", 300, 350, 300],
							["data2", 130, 100, 140],
							["data3", 230, 200, 240]
						],
						type: "line"
					},
					legend: {
						item: {
							interaction: {
								dblclick: true
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Interaction=false"
					},
					data: {
						columns: [
							["data1", 300, 350, 300],
							["data2", 130, 100, 140],
							["data3", 230, 200, 240]
						],
						type: "line"
					},
					legend: {
						item: {
							interaction: false
						}
					}
				}
			},
		],
		LegendItemTileType: [
			{
				options: {
					data: {
						columns: [
							["data1", 100],
							["data2", 300],
							["data3", 200]
						],
						type: "pie"
					},
					legend: {
						item: {
							tile: {							
								type: "circle",
								r: 7
							},
						}
					}
				},
			},
			{
				options: {
					data: {
						columns: [
							["data1", 100],
							["data2", 300],
							["data3", 200]
						],
						type: "pie"
					},
					legend: {
						item: {
							tile: {							
								type: "rectangle",
								width: 15,
								height: 15
							},
						}
					}
				}
			}
		],
		LegendPosition: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line"
				},
				legend: {
					position: "right"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["data3", 130, 150, 200, 300, 200, 100]
							]
						});
					}, 1000),

					setTimeout(function() {
						chart.unload({
							ids: "data1"
						});
					}, 2000)
				];
			}
		},
		LegendTemplate1: {
			options: {
				data: {
					columns: [
						["data1", 100, 180, 140, 220],
						["data2", 300, 240, 280, 180],
						["data3", 200, 120, 160, 260]
					],
					type: "line"
				},
				legend: {
					contents: {
						"bindto": "#legend",
						"template": "<span style='color:#fff;padding:10px;background-color:{=COLOR}'>{=TITLE}</span>"
					}
				}
			}
		},
		LegendTemplate2: {
			options: {
				data: {
					columns: [
						["data1", 100, 180, 140, 220],
						["data2", 300, 240, 280, 180],
						["data3", 200, 120, 160, 260]
					],
					type: "line"
				},
				legend: {
					contents: {
						"bindto": "#legend",
						"template": function(title, color) {
							// omit "data2" to be shown
							return title !== "data2" ?
								"<span style='background-color:" + color + ";padding:10px'>" + title + "</span>" : "";
						}
					}
				}
			}
		},
		usePoint: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 100, 200, 100, 250, 150],
						["data3", 60, 190, 320, 520, 20, 300],
						["data4", 80, 20, 250, 320, 180, 50]
					],
					type: "line"
				},
				point: {
					pattern: [
						"circle",
						"rectangle",
						"<polygon points='4 0 0 8 8 8'></polygon>",
						"<polygon points='4 0 0 4 4 8 8 4 4 0'></polygon>"
					]
				},
				legend: {
					usePoint: true
				}
			}
		}
	},

	Plugins: {
		StanfordDiagram: {
			description: "Must load or import the plugin before use.",
			options: {
				data: {
					x: "HPE",
					columns: [
						["HPE", 2.5, 2.5, 3.5, 3.5, 4, 4, 4.5, 5],
						["HPL", 24.5, 24, 67.5, 56.5, 26.5, 26, 30, 28]
					],
					type: "scatter"
				},
				_plugins: [{
					stanford: {
						epochs: [1, 12, 32, 103, 200, 124, 234, 300],
						scale: {
							min: 1,
							max: 10000,
							format: "pow10"
						},
						padding: {
							top: 15,
							right: 0,
							bottom: 0,
							left: 0
						},
						regions: [
							{
								points: [
									{x: 0,y: 0},
									{x: 40,y: 40},
									{x: 0,y: 40}
								],
								text: function (value, percentage) {
								return "Normal Operations: "+ value +" "+ percentage +"%";
							},
								opacity: 0.2,
								class: "test-polygon1"
							},
							{
								points: [
									{x: 0,y: 0},
									{x: 40,y: 0},
									{x: 40,y: 40}
								],
							text: function (value, percentage) {
								return "MI: "+ value +" "+ percentage +"%";
							},
								opacity: 0.2,
								class: "test-polygon2"
							},
							{
								points: [
									{x: 40,y: 0},
									{x: 65,y: 0},
									{x: 65,y: 40},
									{x: 40,y: 40}
								],
							text: function (value, percentage) {
								return "HMI: "+ value +" "+ percentage +"%";
							},
								opacity: 0.2,
								class: "test-polygon3"
							},
							{
								points: [
									{x: 0,y: 40},
									{x: 40,y: 40},
									{x: 65,y: 65},
									{x: 0,y: 65}
								],
							text: function (value, percentage) {
								return "Unavailable Epochs: "+ value +" "+ percentage +"%";
							},
								opacity: 0.2,
								class: "test-polygon4"
							},
							{
								points: [
									{x: 40,y: 40},
									{x: 65,y: 40},
									{x: 65,y: 65}
								],
							text: function (value, percentage) {
								return "MI: "+ value +" "+ percentage +"%";
							},
								opacity: 0.2,
								class: "test-polygon5"
							}
						],
						lines: [
							{x1: 0, y1: 0, x2: 65, y2: 65, class: "line"},
							{x1: 0, x2: 65, y1: 40, y2: 40, class: "line"},
							{x1: 40, x2: 40, y1: 0, y2: 40, class: "line"}
						]
					}
				}],
				legend: {
					show: false
				},
				axis: {
					x: {
						label: {
							text: "HPE",
							position: "outer-center"
						},
						min: 0,
						max: 60,
						padding: {
							left: 0
						},
						tick: {
							values: [0, 10, 20, 30, 40, 50, 60]
						}
					},
					y: {
						label: {
							text: "HPL",
							position: "outer-middle"
						},
						min: 0,
						max: 60,
						tick: {
							values: [0, 10, 20, 30, 40, 50, 60]
						},
						padding: {
							top: 5,
							bottom: 0
						}
					}
				},
				point: {
					r: 1.5,
					type: "rectangle"
				}
			},
			style: [
				"#stanfordDiagram .test-polygon1 { fill: white; }",
				"#stanfordDiagram .test-polygon1 text { fill: black; }",
				"#stanfordDiagram .test-polygon2 { fill: orange; }",
				"#stanfordDiagram .test-polygon2 text { fill: black; }",
				"#stanfordDiagram .test-polygon3 { fill: red; }",
				"#stanfordDiagram .test-polygon3 text { fill: black; }",
				"#stanfordDiagram .test-polygon4 { fill: gray; }",
				"#stanfordDiagram .test-polygon4 text { fill: black; }",
				"#stanfordDiagram .test-polygon5 { fill: orange; }",
				"#stanfordDiagram .test-polygon5 text { fill: black; }"
			]
		},
		TextOverlap: {
			description: "Prevents data label texts overlap using <a href='https://en.wikipedia.org/wiki/Voronoi_diagram' target='_new'>Voronoi layout</a>.<br>Must load or import the plugin before use.",
			options: {
				data: {
					columns: [
						["data1", 3, 3.8, 2, 3.8, 15, 2.5, 5.4, 6, 5.5, 2.4],
						["data2", 1.7, 1.0, 10, 20, 8.4, 5, 2.5, 12.3, 8.5, 9.8],
						["data3", 2.3, 15.3, 8.5, 30, 25, 12.0, 5, 8.4, 9.9, 28],
						["data4", 30, 35, 20, 38, 19, 28, 5.6, 8, 5.5, 22],
						["data5", 13, 10, 10, 20, 8, 5, 20, 13, 18.5, 9.8]
					],
					type: "line",
					labels: true
				},
				axis: {
					x: {
						padding: {
							left: 25,
							right: 25,
							unit: "px"
						}
					}
				},
				_plugins: [{
					textoverlap: {
						selector: ".bb-texts text",
						extent: 8,
						area : 0
					}
				}]
			}
		},
		BubbleCompare: {
			description: "Compare data 3-dimensional ways: x-axis, y-axis & bubble-size.<br>&rarr; <b>Value x:</b> population density / <b>Value y:</b> Area / <b>Value z:</b> population.<br><br>Must load or import the plugin before use.",
			options: {
				data: {
					"type": "bubble",
					"xs": {
						"Country-A": "x0",
						"Country-B": "x1",
						"Country-C": "x2",
						"Country-D": "x3",
						"Country-E": "x4"
					},
					// value x: population density
					// value y: Area
					// value z: population
					"columns": [
						["x0", 30],
						["x1", 515],
						["x2", 319],
						["x3", 337],
						["x4", 164],
						["Country-A", {"y": 9631418, "z": 295734134}],
						["Country-B", {"y": 100210, "z": 51635256}],
						["Country-C", {"y": 547030, "z": 67022000}],
						["Country-D", {"y": 377835, "z": 127417244}],
						["Country-E", {"y": 464, "z": 76177}],
					]
				},
				axis: {
					x: {padding: {left: 100, right: 20}},
					y: {padding: {top: 150, bottom: 100}},
				},
				tooltip: {
					format: {
						value: function(x) {
						  return x.toLocaleString();
					      }
					}
				},
				_plugins: [{
					bubblecompare: {minR: 11, maxR: 74, expandScale: 1.1}
				}]
			}
		},
		TableView: {
			description: "Generates table view for bound dataset.<br>Must load or import the plugin before use.",
			options: {
				data: {
					x: "x",
					columns: [
						["x", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019", "2020", "2021"],
						["data1", 1230, 2380, 1200, 1238, 1500, 2500, 2540, 1265, 550, 240],
						["data2", 500, 120, 100, 200, 840, 935, 825, 1123, 385, 980],
						["data3", 1223, 153, 850, 300, 250, 3120, 1205, 840, 999, 1280],
						["data4", 1130, 2135, 1020, 1138, 2119, 1228, 3256, 138, 2355, 220],
						["data5", 1223, 2310, 1210, 2220, 1238, 1205, 2120, 2113, 1185, 1098]
					],
					types: {
						data3: "area",
						data4: "step",
						data5: "bar"
					}
				},
				axis: {
					x: {
						type: "category"
					}
				},
				_plugins: [{
					tableview: {
						title: "My Yearly Data List",
						categoryTitle: "Year",
						style: true
					}
				}]
			}
		},
		Sparkline: {
			description: "Generates multiple tiny charts from single instance.<br>Must load or import the plugin before use.",
			options: {
				size: {
					width: 150,
					height: 50
				},
				data: {
					columns: [
						["data1", 130, 200, 150, 140, 160, 150],
						["data2", 200, 130, 90, 240, 130, 220],
						["data3", 300, 200, 160, 400, 250, 250],
						["data4", 300, 200, 160, 400, 250, 250],
						["data5", 30, 120, 250, 340, 160, 50],
						["data6", 290, 270, 220, 250, 260, 120],
						["data7", 283, 170, 275, 143, 220, 255],
						["data8", 130, 220, 350, 340, 260, 150],
						["data9", 330, 220, 150, 240, 360, 250],
						["data10", 300, 200, 160, 400, 250, 250],
						["data11", 230, 320, 510, 140, 160, 150],
						["data12", 200, 130, 90, 240, 130, 220],
						["data13", 300, 200, 160, 400, 250, 250],
						["data14", 230, 230, 390, 200, 290, 220],
						["data15", 130, 120, 150, 140, 160, 150],
						["data16", 290, 270, 220, 250, 160, 120],
						["data17", 283, 170, 275, 143, 220, 255],
						["data18", 130, 220, 150, 240, 360, 250],
						["data19", 350, 230, 390, 222, 321, 123],
						["data20", 300, 200, 160, 400, 250, 250],
						["data21", 330, 320, 350, 240, 260, 250],
						["data22", 200, 130, 90, 240, 130, 220],
						["data23", 300, 200, 160, 400, 250, 250],
						["data24", 321, 231, 129, 297, 333, 220],
						["data25", 230, 320, 250, 340, 260, 350],
						["data26", 290, 170, 210, 150, 160, 220],
						["data27", 283, 170, 275, 143, 220, 255],
						["data28", 330, 320, 350, 340, 360, 350],
						["data29", 50, 330, 90, 340, 130, 320],
						["data30", 300, 200, 160, 400, 250, 250],
					],
					type: "area",
					types: {
						data1: "area",
						data2: "area",
						data4: "area-spline",
						data5: "step",
						data8: "area-step",
						data9: "spline",
						data10: "bar",
						data12: "spline",
						data15: "bar",
						data20: "area-spline",
						data21: "area",
						data22: "area",
						data23: "bar",
						data24: "area-spline",
						data25: "step",
						data27: "area-step",
						data28: "area-step",
						data29: "spline",
						data30: "bar",
					}
				},
				_plugins: [{
					sparkline: {
						selector: ".sparkline"
					}
				}]
			}
		}
	},
	Point: {
		CombinationPoints: {
			options: {
				data: {
					columns: [
						["data1", 100, 400, 1000, 900, 500],
						["data2", 20, 40, 500, 300, 200],
						["data3", 80, 350, 800, 450, 500],
						["data4", 150, 240, 300, 700, 300],
						["data5", 280, 720, 160, 210, 115]
					],
					type: "line"
				},
				point: {
					pattern: [
						"circle",
						"rectangle",
						"<polygon points='5 0 0 5 5 10 10 5 5 0'></polygon>",
						"<polygon points='5 0 0 10 10 10'></polygon>",
						"<g><circle cx='10' cy='10' r='10'></circle><rect x='5' y='5' width='10' height='10' style='fill:#fff'></rect></g>"
					]
				}
			}
		},
		CustomPointsDiamonds: {
			options: {
				data: {
					columns: [
						["data1", 100, 400, 1000, 900, 500],
						["data2", 20, 40, 500, 300, 200]
					],
					type: "line"
				},
				point: {
					pattern: [
						"<polygon points='5 0 0 5 5 10 10 5 5 0'></polygon>"
					]
				}
			}
		},
		CustomPointsFontIcon: {
			options: {
				data: {
					columns: [
						["data1", 100, 400, 1000, 900, 500],
						["data2", 20, 40, 500, 300, 200]
					],
					type: "line"
				},
				point: {
					pattern: [
						"<g><text x='-5' y='40' style='font-family:FontAwesome;font-size:40px'></text></g>"
					]
				},
				onrendered: function() {
								 // or set unicode value as
								 // this.defs.selectAll("text").text(() => "\uf21c");
				}
			}
		},
		CustomPointsGrouped: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, -150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line"
				},
				point: {
					pattern: [
						"<g><circle cx='10' cy='10' r='10'></circle><rect x='5' y='5' width='10' height='10' style='fill:#fff'></rect></g>"
					]
				}
			}
		},
		CustomPointsHearts: {
			options: {
				data: {
					columns: [
						["data1", 100, 400, 1000, 900, 500],
						["data2", 20, 40, 500, 300, 200]
					],
					type: "line"
				},
				point: {
					pattern: [
						"<path d='m4 3 c3 -5 8 1 0 5 c-8 -4 -3 -10 0 -5z' />"
					]
				}
			}
		},
		CustomPointsTriangle: {
			options: {
				data: {
					columns: [
						["data1", 100, 200, 1000, 900, 500],
						["data2", 20, 40, 500, 300, 200]
					],
					type: "line"
				},
				point: {
					pattern: [
						"<polygon points='5 0 0 10 10 10'></polygon>"
					]
				}
			}
		},
		FocusOnly: {
			description: "Data points are displayed only when hovered.",
			options: {
				data: {
					columns: [
						["data1", 30,  31.8,  33,  33.8,  34.4,  34.8,  35,  35,  34.6,  34.4,  34.2,  33.8,  33.4,  33.4,  33.6,  33.6,  33.8,  34,  34.2,  34,  34,  34,  34,  34,  34,  33.6,  33,  32.4,  31.8,  31.2,  30.8,  30.8,  31,  31.2,  31.4,  31.8,  32,  32,  32.2,  32.4,  32.4,  32.2,  32,  31.6,  31.2,  31,  31,  31.4,  31.8,  32.2,  32.6,  33,  33,  32.8,  32.6,  32.4,  32.2,  31.8,  31.6,  31.4,  31.2,  31,  31,  31.2,  31.4,  31.6,  31.8,  32,  32,  32,  32.2,  32.2,  32.4,  32.4,  32.4,  32.2,  32.2,  32,  32,  32,  32,  32,  32,  32,  32,  32,  32,  32.2,  32.4,  32.4,  32.4,  32.4,  32.2,  32,  32,  32,  32.2,  32.2,  32.2,  32,  31.8,  31.4,  31.2,  31,  31,  31.2,  31.4,  31.2,  31,  31,  30.8,  31,  31.6,  32.2,  32.6,  33,  32.8,  32.4,  32,  32,  31.8,  31.8,  31.8,  31.6,  31,  30.8,  30.8,  31,  31.6,  32.4,  33,  33.4,  33.8,  34,  34,  34,  33.8,  33.6,  33.4,  33.2,  33,  33,  33,  32.8,  32.6,  32.4,  32.2,  32,  32,  31.8,  31.6,  31.4,  31.2,  30.8,  30.6,  30.4,  30.2,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  29.8,  29.6,  29.6,  29.6,  29.6,  29.8,  30,  30,  30,  30,  30,  30,  29.8,  29.6,  29.4,  29.2,  29.2,  29.4,  29.6,  29.8,  30,  30.2,  30.4,  30.6,  30.8,  31,  31,  31,  31,  30.8,  30.6,  30.4,  30,  29.6,  29.4,  29.2,  29,  28.8,  28.8,  28.8,  28.8,  28.8,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29.2,  29.2,  29.2,  29.4,  29.6,  29.6,  29.8,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30.2,  30.6,  31.2,  32,  33,  34,  34.8,  35.4,  35.8,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36,  36.2,  36.4,  36.6,  37,  37.4,  37.6,  37.8,  37.8,  37.6,  37.4,  37.2,  36.8,  36.8,  36.6,  36.4,  36.2,  36.2,  35.8,  35.6,  35.4,  35.2,  35,  35,  35,  35.2,  35.4,  35.6,  35.8,  36,  36,  36,  36,  36.2,  36.2,  36,  35.6,  35,  34,  33,  32.2,  31.6,  31.2,  31,  31,  31,  31,  31,  31,  31,  31.2,  31.2,  31.2,  31.2,  31.2,  31,  31,  31.2,  31.4,  31.6,  31.6,  31.6,  31.4,  31.2,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  30.8,  30.6,  30.4,  30.4,  30.4,  30.6,  30.8,  31,  31,  30.8,  30.6,  30.6,  30.6,  30.6,  30.8,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  30.8,  30.6,  30.4,  30.2,  30.2,  30.4,  30.6,  30.6,  30.8,  30.6,  30.4,  30.2,  30.2,  30,  30,  30.2,  30.4,  30.4,  30.6,  30.8,  30.6,  30.6,  30.8,  30.8,  30.8,  31,  31,  30.8,  30.8,  30.8,  30.8,  30.8,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31,  30.8,  30.8,  30.6,  30.6,  30.6,  30.8,  30.8,  30.8,  30.6,  30.4,  30.4,  30.2,  30.2,  30.4,  30.6,  30.4,  30.4,  30.4,  30.4,  30.4,  30.6,  30.8,  31,  31,  31,  30.8,  30.8,  30.8,  30.8,  30.8,  31,  31,  30.8,  30.6,  30.4,  30,  29.4,  29,  28.6,  28.2,  28,  28,  28,  28,  28,  28,  28,  28,  28.2,  28.4,  28.6,  28.8,  29,  29,  29,  28.8,  28.6,  28.4,  28.2,  28,  28,  28.2,  28.4,  28.6,  28.8,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  28.8,  28.6,  28.4,  28.2,  28,  28,  28.2,  28.4,  28.6,  28.8,  29,  29,  29,  28.8,  28.6,  28.4,  28.2,  28,  28.2,  28.4,  28.6,  28.8,  29,  28.8,  28.8,  28.6,  28.6,  28.8,  29.6,  30.4,  31.6,  33,  34.4,  35.4,  36.2,  36.8,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37,  37.2,  37.4,  37.6,  37.8,  38,  38.2,  38.2,  38,  38,  38,  37.8,  37.8,  38,  38,  38,  38,  38,  38,  38,  38,  38.2,  38.4,  38.6,  38.8,  39,  39,  39,  39,  39,  39,  39,  39,  39,  39,  39.2,  39.4,  39.6,  39.8,  40,  40,  40,  40,  40,  40,  40,  40,  40,  40,  40,  39.8,  39.6,  39.4,  39,  38.6,  38.2,  37.8,  37.4,  37.2,  37,  36.8,  36.6,  36.4,  36.2,  35.8,  35.6,  35.4,  35.2,  35,  35,  35,  35,  35,  34.8,  34.6,  34.4,  34.2,  34,  34,  34,  34,  34,  33.8,  33.6,  33.4,  33.2,  33,  33,  33,  33,  32.8,  32.6,  32.2,  32,  31.6,  31.4,  31.2,  31.4,  31.4,  31.6,  32,  32.4,  32.6,  32.8,  32.8,  32,  31,  29.6,  28.2,  26.8,  26,  25.8,  26,  26.6,  27.4,  28.2,  28.6,  29,  29,  29,  29.2,  29.2,  29.4,  29.6,  29.8,  29.8,  29.8,  29.8,  29.8,  29.8,  29.8,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30.2,  30.4,  30.6,  30.8,  31,  31,  31,  31,  31,  31,  31,  31,  31.2,  31.2,  31.2,  31.2,  31.4,  31.2,  31.4,  31.6,  31.8,  31.8,  32,  32,  32,  32,  32.2,  32.4,  32.4,  32.4,  32.6,  32.6,  32.6,  32.8,  33,  33,  33,  33,  33,  33.2,  33.4,  33.6,  33.8,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  34,  33.8,  33.6,  33.4,  33,  32.6,  32.4,  32.2,  32,  32,  32,  32,  32,  32,  31.8,  31.6,  31.4,  31.2,  30.8,  30.6,  30.4,  30.2,  29.8,  29.6,  29.4,  29.2,  29,  29,  29,  29,  29,  29,  29,  29.2,  29.4,  29.6,  29.8,  30,  30,  30,  30,  30,  30,  30,  29.8,  29.6,  29.4,  29.2,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  29,  28.8,  28.6,  28.4,  28.2,  28,  28,  28,  28,  28,  28,  28,  28,  28,  28,  28,  28,  28.2,  28.4,  28.6,  28.8,  29,  29,  29,  29.2,  29.4,  29.6,  29.8,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  30,  29.8,  29.8,  29.6,  29.4,  29.4,  29.6,  29.6,  29.8,  30,  30,  30.2,  30.4,  30.6,  30.8,  31,  31,  31,  31,  31,  31,  31,  31,  31,  31.2,  31.4,  31.6,  31.8,  32,  32.2,  32.4,  32.6,  32.8,  33.2,  33.4,  33.6,  33.8,  34,  34,  34,  34,  34.2,  34.4,  34.6,  34.8,  35,  35,  35,  35.2,  35.4,  35.6,  35.8,  36,  36,  36,  36,  36,  35.8]
					],
					type: "line"
				},
				point: {
					focus : {
						only: true
					}
				},
				clipPath: false,
				axis: {
					x: {
						tick: {
							culling: false,
							values: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900]
						}
					}
				}
			}
		},
		PointSensitivity: [
			{
				options: {
					title: {
						text: "point.sensitivity=10"
					},
					data: {
						columns: [
							["data1", 450, 300, 550, 600, 500],
							["data2", 420, 340, 480, 400, 250]
						],
						type: "bubble"
					},
					point: {
						sensitivity: 10
					},
					axis: {
						x: {
							type: "category"
						},
						y: {
							padding: {
								top: 70
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "point.sensitivity='radius'"
					},
					data: {
						columns: [
							["data1", 450, 300, 550, 600, 500],
							["data2", 420, 340, 480, 400, 250]
						],
						type: "bubble"
					},
					point: {
						sensitivity: "radius"
					},
					axis: {
						x: {
							type: "category"
						},
						y: {
							padding: {
								top: 70
							}
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "point.sensitivity=Function"
					},
					data: {
						columns: [
							["data1", 450, 300, 550, 600, 500],
							["data2", 420, 340, 480, 400, 250]
						],
						type: "bubble"
					},
					point: {
						sensitivity: function(d) {

						if (d.id === "data1") {
						  return d.r;
						} else {
						  return d.value > 400 ? d.r : 10;
						}
						}
					},
					axis: {
						x: {
							type: "category"
						},
						y: {
							padding: {
								top: 70
							}
						}
					}
				}
			}
		],
		RadialGradientPoint: [			
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 100, 250],
							["data2", 130, 100, 130, 200, 150, 50]
						],
						type: "scatter"
					},
					point: {
						r: 20,
						radialGradient: true,
						opacity: 1,
						sensitivity: "radius"
					},
					axis: {
						x: {
							type: "category"
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 100, 250],
							["data2", 130, 100, 130, 200, 150, 50]
						],
						type: "bubble"
					},
					point: {
						r: 10,
						radialGradient: {
							cx: 0.5,
							cy: 0.5,
							r: 0.5,
							stops: [
								[0.3, "#fff", 0.8],
								[0.6, "green", 0.35],
								[1, null, 1]
							]
						},
						opacity: 1,
						sensitivity: "radius"
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 100, 250],
							["data2", 130, 100, 130, 200, 150, 50]
						],
						type: "line"
					},
					point: {
						r: 7,
						radialGradient: true,
					}
				}
			}
		],
		RectanglePoints: {
			options: {
				data: {
					columns: [
						["data1", 100, 200, 1000, 900, 500],
						["data2", 20, 40, 500, 300, 200]
					],
					type: "line"
				},
				point: {
					type: "rectangle"
				}
			}
		}
	},

	Region: {
		Region: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250, 400],
							["data2", 830, 1200, 1100, 1400, 1150, 1250, 1500]
						],
						type: "line",
						axes: {
							data2: "y2"
						}
					},
					axis: {
						y2: {
							show: true
						}
					},
					regions: [
						{axis: "x", end: 1, class: "regionX"},
						{axis: "x", start: 2, end: 4, class: "regionX"},
						{axis: "x", start: 5, class: "regionX"},
						{axis: "y", end: 50, class: "regionY"},
						{axis: "y", start: 80, end: 140, class: "regionY"},
						{axis: "y", start: 400, class: "regionY"},
						{axis: "y2", end: 900, class: "regionY2"},
						{axis: "y2", start: 1150, end: 1250, class: "regionY2"},
						{axis: "y2", start: 1300, class: "regionY2"}
					]
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 100, 150, 130, 200, 220, 190]
						],
						axes: {
							data2: "y2"
						},
						type: "line",
						colors: {
							data1: "#ff0000"
						}
					},
					axis: {
						x: {
							type: "category",
							categories: [
								"cat1",
								"cat2",
								"cat3",
								"cat4",
								"cat5",
								"cat6"
							]
						}
					},
					regions: [
						{
							axis: "x",
							start: "cat2",
							end: "cat3"
						},
						{
							axis: "x",
							start: "cat5",
							end: 5
						}
					]
				}
			}
		],
		RegionLabel: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 100, 150, 130, 200, 220, 190],
						],
						axes: {
							data2: "y2",
						},
						type: "line",
						colors: {
							data1: "#ff0000"
						}
					},
					axis: {
						y2: {
							show: true
						}
					},
					regions: [
						{
							axis: "x",
							start: 1,
							end: 2,
							class: "regions_class1",
							label: {
								text: "Regions 1",
								color: "red"
							}
						},
						{
							axis: "y",
							start: 100,
							end: 300,
							class: "regions_class2",
							label: {
								text: "Regions 2",
								x: 50,
								color: "blue"
							}
						},
						{
							axis: "y2",
							start: 200,
							end: 220,
							class: "regions_class3",
							label: {
								text: "Regions 3",
								y: 10
							}
						}
					]
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 100, 150, 130, 200, 220, 190]
						],
						axes: {
							data2: "y2"
						},
						type: "line"
					},
					axis: {
						y2: {
							show: true
						}
					},
					regions: [
						{
							axis: "x",
							start: 1,
							end: 2,
							class: "regions_class1",
							label: {
								text: "Regions 1",
								color: "red",
								center: "xy"
							}
						},
						{
							axis: "x",
							start: 3,
							end: 4,
							class: "regions_class1",
							label: {
								text: "Regions 2",
								color: "red",
								center: "y"
							}
						},
						{
							axis: "y",
							start: 100,
							end: 300,
							class: "regions_class2",
							label: {
								text: "Regions 3",
								color: "blue",
								center: "xy"
							}
						},
						{
							axis: "y2",
							start: 200,
							end: 220,
							class: "regions_class3",
							label: {
								text: "Regions 4",
								center: "x"
							}
						}
					]
				}
			}
		],
		RegionWithTimeseries: {
			options: {
				data: {
					x: "date",
					columns: [
						["date", '2014-01-01', '2014-01-10', '2014-01-20', '2014-01-30', '2014-02-01'],
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries"
					}
				},
				regions: [
					{start: '2014-01-05', end: '2014-01-10'},
					{start: new Date('2014/01/15'), end: new Date('20 Jan 2014')},
					{start: 1390575600000, end: 1391007600000} // start => 2014-01-25 00:00:00, end => 2014-01-30 00:00:00
				]
			}
		}
	},

	Title: {
		MultilinedTitle: {
			options: {
				title: {
					text: "Temperature History by Region, 2017-2018\nSource: community weather center"
				},
				data: {
					x: "x",
					json: {
						Temperature: [
							"29.39",
							"29.7",
							"29.37",
							"28.87",
							"28.62",
							"27.72",
							"27.61",
							"27.82",
							"27.48",
							"26.78"
						],
						x: [
							"01-10-2019 00:00",
							"01-10-2019 00:30",
							"01-10-2019 01:00",
							"01-10-2019 01:30",
							"01-10-2019 02:00",
							"01-10-2019 02:30",
							"01-10-2019 03:00",
							"01-10-2019 03:30",
							"01-10-2019 04:00",
							"01-10-2019 04:30"
						]
					},
					type: "area",
					xFormat: "%m-%d-%Y %H:%M"
				},
				axis: {
					x: {
						type: "timeseries"
					}
				},
				point: {
					focus: {
						only: true
					}
				}
			},
			style: [
				"#multilinedTitle .bb-title tspan:first-child { font-size: 17px; font-weight: bold; }"
			]
		}
	},

	Tooltip: {
		HideTooltip: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line"
				},
				tooltip: {
					show: false
				}
			}
		},
		TooltipGrouping: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25],
						["data3", 500, 320, 210, 340, 215, 125]
					],
					type: "line"
				},
				tooltip: {
					grouped: false // Default true
				}
			}
		},
		TooltipFormat: {
			options: {
				data: {
					columns: [
						["data1", 30000, 20000, 10000, 40000, 15000, 250000],
						["data2", 100, 200, 100, 40, 150, 250]
					],
					type: "line",
					axes: {
						data2: "y2"
					}
				},
				axis: {
					y: {
						tick: {
							format: function(x) {
							return d3.format("s")(x);
							}
						}
					},
					y2: {
						show: true,
						tick: {
							format: function(x) {
							return d3.format("$")(x);
							}
						}
					}
				},
				tooltip: {
					format: {
						title: function(d) {
							return 'Data ' + d;
								},
						value: function(value, ratio, id) {
							var format = id === "data1" ? d3.format(',') : d3.format('$');

							return format(value);
								}
						// value: d3.format(',') // apply this format to both y and y2
					}
				}
			}
		},
		TooltipOrder: {
			options: {
				data: {
					columns: [
						["data1", 120, 200, 300, 100, 150, 250],
						["data2", 50, 29, 17, 40, 15, 25],
						["data3", 100, 320, 210, 340, 215, 125]
					],
					type: "bar",
					groups: [
						["data1", "data2", "data3"]
					],
					order: "asc"
				},
				tooltip: {
					order: "desc"
				}
			}
		},
		TooltipPosition: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 200, 400, 150, 250]
						],
						type: "area"
					},
					padding: {
						top: 35
					},
					axis: {
						x: {
							padding: {
								left: 15,
								right: 15,
								unit: "px"
							}
						},
						y2: {
							show: true
						}
					},
					tooltip: {
						position: function(data, width, height, element, pos) {
						  // when has single dataseries, 'pos.yAxis' is number value
						  return {
							top: pos.yAxis - (height + 10),
							left: pos.xAxis - (width / 2)
						  };
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 200, 400, 150, 250],
							["data2", 130, 100, 100, 200, 150, 50],
							["data3", 230, 200, 200, 300, 250, 250]
						],
						type: "bar",
						groups: [
						  ["data1", "data2", "data3"]
						]
					},
					axis: {
						rotated: false,
						y2: {
							show: true
						}
					},
					tooltip: {
						position: function(data, width, height, element, pos) {
						  const total = data.reduce((a, {value}) => a + value, 0);
					
						  // when has multiple dataseries, 'pos.yAxis' is function
						  return this.config("axis.rotated") ? {
							top: pos.xAxis - (width / 2),
							left: pos.yAxis(total)
						  } : {
							top: pos.yAxis(total) - height,
							left: pos.xAxis - (width / 2)
						  };
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 200, 400, 150, 250]
						],
						type: "bar"
					},
					padding: {
						right: 80
					},
					axis: {
						rotated: true
					},
					tooltip: {
						position: function(data, width, height, element, pos) {
						  const total = data.reduce((a, {value}) => a + value, 0);
					
						  return {
							top: pos.xAxis - (height / 2),
							left: pos.yAxis + 10
						  }
						}
					}
				}
			}
		],
		TooltipTemplate: {
			options: {
				data: {
					columns: [
						["data1", 120, 200, 300, 100, 150, 250],
						["data2", 250, 129, 217, 240, 315, 225],
						["data3", 100, 320, 210, 340, 215, 125]
					],
					type: "line"
				},
				tooltip: {
					init: {
						show: true
					},
					doNotHide: true,
					contents: {
						bindto: "#tooltip",
						text: {
							VAR: ["A", "B", "TextA"]
						},
						template: "<ul><li>Index<br>{=TITLE}</li>" +
								"{{<li class={=CLASS_TOOLTIP_NAME}>" +
								"<span>{=VALUE}:{=VAR}</span><br>" +
								"<span style=color:{=COLOR}>{=NAME}</span></li>}}</ul>"
					}
				}
			},
			style: [
				"#tooltip { font-size: 13px;padding: 0;margin-bottom: 80px; }",
				"#tooltip li { list-style: none;float: left; padding: 0 10px; }",
				"#tooltip li span:first-child { font-size: 16px; }"
			]
		},
		LinkedTooltips: [
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", '2013-01-01', '2013-01-02', '2013-01-03', '2013-01-04', '2013-01-05', '2013-01-06'],
							["data", 20, 30, 10, 10, 30, 40],
						],
						type: "line"
					},
					axis: {
						x: {
							type: "timeseries",
							tick: {
								format: '%Y-%m-%d'
							}
						}
					},
					tooltip: {
						linked: true
					}
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", '2013-01-01', '2013-01-02', '2013-01-03', '2013-01-04', '2013-01-05', '2013-01-06'],
							["data", 10, 50, 100, 50, 50, 50],
						],
						type: "line"
					},
					axis: {
						x: {
							type: "timeseries",
							tick: {
								format: '%Y-%m-%d'
							}
						}
					},
					tooltip: {
						linked: true
					}
				}
			}
		]
	},
	AreaChartOptions: {
		Above: {
			options: {
				data: {
					columns: [
						["data1", 230, 280, 251, 400, 150, 546, 158],
						["data2", 130, 357, 151, 400, 250, 250, 395]
					],
					type: "area",
					groups: [["data1", "data2"]]
				},
				area: {
					above: true
				}
			}
		},
		Below: [{
			options: {
				title: {
				 text: "Area with negative values"
				},
				data: {
					columns: [
						["data", 230, -280, 251, -400, 150, 546, 158]
					],
					type: "area",
				},
			}
		}, {
			options: {
				title: {
				 text: "Area with negative values and area 'below' set to true"
				},
			 data: {
				 columns: [
					 ["data", 230, -280, 251, -400, 150, 546, 158]
					],
					type: "area",
				},
				area: {
					below: true
				}
			}
		}],
		LinearGradient: [
			{
				options: {
					data: {
						columns: [
							["data1", 230, 280, 251, 400, 150, 546, 158],
							["data2", 130, 357, 151, 400, 250, 250, 395],
							["data3", 330, 280, 320, 218, 450, 150, 500]
						],
						type: "area-spline",
						groups: [["data1", "data2", "data3"]]
					},
					area: {
						linearGradient: true
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250, 150, 200, 170, 240, 350, 150, 100, 400, 150, 250, 150, 200, 170, 240, 100, 150, 250, 150, 200, 170, 240, 30, 200, 100, 400, 150, 250, 150, 200, 170, 240, 350, 150, 100, 400, 350, 220, 250, 300, 270, 140, 150, 90, 150, 50, 120, 70, 40]
						],
						type: "area"
					},
					area: {
						linearGradient: {
							x: [1, 0],
							y: [0, 1],
							stops: [
								[0, function(id) {
						 return id == "data1" ? "red" : "yellow";
										}, 1],
								[0.3, "orange", 0.5],
								[0.6, "green", 0.7],
								[0.8, "purple", 0.7],
								[1, null, 1],
							]
						}
					},
					point: {
						focus: {
							only: true
						}
					}
				}
			}
		]
	},
	BarChartOptions: {
		BarConnectLine: [
			{
				options: {
					title: {
						text: "start-start"
					},
					data: {
						columns: [
							["data1", -30, [30, 200], 150, 400, -150, 250]
						],
						type: "bar", 
						groups: [
							[
								"data1",
								"data2"
							]
						]
				  	},
					bar: {
						connectLine: "start-start",
					}
				}
			},
			{
				options: {
					title: {
						text: "start-end"
					},
					data: {
						columns: [
							["data1", -30, [30, 200], 150, 400, -150, 250]
						],
						type: "bar", 
						groups: [
							[
								"data1",
								"data2"
							]
						]
				  	},
					bar: {
						connectLine: "start-end"
					}
				}
			},
			{
				options: {
					title: {
						text: "end-start"
					},
					data: {
						columns: [
							["data1", -30, [30, 200], 150, 400, -150, 250]
						],
						type: "bar", 
						groups: [
							[
								"data1",
								"data2"
							]
						]
				  	},
					bar: {
						connectLine: "end-start"
					}
				}
			},
			{
				options: {
					title: {
						text: "end-end"
					},
					data: {
						columns: [
							["data1", -30, [30, 200], 150, 400, -150, 250]
						],
						type: "bar", 
						groups: [
							[
								"data1",
								"data2"
							]
						]
				  	},
					bar: {
						connectLine: "end-end"
					}
				}
			},
			{
				options: {
					title: {
						text: "combination"
					},
					data: {
						columns: [
							["data1", -30, [30, 200], 150, 400, -150, 250],
							["data2", 100, -100, 200, -150, 50],
							["data3", -230, 200, 200, -300, 250, 250],
							["data4", 100, 200, 100, 150, 50]
						],
						type: "bar", 
						groups: [
							[
								"data1",
								"data2"
							]
						]
					},
					bar: {
						connectLine: {
							data1: "start-start",
							data2: "start-end",
							data3: "end-start",
							data4: "end-end"
						}
					}
				}
			}
		],
		BarFront: [
			{
				options: {
					data: {
						columns: [
							["data1", 230, 180, 250, 270, 220],
							["data2", 200, 190, 290, 140, 130]
						],
						types: {
							data1: "bar",
							data2: "area"
						}
					},
					bar: {
						front: true
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 230, 180, 250, 270, 220],
							["data2", 200, 190, 290, 140, 130]
						],
						types: {
							data1: "bar",
							data2: "area"
						}
					},
					bar: {
						front: false
					}
				}
			}
		],
		BarIndices: [
			{
				options: {
					data: {
						columns: [
							['data1', 4, null, 4],
							['data2', null, 3, null],
							['data3', 1, 4, 4]
						],
						type: "bar"
					},
					bar: {
						indices: {
							removeNull: true
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							['data1', 4, null, 4],
							['data2', null, 3, null],
							['data3', 1, 4, 4]
						],
						type: "bar"
					},
					bar: {
						indices: {
							removeNull: false
						}
					}
				}
			},
		],
		BarLinearGradient: [
			{
				options: {
					data: {
						columns: [
							["data1", 275, 250, 200, 130, 350],
							["data2", 130, 350, 273, 200, 190],
							["data3", 275, 250, 200, 130, 350],
							["data4", 500, 490, 770, 675, 750]
						],
						type: "bar",
						groups: [
							["data1", "data2", "data3"]
						]
					},
					bar: {
						linearGradient: {
							stops: [
								   [0, null, 1],
								[1, null, 0.3]
							]
				
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 230, 280, 251, 400, 150, 546, 158],
							["data2", 180, 220, 201, 300, 250, 346, 358]
						],
						type: "bar"
					},
					bar: {
						linearGradient: {
							x: [1, 0],
							y: [0, 1],
							stops: [
								[0, null, 1],
								[0.3, null, 0.5],
								[0.6, "green", 0.7],
								[0.8, null, 0.7],
								[1, "purple", 1]
							]
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 275, 250, 200],
							["data2", 130, 350, 273]
						],
						type: "bar"
					},
					axis: {
						rotated: true
					},
					bar: {
						linearGradient: true
					}
				}
			}			
		],
		BarOverlap: [
			{
				options: {
					data: {
						columns: [
							["data1", 80, 150, 100, 100, 100],
							["data2", 100, 120, 130, 50, 150],
							["data3", 150, 80, 120, 30, 80]
						],
						type: "bar"
					},
					bar: {
						width: {
							data1: {
								ratio: 1.2
							},
							data2: 40,
							data3: 20
						},
						overlap: true
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 130, 150, 130, 100, 130],
							["data2", 70, 120, 125, 50, 125],
							["data3", 50, 80, 110, 30, 20]
						],
						type: "bar"
					},
					bar: {
						width: {
							data1: 20,
							data2: 40,
							data3: 60
						},
						overlap: true
					}
				}
			}
		],
		BarPadding: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 130, 250, 140, 200, 150, 50],
						["data3", 100, 200, 340, 300, 250, 250],
						["data4", 80, 230, 240, 100, 350, 150]
					],
					type: "bar"
				},
				bar: {
					padding: 3
				}
			}
		},
		BarRadius: [
			{
				options: {
					data: {
						columns: [
							["data1", 80, 250, -200, 200, 250, 150],
							["data2", 170, -350, 240, 200, -250, 150],
							["data3", -120, 100, 240, -300, 350, 350],
							["data4", 180, 130, 340, 200, 250, -250]
						],
						type: "bar"
					},
					bar: {
						radius: {
							ratio: 0.5
						}
					}
				}
			},
			{
				options: {
					data: {
						x: "x",
						columns: [
							["x", "2021-01-01", "2021-01-02"],
							["data1", -80, 200],
							["data2", -130, 50],
							["data3", 80, 100],
							["data4", 120, 100],
							["data5", 120, -100],
							["data6", -120, 150]
						],
						type: "bar",
						groups: [
							["data1", "data2", "data3"],
							["data4", "data5"],
						],
						order: "desc"
					},
					axis: {
						x: {
							type: "timeseries",
							tick: {
								format: "%Y-%m-%d"
							}
						}
					},
					bar: {
						radius: {
							ratio: 0.2
						}
					}
				}
			},
		],
		BarWidth: [
			{
				options: {
					title: {
						text: "set width in ratio with max limit"
					},
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 130, 100, 140, 200, 150, 50],
							["data3", 130, 100, 140, 200, 150, 50]
						],
						type: "bar"
					},
					bar: {
						width: {
							ratio: 0.9,
							max: 30
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "set width in callback"
					},
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 130, 100, 140, 200, 150, 50],
							["data3", 130, 100, 140, 200, 150, 50]
						],
						type: "bar"
					},
					bar: {
						width: function(width, targetsNum, maxDataCount) {
						return width / (targetsNum * maxDataCount);
						}
					}
				}
			}
		],
		BarWidthVariant: {
			options: {
				data: {
					columns: [
						["data1", 378, 200, 175],
						["data2", 130, 100, 140],
						["data3", 190, 220, 340]
					],
					type: "bar"
				},
				bar: {
					width: {
						data1: 10,
						data2: {
							ratio: 1,
							max: 20
						},
						data3: 30
					}
				}
			}
		}
	},
	BulletChartOptions: {
		BulletAxis: [
			{
				options: {
					title: {
						text: "Bullet with Shared Axis and Ticks"
					},
					data: {
						columns: [
							["Revenue", 275],
							["Profit", 55],
							["Orders", 180]
						],
						type: "bullet",
						labels: true
					},
					bullet: {
						// min and max make the bullets share the same scale
						axis: {
							min: 0,
							max: 300,
							tick: {
								values: [0, 100, 200, 300],
								format: function(value) {
									return value + "k";
								}
							}
						},
						target: 250
					}
				}
			},
			{
				options: {
					title: {
						text: "Bullet with Negative Values"
					},
					data: {
						columns: [
							["Profit change", -15],
							["Cash flow", 38],
							["Budget variance", -22]
						],
						type: "bullet",
						labels: true
					},
					bullet: {
						// the scale includes 0, and the measure is drawn from the 0 position
						ranges: [-25, 25, 50],
						target: 30
					}
				}
			}
		],
		BulletTarget: [
			{
				options: {
					title: {
						text: "Bullet with Multiple Targets"
					},
					data: {
						columns: [
							["Revenue", 275],
							["Profit", 55],
							["Orders", 180]
						],
						type: "bullet",
						labels: true
					},
					bullet: {
						ranges: [150, 225, 300],

						// an Array draws a marker for each value: warning and error lines
						target: [200, 260]
					}
				}
			},
			{
				options: {
					title: {
						text: "Bullet with Colors by Value"
					},
					data: {
						columns: [
							["Revenue", 275],
							["Profit", 55],
							["Orders", 180]
						],
						type: "bullet",
						labels: true,

						// the color of the measure follows its value
						color: function(color, d) {
							// the legend asks for the color of the id: keep the series color
							if (d.value === undefined) {
								return color;
							}

							return d.value >= 250 ? "#2ca02c" : d.value >= 100 ? "#ff7f0e" : "#d62728";
						}
					},
					bullet: {
						ranges: [150, 225, 300],
						target: 250
					}
				}
			}
		],
		BulletTitle: [
			{
				options: {
					title: {
						text: "Bullet with Titles"
					},
					data: {
						columns: [
							["revenue", 275],
							["profit", 55],
							["orders", 180]
						],
						names: {
							revenue: "Revenue",
							profit: "Profit",
							orders: "Orders"
						},
						type: "bullet",
						labels: true
					},
					legend: {
						show: false
					},
					bullet: {
						// each bullet is told by its title, without the legend
						title: {
							show: true
						},
						ranges: [150, 225, 300],
						target: 250
					}
				}
			},
			{
				options: {
					title: {
						text: "Vertical Titles"
					},
					data: {
						columns: [
							["revenue", 275],
							["profit", 55],
							["orders", 180]
						],
						names: {
							revenue: "Revenue",
							profit: "Profit",
							orders: "Orders"
						},
						type: "bullet",
						labels: true
					},
					legend: {
						show: false
					},
					bullet: {
						rotated: true,
						// each bullet is told by its title, without the legend
						title: {
							show: true
						},
						ranges: [150, 225, 300],
						target: 250
					}
				}
			}
		]
	},
	ChartOptions: {
		Background: [
			{
				options: {
					data: {
						columns: [
							["data1", 430, 200, 100, 400, 350, 250, 400],
							["data2", 830, 1200, 1100, 1400, 1150, 1250, 1500]
						],
						type: "line"
					},
					background: {
						class: "myBgClass",
						imgUrl: "https://naver.github.io/billboard.js/img/logo/billboard.js.svg",
					}
				},
				style: [
					".myBgClass { transform: scale(0.9) translate(15px, -10px); opacity: 0.1; }"
				]
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30, 200, 100, 400, 150, 250],
							["data2", 150, 120, 200, 330, 215, 325]
						],
						types: {
							data1: "bar",
							data2: "line"
						}
					},
					background: {
						color: "lightcyan"
					},
					grid: {
						y: {
							show: true
						}
					}
				}
			},
		],
		ChartSize: {
			options: {
				size: {
					height: 240,
					width: 480
				},
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				}
			}
		},
		LazyRender: [
			{
				options: {
					data: {
						columns: [
							["data1", 300, 350, 300, 0, 0, 0],
							["data2", 130, 100, 140, 200, 150, 50]
						],
						type: "line"
					}
				},
				style: [
					"#lazyRender_1 { display: none; }"
				],
				func: function(chart) {
					setTimeout(function() {
					    document.getElementById("lazyRender_1").style.display = "block";
					}, 1000)
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 300],
							["data2", 130]
						],
						type: "pie"
					},
					render: {
						lazy: true,
						observe: false
					}
				},
				func: function(chart2) {
					setTimeout(function() { chart2.flush(); }, 1000)
				}
			}
		],
		Padding: [
			{
				options: {
					data: {
						columns: [
							["data", 130, 100, 140, 35, 110, 50]
						],
						type: "area"
					},
					legend: {
					  show: false
					},
					padding: false
				}
			},
			{
				options: {
					padding: {
						top: 40,
						right: 100,
						bottom: 40,
						left: 100,
					},
					data: {
						columns: [
							["sample", 30, 200, 100, 400, 150, 250000000000]
						],
						type: "line"
					}
				}
			}
		],
		FitPadding: [
			{
				options: {
					title: {
						text: "default padding"
					},
					data: {
						columns: [
							["data", 130, 100, 140, 35, 110, 50]
						],
						type: "area"
					},
					padding: true,
					axis: {
						y2: {
							show: true
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "padding.mode='fit'"
					},
					data: {
						columns: [
							["data", 130, 100, 140, 35, 110, 50]
						],
						type: "area"
					},
					padding: {
						mode: "fit"
					},
					axis: {
						y2: {
							show: true
						}
					}
				}
			}
		],
		ColorOnover: [
			{
				options: {
					data: {
						columns: [
							["data1", 230, 200, 100, 400, 150, 250],
							["data2", 150, 320, 210, 240, 115, 125],
							["data3", 130, 220, 140, 200, 250, 450]
						],
						groups: [
							["data1", "data2", "data3"]
						],
						type: "bar"
					},
					color: {
						onover: {
							data1: "#868484",
							data2: "black",
							data3: "rgb(202, 202, 202)"
						}
					}
				}
			},
			{
				options: {
						data: {
							columns: [
								["data1", 241, 737, 78],
								["data2", 245, 164, 628],
								["data3", 990, 496, 638]
							],
							types: {
								data1: "spline",
								data2: "area",
								data3: "bar"
							}
						},
						color: {
							onover: function(d) {
						var pttr = ["red", "yellow", "cyan"];

						return pttr[(Math.floor(Math.random() * pttr.length))];
					 	}
						}
				}
			}
		],
		ColorPattern: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25],
						["data3", 130, 220, 140, 200, 250, 450],
						["data4", 250, 320, 210, 240, 215, 225],
						["data5", 430, 500, 400, 280, 290, 350],
						["data6", 100, 120, 310, 340, 415, 225]
					],
					type: "line"
				},
				color: {
					pattern: ['#1f77b4', '#aec7e8', '#ff7f0e', '#ffbb78', '#2ca02c', '#98df8a', '#d62728', '#ff9896', '#9467bd', '#c5b0d5', '#8c564b', '#c49c94', '#e377c2', '#f7b6d2', '#7f7f7f', '#c7c7c7', '#bcbd22', '#dbdb8d', '#17becf', '#9edae5']
				}
			}
		},
		ColorTiles1: {
			options: {
				data: {
					columns: [
						["data1", 10],
						["data2", 15],
						["data3", 30],
						["data4", 45],
					],
					type: "pie"
				},
				color: {
					tiles: function() {
						function circlePattern(fillColor, opacity, radiusMin, radiusMax) {
							var pattern = d3.select(document.createElementNS(d3.namespaces.svg, "pattern"))
								.attr("patternUnits", "userSpaceOnUse")
								.attr("width", "32")
								.attr("height", "32");

							var g = pattern
								.append("g")
								.style("fill", fillColor || "#000")
								.style("opacity", opacity || "0.2");

							g
								.append("circle")
								.attr("cx", "3")
								.attr("cy", "3")
								.attr("r", radiusMin || "3");

							g
								.append("circle")
								.attr("cx", "13")
								.attr("cy", "13")
								.attr("r", radiusMax || "9");

							return pattern.node();
						}

						// Should return an array of SVGPatternElement
						return [
							circlePattern("#FFF", "0.2", "3", "10"),
							circlePattern("yellow", "0.3", "3", "3")
						];
					}
				}
			}
		},
		ColorTiles2: {
			options: {
				data: {
					columns: [
						["data1", 50, 25, 45, 19, 50],
						["data2", 15, 23, 8, 17, 45],
						["data3", 30, 35, 45, 40, 20]
					],
					types: {
						data1: "area-spline",
						data2: "bar",
						data3: "bubble"
					}
				},
				color: {
					pattern: ["red", "blue", "cyan"],
					tiles: function() {
						var pattern = d3.select(document.createElementNS(d3.namespaces.svg, "pattern"))
							.attr("patternUnits", "userSpaceOnUse")
							.attr("width", "6")
							.attr("height", "6");

						var g = pattern
							.append("g")
							.attr("fill-rule", "evenodd")
							.attr("stroke-width", 1)
							.append("g")
							.attr("fill", "rgb(255, 127, 14)");

						g.append("polygon").attr("points", "5 0 6 0 0 6 0 5");
						g.append("polygon").attr("points", "6 5 6 6 5 6");

						// Should return an array of SVGPatternElement
						return [
							pattern.node()
						];
					}
				}
			}
		},
		ColorTiles3: {
			options: {
				data: {
					columns: [
						["data1", 0, 0, -35, 100, -50, -150]
					],
					type: "area"
				},
				color: {
					pattern: ["red", "blue", "cyan"],
					tiles: function() {
						/* will add below <linearGradient> definition to be used for 'fill' attribute
						<linearGradient patternUnits="userSpaceOnUse" x2="0" y2="80%">
							<stop offset="49%" stop-color="blue"></stop>
							<stop offset="50%" stop-color="grey"></stop>
							<stop offset="51%" stop-color="red"></stop>
						</linearGradient>
						 */
						var gradient = d3.select(document.createElementNS(d3.namespaces.svg, "linearGradient"))
							.attr("patternUnits", "userSpaceOnUse")
							.attr("x2", "0")
							.attr("y2", "80%");

						gradient
							.append("stop")
							.attr("offset", "49%")
							.attr("stop-color", "blue");

						gradient
							.append("stop")
							.attr("offset", "50%")
							.attr("stop-color", "grey");

						gradient
							.append("stop")
							.attr("offset", "51%")
							.attr("stop-color", "red");

						// Should return an array of SVGPatternElement
						return [
							gradient.node()
						];
					}
				},
				onrendered: function() {
	// set all data circles color to blue
	d3.selectAll(".bb-circles-data1 circle").style("fill", "blue");
				}
			}
		},
		DurationOfTransition: {
			options: {
				data: {
					url: './data/test.csv',
					type: "line"
				},
				transition: {
					duration: 100
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							url: './data/test2.csv'
						});
					}, 500),

					setTimeout(function() {
						chart.load({
							columns: [
								["data1", 30, 20, 50, 40, 60, 50],
								["data2", 200, 130, 90, 240, 130, 220],
								["data3", 300, 200, 160, 400, 250, 250]
							]
						});
					}, 1000),

					setTimeout(function() {
						chart.load({
							rows: [
								["data1", "data2", "data3"],
								[90, 120, 300],
								[40, 160, 240],
								[50, 200, 290],
								[120, 160, 230],
								[80, 130, 300],
								[90, 220, 320]
							]
						});
					}, 1500),

					setTimeout(function() {
						chart.load({
							columns: [
								["data1", null, 30, 20, 50, 40, 60, 50, 100, 200]
							]
						});
					}, 2000)
				];
			}
		},
		clipPath: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 0, 400, 0, 250]
					],
					type: "line"
				},
				axis: {
					y: {
						padding: {
							bottom: 0
						}
					}
				},
				point: {
					r: 5
				},
				clipPath: false
			}
		},
		resizeParent: {
			description: "Resize chart when parent node is resized.",
			options: {
				data: {
					columns: [
						["sample", 30, 200, 120, 400, 230, 250]
					],
					type: "line"
				},
				resize: {
					auto: "parent",
					timer: false
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						document.querySelector(".chart_area").style.width="300px";
					}, 1000),
				];
			},
		},
		resizeLive: {
			description: "Follow the container size while resizing. Redraws per frame when the chart draws within a frame, stretches the rendering when it doesn't.",
			options: {
				data: {
					columns: [
						["sample", 30, 200, 120, 400, 230, 250]
					],
					type: "line"
				},
				resize: {
					live: true
				}
			}
		},
		resizeViewBox: [
			{
				options: {
					data: {
						columns: [
							["sample", 70, 200, 120, 400, 300, 250]
						],
						type: "bar"
					},
					resize: {
						auto: "viewBox"
					}
				}
			},
			{
				options: {
					size: {
						width: 480,
						height: 240
					},
					data: {
						columns: [
							["data1", 70],
							["data2", 170],
							["data3", 120]
						],
						type: "pie"
					},
					resize: {
						auto: "viewBox"
					}
				}
			}
		]
	},
	DonutChartOptions: {
		DonutCornerRadius: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "donut"
				},
				arc: {
					cornerRadius: {
						ratio: 0.2
					}
				}
			}
		},
		DonutNeedle: [
			{
				options: {
					title: {
						text: "Custom Needle"
					},
					data: {
						columns: [
							["data1", 10],
							["data2", 10],
							["data3", 10],
							["data4", 10],
							["data5", 10],
							["data6", 10]
						],
						type: "donut"
					},
					donut: {
						title: "( {=NEEDLE_VALUE} )"
					},
					arc: {
						needle: {
							show: true,
							value: 13,
							path: function(length) {
						const len = length - 20;
						const path = `M 0 -${len + 20}
						   L -12 -${len}
						   L -5 -${len}
						   L -5 0 
						   A 1 1 0 0 0 5 0
						   L 5 -${len}
						   L 12 -${len} Z`;  
					
						   return path;
						 },
							length: 55
						}
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 25],
							["data2", 25],
							["data3", 25],
							["data4", 25]
						],
						type: "donut"
					},
					donut: {
						title: "{=NEEDLE_VALUE}%"
					},
					arc: {
						needle: {
							show: true,
							color: "red",
							length: 80,
							top: {
								width: 5,
								rx: 1,
								ry: 1
							}
						}
					}
				},
				func: function(chart2) {
					chart2.timer = [
						setTimeout(function() {
	chart2.$.needle.updateHelper(25)
}, 1000),

setTimeout(function() {
	chart2.$.needle.updateHelper(50)
}, 2000),

setTimeout(function() {
	chart2.$.needle.updateHelper(75)
}, 3000),

setTimeout(function() {
	chart2.$.needle.updateHelper(0)
}, 4000)
					];
				},
				style: [
					"#donutNeedle_1 .bb-chart-arcs-title, #donutNeedle_2 .bb-chart-arcs-title {font-size: 3em;fill: blue;transform: translateY(40px);}"
				]
			}
		],
		DonutRangeText: [{
			options: {
				title: {
					text: "Range text in 'absolute' value"
				},
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 50]
					],
					type: "donut"
				},
				arc: {
					rangeText: {
						values: [15, 50, 70, 110, 160, 195],
						unit: "absolute",
						format: function(v) {
							return v === 50 ? "Fifty" : v;
						}
					}
				}
			}
		}, {
			options: {
				title: {
					text: "Range text in 'percent' value"
				},
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 50]
					],
					type: "donut"
				},
				arc: {
					rangeText: {
						values: [15, 25, 40, 50, 63, 70, 80, 99],
						unit: "%",
						position: function(v) {
						if (v === 25) {
						  return {
						    y: -30
						  }
						}
					      }
					}
				}
			}
		}],
		LabelImage: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 90]
					],
					type: "donut"
				},
				donut: {
					label: {
						image: {
							url: "./assets/{=ID}.svg",
							width: 30,
							height: 30
						}
					}
				}
			}
		},
		LabelRatio: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "donut"
				},
				donut: {
					title: "Title Text",
					label: {
						ratio: 1.5
					}
				},
				legend: {
					show: false
				}
			},
			style: [
				"#labelRatio .bb-chart-arc text {fill: #f00;font-size: 15px;font-weight: bold;}"
			]
		},
		MultilineLabel: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 50],
						["data3", 45]
					],
					type: "donut"
				},
				donut: {
					label: {
						format: function(value, ratio, id) {
							return value +"\nHours";
								}
					}
				}
			}
		},
		MultilineTitle: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "donut"
				},
				donut: {
					title: "Title 1\nTitle 2\nTitle 3"
				}
			}
		},
		StartingAngle: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "donut"
				},
				donut: {
					startingAngle: 0.7
				}
			}
		},
		padAngle: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "donut"
				},
				donut: {
					title: "Title Text",
					padAngle: 0.1
				}
			}
		},
		LabelLine: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 50],
						["data4", 80]
					],
					type: "donut"
				},
				donut: {
					title: "Label Line",
					label: {
						format: function(value, ratio, id) {
							return value + "\n(" + (ratio * 100).toFixed(0) + "%)";
						},
						line: true
					}
				}
			}
		}
	},
	GaugeChartOptions: {
		GaugeCornerRadius: [
			{
				options: {
					data: {
						columns: [
							["data", 77]
						],
						type: "gauge"
					},
					arc: {
						cornerRadius: 15
					},
					gauge: {
						arcLength: 70,
						fullCircle: true,
						label: {
							extents: function() { return ""; }
						},
						startingAngle: -2.2,
						width: 25
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 77],
							["data2", 50],
							["data3", 20],

						],
						type: "gauge"
					},
					arc: {
						cornerRadius: {
							ratio: 0.5
						}
					},
					gauge: {
						type: "multi",
						arcLength: 95,
						fullCircle: true,
						label: {
							extents: function() { return ""; }
						},
						startingAngle: -3,
						width: 50
					}
				}
			}
		],
		GaugeFullCircle: {
			options: {
				data: {
					columns: [
						["data", 60]
					],
					type: "gauge"
				},
				gauge: {
					fullCircle: true
				}
			}
		},
		GaugeMinMax: [
			{
				options: {
					data: {
						columns: [
							["data1", 60]
						],
						type: "gauge"
					},
					gauge: {
						min: 30,
						max: 90
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30]
						],
						type: "gauge"
					},
					gauge: {
						enforceMinMax: true,
						min: 50
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 120]
						],
						type: "gauge"
					},
					gauge: {
						enforceMinMax: true,
						max: 100
					}
				}
			},
		],
		GaugeLabelImage: {
			options: {
				size: {
					height: 250
				},
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 90]
					],
					type: "gauge"
				},
				gauge: {
					width: 80,
					label: {
						image: function(v, id, i) {
						if (v < 50) {
							return null;
						} else {
						  return {
						    url: "./assets/{=ID}.svg",
						    width: 40,
						    height: 40
						  };
						}
						}
					}
				}
			}
		},
		GaugeLabelMultiline: {
			options: {
				data: {
					columns: [
						["data", 60]
					],
					type: "gauge"
				},
				gauge: {
					label: {
						format: function (value, ratio) { return value + "\nhours"; },
						extents: function (value, isMax) { return (isMax ? "Max:" : "Min:") + value; }
					}
				}
			}
		},
		GaugeLabelRatio: [
			{
				options: {
					title: {
						text: "Default label ratio"
					},
					size: {
						height: 200
					},
					data: {
						columns: [
							["data1", 100],
							["data2", 70],
							["data3", 30]
						],
						type: "gauge",
					},
					gauge: {
						width: 80
					}
				}
			},
			{
				options: {
					title: {
						text: "To make label text centered"
					},
					size: {
						height: 200
					},
					data: {
						columns: [
							["data1", 100],
							["data2", 70],
							["data3", 30]
						],
						type: "gauge",
					},
					gauge: {
						width: 80,
						label: {
							ratio: 1
						}
					}
				}
			},
			{
				options: {
					title: {
						text: "Customize label ratio by function"
					},
					size: {
						height: 200
					},
					data: {
						columns: [
							["data1", 100],
							["data2", 70],
							["data3", 30]
						],
						type: "gauge",
					},
					gauge: {
						width: 80,
						label: {
							ratio: function(d, radius, h) {
								return d.value >= 100 ? 0.6 : 1.3;
							}
						}
					}
				}
			}
		],
		GaugeNeedle: [
			{
				options: {
					data: {
						columns: [
							["Poor", 20],
							["Fair", 20],
							["Good", 20],
							["Great", 20],
							["Excellent", 20]
						],
						type: "gauge"
					},
					size: {
						height: 220
					},
					interaction: {
						enabled: false
					},
					legend: {
						show: false
					},
					gauge: {
						width: 10,
						title: "Total Quality\n{=NEEDLE_VALUE}%",
						label: {
							format: function(value, ratio, id) { return id; }
						}
					},
					arc: {
						needle: {
							show: true,
							value: 0
						}
					}
				},
				func: function(chart) {
					chart.timer = [
						setTimeout(function() { chart.$.needle.updateHelper(77, true); }, 1000),
					];
				},
				style: [
					"#gaugeNeedle_1 .bb-chart-arcs-gauge-title tspan:first-child { font-size:0.3em;}",
					"#gaugeNeedle_1 .bb-chart-arcs-gauge-title { transform:translateY(-80px);font-size:4em; }",
					"#gaugeNeedle_2 .bb-chart-arcs-gauge-title { font-size:3.5em;fill:red;transform:translateY(-40px); }"
				]
			},
			{
				options: {
					data: {
						columns: [
							["data", 80]
						],
						type: "gauge"
					},
					size: {
						height: 220
					},
					arc: {
						needle: {
							show: true,
							length: 80,
							color: "rgb(2 253 15 / 39%)",
							top: {
								width: 5
							},
							bottom: {
								rx: 0,
								ry: 0,
								width: 5
							}
						}
					},
					gauge: {
						title: "{=NEEDLE_VALUE}%",
					}
				}
			},
		],
		GaugeRangeText: [{
			options: {
				title: {
					text: "Range text in 'absolute' value"
				},
				size: {
					height: 220
				},
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 50]
					],
					type: "gauge"
				},
				arc: {
					rangeText: {
						values: [15, 50, 70, 110, 160, 195],
						unit: "absolute"
					}
				},
				gauge: {
					label: {
						format: function(value, ratio) { return value; },
						extents: function() { return ""; }
					}
				},
				
			}
		}, {
			options: {
				title: {
					text: "Range text in 'percent' value"
				},
				size: {
					height: 220
				},
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 50]
					],
					type: "gauge"
				},
				arc: {
					rangeText: {
						values: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
						unit: "%"
					}
				},
				gauge: {
					label: {
						extents: function() { return ""; }
					}
				}
			}
		},
		{
			options: {
				title: {
					text: "Fixed range text in 'percent' value"
				},
				size: {
					height: 220
				},
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 50]
					],
					type: "gauge"
				},
				arc: {
					rangeText: {
						values: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
						unit: "%",
						fixed: true
					}
				},
				gauge: {
					label: {
						extents: function() { return ""; }
					}
				}
			}
		}],
		GaugeStackData: [
			{
				options: {
					data: {
						columns: [
							["data1", 30, 10],
							["data2", 190],
							["data3", 70],
							["data4", 150],
							["data5", 50]
						],
						type: "gauge",
						order: "asc"
					},
					gauge: {
						title: "Title A"
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 100],
							["data2", 150]
						],
						type: "gauge",
						order: null
					},
					gauge: {
						max: 500,
						title: "Title B",
						label: {
							format: function(value, ratio) {
								return value;
							}
						},
						width: 80
					},
					legend: {
						show: false
					}
				}
			}
		],
		GaugeTypeMulti: {
			options: {
				data: {
					columns: [
						["data0", -100],
						["data1", -50],
						["data2", -25],
						["data3", 0],
						["data4", 25],
						["data5", 50],
						["data6", 100]
					],
					type: "gauge"
				},
				gauge: {
					type: "multi",
					max: 100, // 100 is default
					min: -100, // 0 is default, //can handle negative min e.g. vacuum / voltage / current flow / rate of change
					arcs: {
						minWidth: 5
					},
				},
				color: {
					pattern: ["#FF0000", "#FFA500", "#FFFF00", "#008000", "#0000FF", "#4B0082", "#EE82EE"],
					threshold: {
						values: [-50, -25, 0, 25, 50, 75, 100]
					}
				},
				size: {
					height: 300
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.load({
							columns: [
								["data7", -68],
								["data8", 72],
							]
						});
					}, 2000),
				];
			}
		},
		GaugeStartingAngle: {
			options: {
				data: {
					columns: [
						["data0", 25],
						["data1", 50],
						["data2", 75],
						["data3", 100],
					],
					type: "gauge"
				},
				gauge: {
					type: "multi",
					max: 100,
					min: 0, //can handle negative min e.g. vacuum / voltage / current flow / rate of change
					arcs: {
						minWidth: 5
					},
					fullCircle: false,
					startingAngle: -1 * Math.PI / 2
				},
				size: {
					height: 300
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.config("gauge.startingAngle", -1, false);

						chart.flush(true);
					}, 2000),

					setTimeout(function() {
						chart.config("gauge.startingAngle", 1, false);
						chart.flush(true);
					}, 4000),

					setTimeout(function() {
						chart.config("gauge.startingAngle", -0.5 * Math.PI, false);
						chart.config("gauge.fullCircle", true, false);
						chart.flush(true);
					}, 6000),

					setTimeout(function() {
						chart.config("gauge.startingAngle", 0 * Math.PI, false);
						chart.flush(true);
					}, 8000)
				];
			}
		},
		GaugeArcLength: {
			options: {
				data: {
					columns: [
						["data0", 25],
						["data1", 50],
						["data2", 75],
						["data3", 100],
					],
					type: "gauge"
				},
				gauge: {
					type: "single",
					max: 100,
					min: 0, //can handle negative min e.g. vacuum / voltage / current flow / rate of change
					fullCircle: true,
					arcLength: 100
				},
				size: {
					height: 300
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.config("gauge.arcLength", 75, false);
						chart.flush(true);
					}, 2000),

					setTimeout(function() {
						chart.config("gauge.arcLength", 50, false);
						chart.flush(true);
					}, 4000),

					setTimeout(function() {
						chart.config("gauge.arcLength", 25, false);
						chart.flush(true);
					}, 6000),

					setTimeout(function() {
						chart.config("gauge.arcLength", -25, false);
						chart.flush(true);
					}, 8000),

					setTimeout(function() {
						chart.config("gauge.arcLength", -50, false);
						chart.flush(true);
					}, 10000),

					setTimeout(function() {
						chart.config("gauge.arcLength", -75, false);
						chart.flush(true);
					}, 12000),

					setTimeout(function() {
						chart.config("gauge.arcLength", -100, false);
						chart.flush(true);
					}, 14000)
				];
			}
		},
		LabelLine: {
			options: {
				size: {
					height: 250
				},
				data: {
					columns: [
						["Google Cloud", 120],
						["Microsoft\nAzure", 40],
						["AWS", 130]
					],
					type: "gauge"
				},
				gauge: {
					label: {
						format: function(value, ratio, id) {
							return value + "%";
						},
						line: {
							show: true,
							distance: 25,
							text: true
						}
					},
					min: 0,
					max: 100
				}
			}
		}
	},
	LineChartOptions: {
		HidePoints: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line"
				},
				point: {
					show: false
				}
			}
		},
		LinePoint: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25],
						["data3", 170, 250, 210, 190, 175, 225],
						["data4", 283, 170, 275, 143, 220, 255]
					],
					type: "line",
					types: {
						data2: "scatter"
					}
				},
				line: {
					point: ["data1", "data3"]
				}
			}
		}
	},
	PieChartOptions: {
		CornerRadius: [
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 45],
							["data3", 25],
							["data4", 35],
							["data5", 15],
							["data6", 35]
						],
						type: "pie"
					},
					arc: {
						cornerRadius: 70
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 45],
							["data3", 25]
						],
						type: "pie"
					},
					arc: {
						cornerRadius: function(id, value, outerRadius) {
						return ({
						    data1: outerRadius * 0.3,
						    data2: value > 45 ? 50 : 0,
						    data3: 60
						})[id];
						}
					}
				}
			},
		],
		ExpandRate: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "pie"
				},
				pie: {
					expand: {
						rate: 1.007
					}
				}
			}
		},
		InnerRadius: [
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 50],
							["data3", 20]
						],
						type: "pie"
					},
					pie: {
						innerRadius: 20
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 50],
							["data3", 20]
						],
						type: "pie"
					},
					pie: {
						innerRadius: {
							data1: 50,
							data2: 80,
							data3: 0
						}
					}
				}
			},
		],
		LabelFormat: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 50]
					],
					type: "pie"
				},
				pie: {
					label: {
						format: function(value, ratio, id) {
							return d3.format('$')(value);
								}
					}
				}
			}
		},
		LabelImage: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 90]
					],
					type: "pie"
				},
				pie: {
					label: {
						image: {
							url: "./assets/{=ID}.svg",
							width: 40,
							height: 40
						}
					}
				}
			}
		},
		LabelRatio: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "pie"
				},
				pie: {
					label: {
						ratio: 2.4
					}
				},
				legend: {
					show: false
				}
			},
			style: [
				"#labelRatio .bb-chart-arc text {fill: #f00;font-size: 15px;font-weight: bold;}"
			]
		},
		MultilineLabel: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 50],
						["data3", 45]
					],
					type: "pie"
				},
				pie: {
					label: {
						format: function(value, ratio, id) {
							return value +"\nHours";
								}
					}
				}
			}
		},		
		OuterRadius: [
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 50],
							["data3", 20]
						],
						type: "pie"
					},
					pie: {
						innerRadius: 10,
						outerRadius: 100
					}
				}
			},
			{
				options: {
					data: {
						columns: [
							["data1", 30],
							["data2", 50],
							["data3", 20]
						],
						type: "pie"
					},
					pie: {
						outerRadius: {
							data1: 110,
							data2: 80
						}
					}
				}
			},
		],
		PadAngle: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 50]
					],
					type: "pie"
				},
				pie: {
					padAngle: 0.1
				}
			}
		},
		Padding: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 50],
						["data3", 20]
					],
					type: "pie"
				},
				pie: {
					padding: 3
				}
			}
		},
		StartingAngle: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 45],
						["data3", 25]
					],
					type: "pie"
				},
				pie: {
					startingAngle: 1
				}
			}
		},
		LabelLine: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 75],
						["data4", 45],
						["data5", 60]
					],
					type: "pie"
				},
				pie: {
					label: {
						format: function(value, ratio, id) {
							return (ratio * 100).toFixed(1) + "%";
						},
						line: {
							show: true,
							distance: 30,
							text: true
						}
					}
				}
			}
		}
	},
	RadarChartOptions: {
		RadarAxis: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", "Data A", "Data B", "Data C", "Data D", "Data E", "Data F", "Data G"],
						["data1", 330, 350, 200, 380, 150, 100, 230],
						["data2", 130, 100, 30, 200, 80, 200, 130]
					],
					type: "radar",
					labels: true
				},
				radar: {
					axis: {
						max: 330,
						line: {
							show: false
						},
						text: {
							show: false
						}
					},
					level: {
						text: {
							show: false
						}
					}
				}
			},
			style: [
				"#radarAxis .bb-levels polygon { stroke-dasharray: 1 3; stroke-width: 1px; }"
			]
		},
		RadarAxisMultiline: {
			options: {
				padding: {
					top: 25
				},
				data: {
					x: "x",
					columns: [
						["x", "1st\nPrize", "2nd\nPrize", "3rd\nPrize"],
						["data1", 230, 250, 100],
						["data2", 150, 150, 230]
					],
					type: "radar",
					labels: true
				},
				radar: {
					axis: {
						max: 300
					}
				}
			}
		},
		RadarLevel: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", "Data A", "Data B", "Data C", "Data D", "Data E", "Data F", "Data G", "Data H", "Data I"],
						["data1", 330, 350, 200, 400, 150, 100, 230, 30, 95],
						["data2", 130, 100, 30, 200, 80, 200, 130, 210, 195]
					],
					type: "radar"
				},
				radar: {
					level: {
						depth: 4,
						show: false,
						text: {
							format: function(x) { return x + "%"; }
						}
					},
					axis: {
						text: {
							position: {x: -15, y: -5}
						}
					}
				}
			}
		},
		RadarSize: {
			options: {
				data: {
					columns: [
						["data1", 330, 350, 220, 400, 150, 330, 230, 390, 95, 195, 220]
					],
					type: "radar"
				},
				radar: {
					size: {
						ratio: 0.75
					}
				}
			}
		}
	},
	PolarChartOptions: {
		PolarLevel: {
			options: {
				data: {
					columns: [
						["data1", 60],
						["data2", 120],
						["data3", 75]
					],
					type: "polar",
				},
				polar: {
					level: {
						depth: 4,
						max: 150,
						show: false,
						text: {
							format: function(x) { return x + "%"; }
						}
					},
				}
			}
		},
		PolarSize: {
			options: {
				data: {
					columns: [
						["data1", 60],
						["data2", 120],
						["data3", 75]
					],
					type: "polar",
				},
				polar: {
					size: {
						ratio: 0.7
					}
				}
			}
		},
		Padding: {
			options: {
				data: {
					columns: [
						["data1", 60],
						["data2", 120],
						["data3", 75]
					],
					type: "polar",
				},
				polar: {
					padding: 5
				}
			}
		},
		PadAngle: {
			options: {
				data: {
					columns: [
						["data1", 60],
						["data2", 120],
						["data3", 75]
					],
					type: "polar",
				},
				polar: {
					padAngle: 0.1
				}
			}
		},
		StartingAngle: {
			options: {
				data: {
					columns: [
						["data1", 60],
						["data2", 120],
						["data3", 75]
					],
					type: "polar",
				},
				polar: {
					startingAngle: 1
				}
			}
		},
		LabelImage: {
			options: {
				data: {
					columns: [
						["data1", 30],
						["data2", 120],
						["data3", 90]
					],
					type: "polar"
				},
				polar: {
					label: {
						image: function(v, id, i) {
						if (v < 50) {
							return null;
						} else {
						  return {
						    url: "./assets/{=ID}.svg",
						    width: 40,
						    height: 40
						  };
						}
						}
					}
				}
			}
		},
	LabelLine: {
		options: {
			data: {
				columns: [
					["Samsung\nElectronics\nKorea\nAsia", 60],
					["Apple Inc", 80],
					["Google Cloud", 120],
					["Microsoft Azure", 40],
					["Amazon\nWeb\nServices", 30],
					["Meta\nPlatforms", 20],
					["Netflix Streaming", 90],
					["Netflix Korea", 90]
				],
				type: "polar"
			},
			polar: {
				level: {
					depth: 4,  
					max: 120
				},
				label: {
					format: () => "",
					line: {
						show: true,
						distance: 15,
						text: function(value, ratio, id) {
							return id + "\n" + (ratio * 100).toFixed(1) + "%";
						}
					}
				}
			}
		}
	}
	},
	Boost: {
		useCssRule: {
			description: "Each data point's color styles are set by CSS rules, not as inline styles.<br>*Check out via devtools.",
			options: {
				boost: {
					useCssRule: true
				},
				data: {
					columns: [
						["data1", 30, 31.8, 33, 33.8, 34.4, 34.8, 35, 35, 34.6, 34.4, 34.2, 33.8, 33.4, 33.4, 33.6, 33.6, 33.8, 34, 34.2, 34, 34, 34, 34, 34, 34, 33.6, 33, 32.4, 31.8, 31.2, 30.8, 30.8, 31, 31.2, 31.4, 31.8, 32, 32, 32.2, 32.4, 32.4, 32.2, 32, 31.6, 31.2, 31, 31, 31.4, 31.8, 32.2, 32.6, 33, 33, 31.2],
						["data2", 32.8, 32.6, 32.4, 32.2, 31.8, 31.6, 31.4, 31.2, 31, 31, 31.2, 31.4, 31.6, 31.8, 32, 32, 32, 32.2, 32.2, 32.4, 32.4, 32.4, 32.2, 32.2, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32.2, 32.4, 32.4, 32.4, 32.4, 32.2, 32, 32, 32, 32.2, 32.2, 32.2, 32, 31.8, 31.4, 31.2, 31, 31, 31.2, 31.4],
						["data3", 31, 31, 30.8, 31, 31.6, 32.2, 32.6, 33, 32.8, 32.4, 32, 32, 31.8, 31.8, 31.8, 31.6, 31, 30.8, 30.8, 31, 31.6, 32.4, 33, 33.4, 33.8, 34, 34, 34, 33.8, 33.6, 33.4, 33.2, 33, 33, 33, 32.8, 32.6, 32.4, 32.2, 32, 32, 31.8, 31.6, 31.4, 31.2, 30.8, 30.6, 30.4, 30.2, 30, 30, 30, 30, 30],
						["data4", 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19.1, 19.1, 19.1, 19.4, 19.6, 19.6, 19.8, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10.1, 10.6, 11.1, 11, 11, 14, 14.8, 15.4, 15.8, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16]
					],
					type: "line",
					types: {
						data4: "bar"
					}
				},
			}
		},
		useWorker: {
			description: "Given data will be formatted in Worker thread at the initial time.<br>*Under a strict CSP which blocks <code>blob:</code> workers, serve <code>dist/billboard.worker.js</code> and point <code>boost.workerUrl</code> at it.",
			options: {
				boost: {
					// the worker source is inlined in the bundle and run through a
					// blob: URL, so there's no extra file to serve
					useWorker: true

					// "auto" offloads only past ~5,000 cells, below which structured
					// cloning costs more than the offload saves:
					//   useWorker: "auto"

					// a strict CSP blocks blob: workers. Serve the script shipped in the
					// package and point at it instead - 'useWorker' must stay on, since
					// 'workerUrl' only picks where the source comes from:
					//   useWorker: true,
					//   workerUrl: "$YOUR_PATH/dist/billboard.worker.js"

					// ESM - the file is reachable as a package subpath:
					//   import workerUrl from "billboard.js/dist/billboard.worker.js?url";
					// Vite inlines assets under 4KB as a data: URI, which a strict CSP
					// rejects just like blob:. Either opt this file out of inlining via
					// build.assetsInlineLimit, or copy it into public/ and use that path.
				},
				data: {
					columns: [
						["data1", 30, 31.8, 33, 33.8, 34.4, 34.8, 35, 35, 34.6, 34.4, 34.2, 33.8, 33.4, 33.4, 33.6, 33.6, 33.8, 34, 34.2, 34, 34, 34, 34, 34, 34, 33.6, 33, 32.4, 31.8, 31.2, 30.8, 30.8, 31, 31.2, 31.4, 31.8, 32, 32, 32.2, 32.4, 32.4, 32.2, 32, 31.6, 31.2, 31, 31, 31.4, 31.8, 32.2, 32.6, 33, 33, 31.2],
						["data2", 32.8, 32.6, 32.4, 32.2, 31.8, 31.6, 31.4, 31.2, 31, 31, 31.2, 31.4, 31.6, 31.8, 32, 32, 32, 32.2, 32.2, 32.4, 32.4, 32.4, 32.2, 32.2, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32.2, 32.4, 32.4, 32.4, 32.4, 32.2, 32, 32, 32, 32.2, 32.2, 32.2, 32, 31.8, 31.4, 31.2, 31, 31, 31.2, 31.4],
						["data3", 31, 31, 30.8, 31, 31.6, 32.2, 32.6, 33, 32.8, 32.4, 32, 32, 31.8, 31.8, 31.8, 31.6, 31, 30.8, 30.8, 31, 31.6, 32.4, 33, 33.4, 33.8, 34, 34, 34, 33.8, 33.6, 33.4, 33.2, 33, 33, 33, 32.8, 32.6, 32.4, 32.2, 32, 32, 31.8, 31.6, 31.4, 31.2, 30.8, 30.6, 30.4, 30.2, 30, 30, 30, 30, 30],
						["data4", 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30.1, 30.1, 30.1, 30.4, 30.6, 30.6, 30.8, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28.1, 28.6, 11.1, 11, 11, 14, 14.8, 15.4, 15.8, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16]
					],
					type: "scatter"
				},
			}
		}
	},
	API: {
		AxisLabel: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line",
					axes: {
						data1: "y",
						data2: "y2"
					}
				},
				axis: {
					y: {
						label: 'Y Axis Label'
					},
					y2: {
						show: true,
						label: 'Y2 Axis Label'
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.axis.labels({y2: 'New Y2 Axis Label'});
					}, 1000),

					setTimeout(function() {
						chart.axis.labels({y: 'New Y Axis Label', y2: 'New Y2 Axis Label Again'});
					}, 2000)
				];
			}
		},
		AxisRange: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line",
					axes: {
						data1: "y",
						data2: "y2"
					}
				},
				axis: {
					y2: {
						show: true,
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.axis.max(500)
					}, 1000),

					setTimeout(function() {
						chart.axis.min(-500)
					}, 2000),

					setTimeout(function() {
						chart.axis.max({y: 600, y2: 100});
					}, 3000),

					setTimeout(function() {
						chart.axis.min({y: -600, y2: -100});
					}, 4000),

					setTimeout(function() {
						chart.axis.range({max: 1000, min: -1000});
					}, 5000),

					setTimeout(function() {
						chart.axis.range({max: {y: 600, y2: 100}, min: {y: -100, y2: 0}});
					}, 6000),

					setTimeout(function() {
						chart.axis.max({x: 10});
					}, 7000),

					setTimeout(function() {
						chart.axis.min({x: -10});
					}, 8000),

					setTimeout(function() {
						chart.axis.range({max: {x: 5}, min: {x: 0}});
					}, 9000)
				];
			}
		},
		DataColor: {
			options: {
				data: {
					columns: [
						["data1", 30, 20, 50, 40, 60, 50],
						["data2", 200, 130, 90, 240, 130, 220],
						["data3", 300, 200, 160, 400, 250, 250]
					],
					type: "bar",
					colors: {
						data1: "#ff0000",
						data2: "#00ff00",
						data3: "#0000ff"
					},
					labels: true
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.data.colors({
							data1: d3.rgb("#ff0000").darker(1),
							data2: d3.rgb("#00ff00").darker(1),
							data3: d3.rgb("#0000ff").darker(1)
						});
					}, 1000),

					setTimeout(function() {
						chart.data.colors({
							data1: d3.rgb("#ff0000").darker(2),
							data2: d3.rgb("#00ff00").darker(2),
							data3: d3.rgb("#0000ff").darker(2)
						});
					}, 2000)
				];
			}
		},
		DataName: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line",
					names: {
						data1: 'Name 1',
						data2: 'Name 2'
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.data.names({data1: 'New name for data1', data2: 'New name for data2'});
					}, 1000),

					setTimeout(function() {
						chart.data.names({data1: 'New name for data1 again'});
					}, 2000)
				];
			}
		},
		Export: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 5000, 2000, 1000, 4000, 1500, 2500]
					],
					types: {
						data1: "bar",
						data2: "area"
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						// crate a div element
						var exported = document.createElement("div");

						document.getElementById("export")
							.insertAdjacentElement("afterend", exported);

						// Call after the chart finished rendering
						// (1&rpar; Default option
						chart.export(null, function(dataUrl) {
							// append an image element
							var img = document.getElementById("exported");

							if (!img) {
								img = document.createElement("img");

								img.id = "exported";
								exported.appendChild(img);
							}

							img.src = dataUrl;
						});

						// (2&rpar; Specify exported image size
						chart.export({width: 500, height:100, preserveAspectRatio: false}, function(dataUrl) {
							// append an image element
							// append an image element
							var img = document.getElementById("exported2");

							if (!img) {
								img = document.createElement("img");

								img.id = "exported2";
								exported.appendChild(img);
							}

							img.src = dataUrl;
						});
					}, 500)
				]
			}
		},
		ExportPreserveFontStyle: {
			description: "Export with preserving web font-family.",
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 5000, 2000, 1000, 4000, 1500, 2500]
					],
					types: {
						data1: "bar",
						data2: "area"
					},
					labels: true
				},
				grid: {
					x: {
						lines: [
							{
								value: 1,
								text: "Label 1",
								position: 'middle'
							},
							{
								value: 3,
								text: "Label 3"
							}
						]
					},
					y: {
						lines: [
							{
								value: 4000,
								text: "Y Label 1"
							},
						]
					}
				},
			},
			style: [
				`@font-face {
  font-family: 'Alfa Slab One';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(https://fonts.gstatic.com/s/alfaslabone/v17/6NUQ8FmMKwSEKjnm5-4v-4Jh2dJhe_escmA.woff2) format('woff2');
}
	
#exportPreserveFontStyle svg {
  font-family: 'Alfa Slab One';
}`
			],
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						// crate a div element
						var exported = document.createElement("div");

						document.getElementById("exportPreserveFontStyle")
							.insertAdjacentElement("afterend", exported);

						// Preserve web-font style
						chart.export({
							preserveFontStyle: true
						}, function(dataUrl) {
							var img = document.getElementById("exported");

							if (!img) {
								img = document.createElement("img");

								img.id = "exported";
								exported.appendChild(img);
							}

							img.src = dataUrl;
						});
					}, 1000)
				]
			}
		},
		Flow: {
			options: {
				data: {
					x: "x",
					columns: [
						["x", '2012-12-29', '2012-12-30', '2012-12-31'],
						["data1", 230, 300, 330],
						["data2", 190, 230, 200],
						["data3", 90, 130, 180]
					],
					type: "line"
				},
				axis: {
					x: {
						type: "timeseries",
						tick: {
							format: '%m/%d',
						}
					}
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.flow({
							columns: [
								["x", '2013-01-11', '2013-01-21'],
								["data1", 500, 200],
								["data2", 100, 300],
								["data3", 200, 120]
							],
							duration: 1500,
							done: function() {
								chart.flow({
									columns: [
																				["x", '2013-02-11', '2013-02-12', '2013-02-13', '2013-02-14'],
																				["data1", 200, 300, 100, 250],
																				["data2", 100, 90, 40, 120],
																				["data3", 100, 100, 300, 500]
									],
									length: 0,
									duration: 1500,
									done: function() {
																				chart.flow({
																						columns: [
																								["x", '2013-03-01', '2013-03-02'],
																								["data1", 200, 300],
																								["data2", 150, 250],
																								["data3", 100, 100]
																						],
																						length: 2,
																						duration: 1500,
																						done: function() {
																								chart.flow({
																										columns: [
																												["x", '2013-03-21', '2013-04-01'],
																												["data1", 500, 200],
																												["data2", 100, 150],
																												["data3", 200, 400]
																										],
																										to: '2013-03-01',
																										duration: 1500
																								});
																						}
																				});
	 									}
								});
							},
						});
					}, 1000)
				];
			}
		},
		Regions: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				regions: [
					{
						axis: "y",
						start: 300,
						end: 400,
						class: "fill_green",
					},
					{
						axis: "y",
						start: 0,
						end: 100,
						class: "fill_green",
					}
				]
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.regions([
							{
								axis: "y",
								start: 250,
								end: 350,
								class: "fill_red"
							},
							{
								axis: "y",
								start: 25,
								end: 75,
								class: "fill_red"
							}
						])
					}, 1000)
				];
			},
			style: [
				"#regions .fill_green { fill: green; }",
				"#regions .fill_red { fill: red; }"
			]
		},
		Resize: {
			options: {
				data: {
					columns: [
						["data1", 30, 200, 100, 400, 150, 250],
						["data2", 50, 20, 10, 40, 15, 25]
					],
					type: "line"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.resize({height: 100, width: 300})
					}, 1000),

					setTimeout(function() {
						chart.resize({height: 200})
					}, 2000),

					setTimeout(function() {
						chart.resize();
					}, 3000)
				];
			}
		},
		UpdateConfig: {
			options: {
				data: {
					columns: [
						["data", 91.4]
					],
					type: "gauge"
				},
				gauge: {
					max: 1000
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						// update gauge.max to 100, and redraw with changed option
						chart.config("gauge.max", 100, true);
					}, 1000)
				];
			}
		},
		XGrid: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				}
			},
			func: function(chart) {
				chart.timer = [
					setTimeout(function() {
						chart.xgrids([{value: 1, text: 'Label 1'}, {value: 4, text: 'Label 4'}]);
					}, 1000),

					setTimeout(function() {
						chart.xgrids([{value: 2, text: 'Label 2'}]);
					}, 2000),

					setTimeout(function() {
						chart.xgrids.add([{value: 3, text: 'Label 3', class: "hoge"}]);
					}, 3000),

					setTimeout(function() {
						chart.xgrids.remove({value: 2});
					}, 4000),

					setTimeout(function() {
						chart.xgrids.remove({class: "hoge"});
					}, 5000),

					setTimeout(function() {
						chart.xgrids([{value: 1, text: 'Label 1'}, {value: 4, text: 'Label 4'}]);
					}, 6000),

					setTimeout(function() {
						chart.xgrids.remove();
					}, 7000)
				];
			}
		}
	},

	Style: {
		StyleForRegion: {
			options: {
				data: {
					columns: [
						["sample", 30, 200, 100, 400, 150, 250]
					],
					type: "line"
				},
				regions: [
					{start: 0, end: 1},
					{start: 2, end: 4, class: "foo"}
				]
			},
			style: [
				"#styleForRegion .bb-region-0 {fill:red;}",
				"#styleForRegion .bb-region.foo {fill:green;}"
			]
		},
		StyleForGrid: {
			options: {
				data: {
					columns: [
						["data1", 100, 200, 1000, 900, 500]
					],
					type: "line"
				},
				grid: {
					x: {
						lines: [{value: 2}, {value: 4, class: "grid4", text: 'LABEL 4'}]
					},
					y: {
						lines: [{value: 500}, {value: 800, class: "grid800", text: 'LABEL 800'}]
					}
				}
			},
			style: [
				"#styleForGrid .bb-xgrid-line line {stroke: blue;}",
				"#styleForGrid .bb-xgrid-line.grid4 line {stroke: pink;}",
				"#styleForGrid .bb-xgrid-line.grid4 text {fill: pink;}",
				"#styleForGrid .bb-ygrid-line line {stroke: red;}",
				"#styleForGrid .bb-ygrid-line.grid800 line {stroke: green;}",
				"#styleForGrid .bb-ygrid-line.grid800 text {fill: green;}"
			]
		},
		StyleForLines: {
			options: {
				data: {
					columns: [
						["data1", 100, 200, 1000, 900, 500],
						["data2", 20, 40, 500, 300, 200]
					],
					type: "line"
				},
				line: {
					classes: [
						'line-class-data1',
						'line-class-data2'
					]
				}
			},
			style: [
				"#styleForLines .line-class-data1 { stroke-dasharray: 3 4; stroke-width: 3px; }",
				"#styleForLines .line-class-data2 { stroke-dasharray: 2 4; stroke-width: 2px; }"
			]
		}
	}
};
