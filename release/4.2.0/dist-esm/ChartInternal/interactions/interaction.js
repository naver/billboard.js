/*!
* Copyright (c) 2017 ~ present NAVER Corp.
 * billboard.js project is licensed under the MIT license
 * 
 * billboard.js, JavaScript chart library
 * https://naver.github.io/billboard.js/
 * 
 * @version 4.2.0
*/
import { drag } from "d3-drag";
import { select } from "d3-selection";
import { $ARC, $AXIS, $COMMON, $SHAPE } from "../../config/classes.js";
import { KEY } from "../../module/Cache.js";
import { emulateEvent, getBoundingRect, getPointer, getTransformCTM, hasViewBox } from "../../module/util/dom.js";
import { isNumber, isObject } from "../../module/util/type-checks.js";
// src/ChartInternal/interactions/interaction.ts
/**
* Copyright (c) 2017 ~ present NAVER Corp.
* billboard.js project is licensed under the MIT license
*/
var interaction_default = {
	/**
	* Expand data shape/point
	* @param {number} index Index number
	* @param {string} id Data id
	* @param {boolean} reset Reset expand state
	* @private
	*/
	setExpand(index, id, reset) {
		const $$ = this;
		const { config, $el: { circle } } = $$;
		circle && config.point_focus_expand_enabled && $$.expandCircles(index, id, reset);
		$$.expandBarTypeShapes(true, index, id, reset);
	},
	/**
	* Expand/Unexpand bar type shapes
	* @param {boolean} expand Expand or unexpand
	* @param {number} i Shape index
	* @param {string} id Data id
	* @param {boolean} reset Reset expand style
	* @private
	*/
	expandBarTypeShapes(expand = true, i, id, reset) {
		const $$ = this;
		["bar", "candlestick"].filter((v) => $$.$el[v]).forEach((v) => {
			reset && $$.$el[v].classed($COMMON.EXPANDED, false);
			$$.getShapeByIndex(v, i, id).classed($COMMON.EXPANDED, expand);
		});
	},
	/**
	* Handle data.onover/out callback options
	* @param {boolean} isOver Over or not
	* @param {number|object} d data object
	* @param {Element} [element] The element hovered, when it isn't the first shape of the data
	* @private
	*/
	setOverOut(isOver, d, element) {
		const $$ = this;
		const { config, state: { customType, hasRadar, hasTreemap }, $el: { main } } = $$;
		const isArcishData = isObject(d);
		if (isArcishData || d !== -1) {
			const callback = config[isOver ? "data_onover" : "data_onout"].bind($$.api);
			config.color_onover && $$.setOverColor(isOver, d, isArcishData);
			if (isArcishData) {
				const suffix = $$.getTargetSelectorSuffix(d.id);
				const selector = customType || hasTreemap ? `${$COMMON.target + suffix} .${$SHAPE.shape}` : $ARC.arc + suffix;
				callback(d, element ?? main.select(`.${selector}`).node());
			} else if (!config.tooltip_grouped) {
				const last = $$.cache.get(KEY.setOverOut) || [];
				const shapesAtIndex = main.selectAll(`.${$SHAPE.shape}-${d}`).filter(function(d) {
					return $$.isWithinShape(this, d);
				});
				const shape = shapesAtIndex.filter(function() {
					return last.every((v) => v !== this);
				});
				if (!isOver || shapesAtIndex.empty() || last.length === shape.size() && shape.nodes().every((v, i) => v !== last[i])) while (last.length) {
					const target = last.pop();
					config.data_onout.bind($$.api)(select(target).datum(), target);
				}
				shape.each(function() {
					if (isOver) {
						callback(select(this).datum(), this);
						last.push(this);
					}
				});
				$$.cache.add(KEY.setOverOut, last);
			} else {
				if (isOver) hasRadar && $$.isPointFocusOnly() ? $$.showCircleFocus($$.getAllValuesOnIndex(d, true)) : $$.setExpand(d, null, true);
				!$$.isMultipleX() && main.selectAll(`.${$SHAPE.shape}-${d}`).each(function(d) {
					callback(d, this);
				});
			}
		}
	},
	/**
	* Call data.onover/out callback for touch event
	* @param {number|object} d target index or data object for Arc type
	* @private
	*/
	callOverOutForTouch(d) {
		const $$ = this;
		const last = $$.cache.get(KEY.callOverOutForTouch);
		if (isObject(d) && last ? d.id !== last.id : d !== last) {
			(last || isNumber(last)) && $$.setOverOut(false, last);
			(d || isNumber(d)) && $$.setOverOut(true, d);
			$$.cache.add(KEY.callOverOutForTouch, d);
		}
	},
	/**
	* Return draggable selection function
	* @returns {function}
	* @private
	*/
	getDraggableSelection() {
		const $$ = this;
		const { config, state } = $$;
		return config.interaction_enabled && config.data_selection_draggable && $$.drag ? drag().on("drag", function(event) {
			state.event = event;
			$$.drag(getPointer(event, this));
		}).on("start", function(event) {
			state.event = event;
			$$.dragstart(getPointer(event, this));
		}).on("end", (event) => {
			state.event = event;
			$$.dragend();
		}) : () => {};
	},
	/**
	* Dispatch a mouse event.
	* @private
	* @param {string} type event type
	* @param {number} index Index of eventRect
	* @param {Array} mouse x and y coordinate value
	*/
	dispatchEvent(type, index, mouse) {
		const $$ = this;
		const { config, state: { eventReceiver, hasAxis, customType, hasRadar, hasTreemap }, $el: { eventRect, radar, svg, treemap } } = $$;
		let element = ((customType || hasTreemap) && eventReceiver.rect || hasRadar && radar.axes.select(`.${$AXIS.axis}-${index} text`) || eventRect || $$.getArcElementByIdOrIndex?.(index))?.node?.();
		if (element) {
			const isMultipleX = $$.isMultipleX();
			const isRotated = config.axis_rotated;
			let { width, left, top } = getBoundingRect(element);
			if (hasAxis && !hasRadar && !isMultipleX) {
				const coords = eventReceiver.coords[index];
				if (coords) {
					width = coords.w;
					left += coords.x;
					top += coords.y;
				} else {
					width = 0;
					left = 0;
					top = 0;
				}
			}
			let x = left + (mouse ? mouse[0] : 0) + (isMultipleX || isRotated ? 0 : width / 2);
			let y = top + (mouse ? mouse[1] : 0) + (isRotated ? 4 : 0);
			if (hasViewBox(svg) && $$.$el.eventRect) {
				const ctm = getTransformCTM($$.$el.eventRect.node(), x, y, false);
				x = ctm.x;
				y = ctm.y;
			}
			const params = {
				screenX: x,
				screenY: y,
				clientX: x,
				clientY: y,
				bubbles: hasRadar
			};
			if (customType || hasTreemap) element = ($$.$el[customType] ?? treemap).node();
			emulateEvent[/^(mouse|click)/.test(type) ? "mouse" : "touch"](element, type, params);
		}
	},
	setDragStatus(isDragging) {
		this.state.dragging = isDragging;
	},
	/**
	* Unbind zoom events
	* @private
	*/
	unbindZoomEvent() {
		const { $el: { canvas, eventRect, svg, zoomResetBtn } } = this;
		eventRect?.on(".zoom wheel.zoom .drag", null);
		canvas?.on(".zoom wheel.zoom .drag", null);
		svg?.on("wheel", null);
		zoomResetBtn?.on("click", null).style("display", "none");
	},
	/**
	* Unbind all attached events
	* @private
	*/
	unbindAllEvents() {
		const $$ = this;
		const { $el: { arcs, eventRect, legend, region, svg, treemap }, brush, state: { customType } } = $$;
		const list = [
			"wheel",
			"click",
			"mouseover",
			"mousemove",
			"mouseout",
			"touchstart",
			"touchmove",
			"touchend",
			"touchstart.eventRect",
			"touchmove.eventRect",
			"touchend.eventRect",
			".brush",
			".drag",
			".zoom",
			"wheel.zoom",
			"dblclick.zoom"
		].join(" ");
		[
			svg,
			eventRect,
			region?.list,
			brush?.getSelection(),
			arcs?.selectAll("path"),
			legend?.selectAll("g"),
			$$.$el[customType],
			treemap
		].forEach((v) => v?.on(list, null));
		$$.unbindZoomEvent?.();
	}
};
export { interaction_default as default };
