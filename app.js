function app_err(t, o) {
	try {
			o.f = '715-app-' + t;
			fetch('/error', {
					method: 'POST',
					headers: {
							'content-type': 'application/json'
					},
					body: JSON.stringify(o)
			}).then(r => r.text()).then(t => t).catch(e => e);
	} catch (e) {}
}
self.onunhandledrejection = ({reason: r={}}) => app_err('rej', {
	e: r.message,
	s: r.stack
});
self.onerror = (m, f, l, c, e) => app_err('exc', {
	e: m,
	s: (e && e.stack) || (f + '@' + l + ':' + c)
});
(function() {
	var f;
	function m(a, b, c, d) {
			a.bb({
					M: b,
					D: c
			}, d)
	}
	function aa(a, b, c, d, e) {
			a.bb({
					M: b,
					D: c,
					I: d
			}, e);
			return new Promise((h, k) => a.pc[d] = {
					Ve: h,
					Ue: k
			})
	}
	function n(a, b, c, d) {
			999 < a.I && (a.I = 100);
			return aa(a, b, c, a.I++, d)
	}
	function ba(a, b, c) {
			if (!a.pc[b])
					return aa(a, b, c, b)
	}
	class ca {
			constructor({port: a, send: b, Ed: c, client: d}, e={})
			{
					this.methods = {};
					d ? (a = new MessageChannel, d.postMessage({}, [a.port2]), (this.port = a.port1).onmessage = this.sa.bind(this)) : a ? (this.port = a).onmessage = this.sa.bind(this) : (this.port = b, c && (c.onmessage = this.sa.bind(this)));
					this.methods = e;
					this.pc = Array(1E3);
					this.I = 100
			}
			fd(a)
			{
					this.methods[a] = void 0;
					return this
			}
			async sa({data: {M: a, I: b, D: c, X: d}={}})
			{
					if (a)
							try {
									let e,
											h;
									const [k, g] = await (null == (h = (e = this.methods)[a]) ? void 0 : h.call(e, c)) || [];
									b && this.bb({
											I: b,
											D: k
									},
									g)
							} catch (e) {
									b && this.bb({
											I: b,
											X: e instanceof Error ? {
													message: e.message,
													stack: e.stack
											} : e
									})
							}
					else
							b && (a = this.pc[b], d ? a.Ue(d) : a.Ve(c), this.pc[b] = void 0)
			}
			bb(a, b=[])
			{
					this.port.postMessage(a, b)
			}
	}
	class da extends ca {
			constructor(a={})
			{
					var b = window.parent;
					super({
							Ed: window
					}, a);
					this.send = b
			}
			bb(a, b)
			{
					let c;
					null == (c = this.send) || c.postMessage(a, "*", b)
			}
	}
	;
	function ea() {
			let a;
			return null != (a = (document.cookie.match(RegExp(";?X=([^;]+)")) || [])[1]) ? a : ""
	}
	;
	const fa = navigator.userAgent;
	let ha,
			ia;
	var ja = navigator.standalone,
			p = (/iphone|ipad/i.test(fa) || /^((?!chrome|android|firefox).)*safari/i.test(fa) && 1 < navigator.maxTouchPoints) && Number(null == (ha = fa.match(/Version\/(\d+)/)) ? void 0 : ha[1]),
			ka = Number(null == (ia = fa.match(/Chrome\/(\d+)/)) ? void 0 : ia[1]),
			la = /SamsungBrowser|Instagram/i.test(fa),
			q = window.self !== window.parent;
	Object.$ = Object.assign;
	Object.Sd = (a, b) => {
			for (const c in b)
					b.hasOwnProperty(c) && (a[c] = b[c] instanceof Array ? (a[c] instanceof Array ? a[c] : []).concat(b[c]) : b[c] instanceof Object ? Object.Sd(a[c] instanceof Object ? a[c] : {}, b[c]) : b[c]);
			return a
	};
	Object.Qd = a => Object.keys(a).length;
	Object.cf = (a, b) => {
			const c = {};
			for (const d in b)
					c[d] = 1 === b[d] ? a[d] : b[d] instanceof Function ? b[d](a) : b[d];
			return c
	};
	Object.Ga = (a, b, c=!0) => {
			if (!(a instanceof Object && b instanceof Object))
					return a === b;
			if (a instanceof Array || b instanceof Array)
					return Array.Ga(a, b, c);
			const d = Object.keys(a);
			if (d.length !== Object.keys(b).length)
					return !1;
			for (const e of d)
					if (!Object.Ga(a[e], b[e], c))
							return !1;
			return !0
	};
	Function.Wb = a => new Promise(b => setTimeout(b, a));
	function ma(a, b) {
			a.Pa();
			a.interval = setInterval(a, b);
			a()
	}
	function na(a, b=0) {
			var c = [];
			a.Pa();
			-1 === b ? a() : a.timeout = setTimeout(a, b, ...c)
	}
	Function.prototype.Pa = function() {
			this.timeout && clearTimeout(this.timeout);
			this.interval && clearInterval(this.interval);
			this.timeout = this.interval = 0;
			return this
	};
	Array.Ga = (a, b, c) => {
			if (!(a instanceof Array && b instanceof Array && a.length === b.length))
					return !1;
			if (c)
					for (let d = a.length; d--;)
							if (!Object.Ga(a[d], b[d], c))
									return !1;
			if (!c)
					for (const d of a)
							if (!b.some(e => Object.Ga(d, e, c)))
									return !1;
			return !0
	};
	Array.Pd = () => {
			var a = 0;
			const b = [];
			if (30 < a)
					for (; 30 <= a; --a)
							b.push(a);
			else
					for (; 30 >= a; a += 1)
							b.push(a);
			return b
	};
	function oa(a) {
			for (let b = a.length, c; c = Math.floor(Math.random() * b), b--;)
					[a[b], a[c]] = [a[c], a[b]];
			return a
	}
	f = Array.prototype;
	f.gd = function() {
			return this[Math.floor(Math.random() * this.length)]
	};
	f.cb = function(a) {
			a = a instanceof Function ? this.findIndex(a) : this.indexOf(a);
			~a && this.splice(a, 1);
			return this
	};
	f.$a = function(a) {
			this.includes(a) || this.push(a);
			return this
	};
	f.lb = function(a) {
			void 0 !== a && this.unshift(a);
			return this
	};
	f.ob = function(...a) {
			(a = a.filter(b => void 0 !== b)).length && this.push(...a);
			return this
	};
	f.la = function(a) {
			a && this.forEach(a)
	};
	f.zb = Array.prototype.map;
	f.Zc = Array.prototype.sort;
	String.prototype.$ = function(...a) {
			let b = 0;
			return this.replace(/~/g, () => a[b++])
	};
	String.prototype.Dc = function() {
			return `<l>${this}</l>`
	};
	function pa(a) {
			return a.replace(/[٠١٢٣٤٥٦٧٨٩]/g, b => (b.charCodeAt(0) - 1632).toString()).replace(/[۰۱۲۳۴۵۶۷۸۹]/g, b => (b.charCodeAt(0) - 1776).toString())
	}
	String.prototype.Number = function() {
			return Number(this.replace(/,/g, "")) || 0
	};
	Number.$ = (a, b=0) => "number" === typeof a ? a.$(b) : "-";
	Number.Xc = a => Math.floor(Math.random() * (a - 0 + 1)) + 0;
	Number.Nd = a => a ? Math.floor(a / 36E5) + ":" + r(Math.floor(a % 36E5 / 6E4)) + ":" + r(Math.floor(a / 1E3 % 60)) : "-";
	Number.lf = a => Math.floor(a / 3600) + ":" + r(Math.floor(a % 3600 / 60));
	Number.jf = a => {
			if (!a)
					return "0";
			let b = Math.floor(Math.log(Math.abs(a)) / Math.log(1024));
			return (a / 1024 ** b).toFixed(1) + ["B", "K", "M", "G", "T"][b]
	};
	Number.Wc = () => (Number(void 0) || 0).Wc();
	Number.ra = (a, b) => "number" === typeof a ? a.$(b) : "-";
	Number.gd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
	Number.prototype.$ = function(a=0) {
			return this.toFixed(a).replace(/\B(?=(\d{3},?)+(?!\d))/g, ",")
	};
	Number.prototype.ra = function(a=0) {
			return this.toFixed(a).replace(/\B(?=(\d{3},?)+(?!\d))/g, ",")
	};
	Number.prototype.Wc = function() {
			if (!this)
					return "-";
			const a = Math.floor(Math.log(Math.abs(this)) / Math.log(1024));
			return (this / 1024 ** a).toFixed(2) + ["B", "K", "M", "G", "T"][a]
	};
	function qa(a, b, c) {
			return a < b ? b : "number" === typeof c && a > c ? c : a
	}
	function r(a) {
			return ("0".repeat(2) + a).slice(-2)
	}
	const ra = -(6E4 * (new Date).getTimezoneOffset());
	Date.mf = a => [1, 5, 9, 13, 17, 22, 26, 30].includes(a % 33);
	Date.rc = () => {
			a += 1;
			b += 1595;
			var a = -355668 + 365 * b + 8 * ~~(b / 33) + ~~((b % 33 + 3) / 4) + NaN + (7 > a ? 31 * (a - 1) : 30 * (a - 7) + 186);
			var b = 400 * ~~(a / 146097);
			a %= 146097;
			36524 < a && (b += 100 * ~~(--a / 36524), a %= 36524, 365 <= a && a++);
			b += 4 * ~~(a / 1461);
			a %= 1461;
			365 < a && (b += ~~((a - 1) / 365), a = (a - 1) % 365);
			a += 1;
			let c;
			const d = [0, 31, 0 === b % 4 && 0 !== b % 100 || 0 === b % 400 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
			for (c = 0; 13 > c && a > d[c]; c++)
					a -= d[c];
			return new Date(b, c - 1, a)
	};
	Date.ra = (a, b) => a ? (a instanceof Date ? a : new Date(a)).ra(b) : "-";
	Date.rf = () => {
			const a = new Date;
			a.setHours(0, 0, 0, 0);
			return a
	};
	Date.sf = () => Math.floor((Date.now() + ra) / 864E5);
	Date.df = () => Math.floor((Date.now() + ra) / 864E5);
	f = Date.prototype;
	f.ra = function(a="y/M/D") {
			if (!this.getTime())
					return "-";
			const {y: b, m: c, d} = this.rc();
			return a.replace(/[YyMDhms]/g, e => {
					switch (e) {
					case "Y":
							return b;
					case "y":
							return b.toFixed().slice(-2);
					case "M":
							return c + 1;
					case "D":
							return d;
					case "h":
							return r(this.getHours());
					case "m":
							return r(this.getMinutes());
					case "s":
							return r(this.getSeconds())
					}
			})
	};
	f.$ = function(a) {
			const {y: b, m: c, d} = this.rc();
			return a({
					Cf: b,
					Df: b.toFixed().slice(-2),
					Bf: c + 1,
					Af: d,
					wf: this.getFullYear(),
					yf: this.getUTCFullYear(),
					vf: this.getMonth(),
					xf: this.getUTCMonth(),
					uf: this.getDate(),
					Oe: this.getUTCDate(),
					H: this.getHours(),
					h: this.getUTCHours(),
					M: this.getMinutes(),
					m: this.getUTCMinutes(),
					S: this.getSeconds(),
					s: this.getUTCSeconds()
			})
	};
	f.rc = function() {
			var a = this.getFullYear(),
					b = this.getMonth() + 1,
					c = this.getDate();
			let d;
			d = 2 < b ? a + 1 : a;
			c = 355666 + 365 * a + ~~((d + 3) / 4) - ~~((d + 99) / 100) + ~~((d + 399) / 400) + c + [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][b - 1];
			a = -1595 + 33 * ~~(c / 12053);
			c %= 12053;
			a += 4 * ~~(c / 1461);
			c %= 1461;
			365 < c && (a += ~~((c - 1) / 365), c = (c - 1) % 365);
			186 > c ? (b = 1 + ~~(c / 31), c = 1 + c % 31) : (b = 7 + ~~((c - 186) / 30), c = 1 + (c - 186) % 30);
			return {
					y: a,
					m: b - 1,
					d: c
			}
	};
	f.$a = function(a) {
			this.setTime(this.getTime() + a);
			return this
	};
	f.Nd = function(a=!1) {
			return a ? this.getUTCHours() : this.getHours()
	};
	const u = "object" == typeof window ? window : self,
			sa = u.location,
			ta = u.history;
	Function.prototype.ja = function() {
			if (!this.event)
					return this;
			const a = this.event.type,
					b = this.event.zf,
					c = this.event.Bd;
			(a instanceof Array ? a : [a]).forEach(d => c.removeEventListener(d, this, b));
			this.event = null;
			return this
	};
	Number.prototype.ra = function(a=0) {
			return this.toFixed(a).replace(/\B(?=(\d{3},?)+(?!\d))/g, ",").Dc()
	};
	URL.Rd = a => a && (a instanceof URL ? a : new URL(a, sa.href));
	URL.Pb = () => new URL(sa.href);
	URL.prototype.ca = function() {
			return (this.pathname.match(/[0-9a-f]{24}$/i) || [])[0]
	};
	function ua(a) {
			return (a = a.xc("s")) ? "true" === a || "1" === a : !0
	}
	URL.prototype.xc = function(a) {
			let b;
			return null != (b = this.searchParams.get(a)) ? b : void 0
	};
	URL.prototype.Set = function(a, b) {
			if ("string" === typeof a)
					void 0 === b || null === b || b instanceof Array && !b.length ? this.searchParams.delete(a) : this.searchParams.set(a, b.toString());
			else
					for (const [c, d] of Object.entries(a))
							this.Set(c, d);
			return this
	};
	URL.prototype.Ga = function(a) {
			return this.pathname === (null == a ? void 0 : a.pathname)
	};
	ArrayBuffer.hf = function(a, b) {
			var c = null == a ? void 0 : a.byteLength;
			if (!c || c !== (null == b ? void 0 : b.byteLength))
					return !1;
			c = c % 4 ? c % 2 ? Int8Array : Int16Array : Int32Array;
			a = a.buffer ? new c(a.buffer, a.byteOffset, a.byteLength / c.BYTES_PER_ELEMENT) : new c(a);
			b = b.buffer ? new c(b.buffer, b.byteOffset, b.byteLength / c.BYTES_PER_ELEMENT) : new c(b);
			for (c = a.length; c--;)
					if (a[c] !== b[c])
							return !1;
			return !0
	};
	Uint8Array.pa = function(a) {
			if (!/^([0-9a-f]{2})*$/i.test(a))
					throw Error("HEX Error: " + a);
			const b = new Uint8Array(a.length / 2);
			for (let c = 0; c < a.length; c += 2)
					b[c / 2] = parseInt(a.slice(c, c + 2), 16);
			return b
	};
	Uint8Array.Ld = a => Uint8Array.from(atob(a), b => b.charCodeAt(0));
	Uint8Array.gd = function(a) {
			const b = new Uint8Array(a);
			for (; a--;)
					b[a] = Number.Xc(255);
			return b
	};
	Uint8Array.prototype.pa = function() {
			const a = [];
			for (let b = this.length; b--;)
					a[b] = ("00" + this[b].toString(16)).slice(-2);
			return a.join("")
	};
	Uint8Array.prototype.Ld = function() {
			let a = "";
			for (let b = 0; b < this.length; b++)
					a += String.fromCharCode(this[b]);
			return btoa(a)
	};
	Uint16Array.prototype.sc = Uint32Array.prototype.sc = function() {
			return new Uint8Array(this.buffer)
	};
	DataView.prototype.p = 0;
	DataView.prototype.sc = function() {
			return new Uint8Array(this.buffer)
	};
	function va(a, b) {
			a.setUint8(a.p++, b);
			return a
	}
	function wa(a, b) {
			a.setUint16((a.p += 2) - 2, b, !1);
			return a
	}
	function xa(a, b) {
			var c = a.sc(),
					d = c.set;
			var e = b.length;
			e = (a.p += e) - e;
			d.call(c, b, e);
			return a
	}
	Blob.pa = a => new Blob([Uint8Array.pa(a)]);
	const ya = {};
	function v(a) {
			if (a)
					return a.$ || new (ya[a.tagName.toLowerCase()] || w)(a)
	}
	function x(a) {
			return new za(Array.from(a).zb(b => b.$ || v(b)))
	}
	function y(a, b=!1) {
			return v(b ? a.e.offsetParent : a.e.parentElement)
	}
	function Aa(a, b, c) {
			if (!c || c.e.compareDocumentPosition(a.e) & Node.DOCUMENT_POSITION_CONTAINED_BY) {
					if (!b)
							for (let d = a, e; ; d = e)
									if ((e = y(d)) === c)
											return d;
					if (b)
							for (; a && c !== a; a = y(a))
									if ("string" === typeof b ? a.e.tagName.toUpperCase() === b.toUpperCase() : a instanceof b)
											return a
			}
	}
	function z(a, b="") {
			a.e.innerHTML = b;
			return a
	}
	function A(a, b, c) {
			void 0 !== c && (null === c ? a.e.removeAttribute(b) : a.e.setAttribute(b, c.toString()));
			return a
	}
	function Ba(a) {
			let b;
			return null != (b = a.e.textContent) ? b : ""
	}
	function Ca(a, b) {
			a = a.e.getAttribute(b);
			try {
					return a && JSON.parse(a)
			} catch (c) {
					return a
			}
	}
	function Da(a, b) {
			const c = a.e.dataset,
					d = {};
			for (const e in a.e.dataset)
					try {
							d[e] = JSON.parse(c[e] || "")
					} catch (h) {
							d[e] = c[e]
					}
			return b ? d[b] : d
	}
	function Ea(a) {
			a.e.nc = a.e.scrollHeight;
			return a
	}
	function B(a, b, c) {
			void 0 === c ? void 0 !== b && (a.e.className = b) : -1 === c ? a.e.classList.toggle(b) : c ? a.e.classList.add(b) : c || a.e.classList.remove(b);
			return a
	}
	function Fa(a, b) {
			return "number" === typeof b ? a.e.classList.item(b) : "string" === typeof b ? a.e.classList.contains(b) : a.e.className
	}
	function C(a, ...b) {
			b.length && a.e.classList.remove(...b);
			return a
	}
	function D(a, ...b) {
			b.length && a.e.classList.add(...b);
			return a
	}
	function E(a, b, c=null) {
			a.e.style[b] = "number" === typeof c ? c + "px" : c;
			return a
	}
	function Ga(a, b=!1) {
			return b ? a.e.getBoundingClientRect().top : a.e.offsetTop
	}
	function Ha(a, b=!1) {
			return b ? a.e.scrollWidth : a.e.offsetWidth
	}
	function Ia(a, b=!1) {
			return b ? a.e.scrollHeight : a.e.offsetHeight
	}
	function F(a, b, c, d={}, e=a.e) {
			if (!c)
					return a;
			if (c.event)
					throw Error("Event");
			const {capture: h=!0, passive: k=!0, once: g=!1, event: l=null} = d;
			l && na(() => c(l));
			const t = {
					capture: h,
					passive: k,
					once: g
			};
			c.event = {
					type: b,
					Se: t,
					Bd: e
			};
			(b instanceof Array ? b : [b]).forEach(N => e.addEventListener(N, c, t));
			return a
	}
	function G(a, b) {
			if (!b || !b.event)
					return a;
			let {type: c, Se: d, Bd: e} = b.event;
			(c instanceof Array ? c : [c]).forEach(h => e.removeEventListener(h, b, d));
			b.event = null;
			return a
	}
	function H(a, b, c=!1, d) {
			null == b || b.aa(a, !1, c, d);
			return a
	}
	function Ja(a, b=y(a)) {
			return H(a, b, !0)
	}
	function Ka(a, b, c) {
			b ? a.e.replaceChild(c.e, b.e) : a.aa(c);
			return a
	}
	function I(a, b=!0) {
			if (b) {
					let c;
					null == (c = y(a)) || c.Hc(a)
			}
			return a
	}
	function La(a, b) {
			return b === a || !!(a.e.compareDocumentPosition(b.e) & Node.DOCUMENT_POSITION_CONTAINED_BY)
	}
	function J(a, b) {
			a.Qa = b;
			return a
	}
	function K(a, b, c, d) {
			return F(a, b, c, d, window)
	}
	function Ma(a) {
			!0 !== a.draggable && (x(B(a, "draggable", a.draggable = !0).e.children).la(b => A(b, Na, !0)), a.vc.event || F(F(F(F(a, "dragstart", a.vc = a.vc.bind(a), {
					capture: !1
			}), "dragenter", a.bd = a.bd.bind(a), {
					capture: !1
			}), "dragover", a.cd = a.cd.bind(a), {
					capture: !1,
					passive: !1
			}), "dragend", a.ad = a.ad.bind(a), {
					capture: !1
			}))
	}
	function Oa(a, b) {
			a.Na = b;
			return a
	}
	class w {
			static oa(a)
			{
					ya[a] = this
			}
			get rect()
			{
					return this.e.getBoundingClientRect()
			}
			get top()
			{
					return this.rect.y + u.scrollY
			}
			get left()
			{
					return this.rect.x + u.scrollX
			}
			get height()
			{
					return this.e.offsetHeight
			}
			get Pe()
			{
					return this.e.scrollHeight
			}
			get width()
			{
					return this.e.offsetWidth
			}
			get tag()
			{
					return this.e.tagName
			}
			get children()
			{
					let a;
					return null != (a = this.Ne) ? a : this.Ne = new Pa(this.e.children)
			}
			get parent()
			{
					return v(this.e.parentElement)
			}
			constructor(a="div")
			{
					this.e = "string" === typeof a ? document.createElement(a) :
					a;
					this.e.$ = this;
					this.id = this.e.id
			}
			ca(a)
			{
					void 0 !== a && (this.e.id = (this.id = a).toString());
					return this
			}
			Text(a="")
			{
					this.e.textContent = a.toString();
					return this
			}
			ja()
			{
					return z(this, "")
			}
			md(a)
			{
					A(this, "title", (null == a ? 0 : a.length) ? a : null);
					return this
			}
			ma(a)
			{
					return A(this, "title", this.title = a)
			}
			ba(a=!0)
			{
					this.e.style.display = (this.hidden = !a) ? "none" : "";
					return this
			}
			async Cb()
			{
					await (document.fullscreenElement !== this.e ? this.e.requestFullscreen() : document.exitFullscreen());
					return this
			}
			qa(a=1)
			{
					-1 === a && (a = this.disabled);
					return B(this, "disabled", this.disabled = this.e.disabled = !a)
			}
			na(a=!0)
			{
					return B(this, "loading", a)
			}
			Opacity(a)
			{
					this.e.style.opacity = a.toString();
					return this
			}
			Dc(a=!0)
			{
					return B(this, "ltr", a)
			}
			Ba(a=1, b)
			{
					-1 === a && (a = this.collapsed);
					if (a && this.collapsed)
							if (this.Rb = () => {
									E(E(this, Qa), L);
									null == b || b()
							}, y(this, !0)) {
									var c = this.Pe;
									E(E(E(F(this, Ra, this.Rb, {
											once: !0
									}), Sa, "all " + Math.min(Math.max(c, 200), 800) + "ms ease-out"), L, c), Ta)
							} else
									this.Rb();
					else
							a || this.collapsed || (c = this.height, E(E(Ea(E(E(E(G(this, this.Rb), L, c),
							Qa, "hidden"), Sa, "all " + Math.min(Math.max(c, 200), 800) + "ms ease-in")), L, 0), Ta, 0));
					this.collapsed = !a;
					return B(B(this, "x-expanded", a), "x-collapsed", !a)
			}
			Rb() {}
			aa(a, b=!1, c=!1, d=null)
			{
					b && this.ja();
					if (void 0 === a || null === a)
							return this;
					let e;
					a instanceof za && (a = a.a);
					if (a instanceof Array)
							e = document.createDocumentFragment(),
							a.la(k => k && e.appendChild(k.e));
					else if (a instanceof w)
							e = a.e;
					else
							return z(this, a.toString());
					this.draggable && (a instanceof Array ? a : [a]).la(k => null == k ? void 0 : A(k, Na, !0));
					let h;
					this.e.insertBefore(e,
					d ? c ? d.e : d.e.nextSibling : c ? null != (h = this.e.children[0]) ? h : null : null);
					return this
			}
			Hc(a)
			{
					this.e.removeChild(a.e);
					return this
			}
			Qa()
			{
					return !1
			}
			async vc(a)
			{
					const b = Aa(v(a.target), null, this);
					b && (M(a).Zd().Image(new w), await Function.Wb(1), D(this, "drop"), this.Ma = b)
			}
			bd(a)
			{
					if (this.Ma) {
							const b = Aa(v(M(a).target), null, this);
							let c;
							b && b !== this.Ma && b !== (null == (c = v(a.relatedTarget)) ? void 0 : Aa(c, null, this)) && (this.Ma.e.compareDocumentPosition(b.e) & Node.DOCUMENT_POSITION_PRECEDING && this.aa(this.Ma, !1, !0, b) || this.Ma.e.compareDocumentPosition(b.e) &
							Node.DOCUMENT_POSITION_FOLLOWING && this.aa(this.Ma, !1, !1, b))
					}
			}
			cd(a)
			{
					this.Ma && O(a)
			}
			async ad(a)
			{
					this.Ma && (M(a), await Function.Wb(1), C(this, "drop"), this.Ma = null)
			}
			hd(a)
			{
					this.e.scroll({
							top: void 0,
							left: a,
							behavior: "smooth"
					})
			}
			toString()
			{
					return this.id
			}
	}
	class Pa {
			constructor(a)
			{
					this.c = a
			}
			hb(a)
			{
					return v(this.c[a])
			}
			get first()
			{
					return v(this.c[0])
			}
			get vb()
			{
					return v(this.c[this.c.length - 1])
			}
			get length()
			{
					return this.c.length
			}
			get oe()
			{
					return Array.from(this.c).map(a => v(a))
			}
			Yc(a, b)
			{
					return this.oe.reduce(a, b)
			}
	}
	function Ua(a, b) {
			return a.a.reduce((c, d, e) => b(d, e) || c, !1)
	}
	class za {
			constructor(a=[])
			{
					this.o = {};
					for (let b = this.length = (this.a = a).length; b--;)
							this.o[a[b].id] = a[b]
			}
			la(a)
			{
					this.a.forEach(a)
			}
			map(a)
			{
					return this.a.map(a)
			}
			zb(a)
			{
					return this.a.map(a)
			}
			reduce(a, b)
			{
					return this.a.reduce(a, b)
			}
			Yc(a, b)
			{
					return this.a.reduce(a, b)
			}
			Zc(a)
			{
					this.a.sort(a);
					return this
			}
			some(a)
			{
					return this.a.some(a)
			}
			filter(a)
			{
					return new za(this.a.filter(a))
			}
			sort(a)
			{
					return this.a.sort(a)
			}
			hb(a)
			{
					return this.o[a] || this.a[a]
			}
	}
	var Na = "draggable",
			Qa = "overflowY",
			L = "height",
			Ta = "padding",
			Sa = "transition",
			Ra = "transitionend";
	const Va = new w(document.body);
	new w(document.head);
	var P;
	(function(a) {
			class b extends w {
					constructor(g="a")
					{
							super(g)
					}
					Ta(g)
					{
							g && g.startsWith("http") && this.ld();
							let l;
							return A(this, "href", g + (g.includes("?") ? "&" : "?") + (null != (l = this.query) ? l : ""))
					}
					ld()
					{
							return A(this, "target", "_blank")
					}
					Od()
					{
							return Ca(this, "href")
					}
					Md()
					{
							return Ca(this, "target")
					}
			}
			a.A = b;
			class c extends w {
					constructor(g)
					{
							super(g || "b")
					}
			}
			a.B = c;
			class d extends w {
					get height()
					{
							return this.e.height
					}
					get width()
					{
							return this.e.width
					}
					get src()
					{
							return this.e.src
					}
					constructor(g="img")
					{
							super(g)
					}
					Fb(g)
					{
							g && (this.e.src =
							g);
							return this.ba(!!g)
					}
					Ja(g)
					{
							return new Promise((l, t) => {
									this.e.onload = () => l(this);
									this.e.onerror = () => t();
									this.e.src = g
							})
					}
			}
			a.Ac = d;
			class e extends w {
					constructor()
					{
							super(...arguments);
							this.rate = 1
					}
					get time()
					{
							return this.e.currentTime
					}
					get paused()
					{
							return this.e.paused
					}
					get fb()
					{
							return !this.e.paused
					}
					get duration()
					{
							return this.e.duration
					}
					Fb(g)
					{
							this.e.src = g;
							return this
					}
					async Play(g=-1)
					{
							-1 !== g && (this.e.currentTime = g);
							await this.e.play();
							this.e.playbackRate = this.rate;
							return this
					}
					Fc()
					{
							this.e.pause();
							return this
					}
					pb()
					{
							this.e.paused ?
							this.Play() : this.Fc();
							return this
					}
					ta()
					{
							return this.Fc().ya(0)
					}
					Vb(g)
					{
							this.e.playbackRate = this.rate = g;
							return this
					}
					ya(g)
					{
							this.e.currentTime = g;
							return this
					}
					ee(g)
					{
							this.e.ontimeupdate = () => g(this.e.currentTime, this.e.duration);
							return this
					}
			}
			class h extends e {
					constructor(g="video")
					{
							super(g)
					}
					ce()
					{
							A(this, "playsinline", "playsinline");
							return this
					}
					ba(g)
					{
							g || this.ta();
							return super.ba(g)
					}
					async Play(g=-1)
					{
							-1 !== g && (this.e.currentTime = g);
							await this.e.play();
							return this
					}
			}
			a.ke = h;
			class k extends e {
					constructor(g="audio")
					{
							super(g)
					}
			}
			a.ef = k;
			b.oa("a");
			c.oa("b");
			d.oa("img");
			h.oa("video");
			k.oa("audio")
	})(P || (P = {}));
	function M(a) {
			a.stopImmediatePropagation();
			return a
	}
	function O(a) {
			a.preventDefault();
			return a
	}
	window.DragEvent && (DragEvent.prototype.Zd = function() {
			this.dataTransfer && (this.dataTransfer.effectAllowed = "move");
			return this
	}, DragEvent.prototype.Image = function(a, b=0, c=0) {
			let d;
			null == (d = this.dataTransfer) || d.setDragImage(a.e, b, c);
			return this
	});
	class Wa extends w {
			constructor(a=null)
			{
					super("x-overlay");
					this.Nc = null;
					this.Lc = a
			}
			aa(a, b, c, d)
			{
					if (!a)
							return this;
					let e;
					null == (e = this.Lc) || E(e, Qa, "hidden");
					let h;
					null == (h = this.Nc) || I(h);
					return super.aa(this.Nc = a, b, c, d).ca(a.id)
			}
			ja()
			{
					let a;
					null == (a = this.Lc) || E(a, Qa, "auto");
					return super.ja()
			}
			Hc(a)
			{
					let b;
					null == (b = this.Lc) || E(b, Qa, "auto");
					this.Nc = null;
					return super.Hc(a)
			}
	}
	;
	class Xa extends w {
			constructor()
			{
					super("x-toast");
					this.yc = this.yc.bind(this)
			}
			Ic(a, b)
			{
					z(B(this, "toast x " + b), a);
					na(this.yc.Pa(), 3E3)
			}
			yc()
			{
					return C(this, "x")
			}
	}
	;
	class Ya extends w {
			constructor(a="section")
			{
					super(a);
					this.Re = !1;
					let b;
					this.title = null != (b = Da(this, "title")) ? b : "";
					this.We = Da(this, "route")
			}
			ma(a)
			{
					this.title = a;
					let b;
					null == (b = this.Na) || b.ma(a);
					return this
			}
			Ta(a)
			{
					this.url = a;
					return this
			}
			jb(a, b)
			{
					return Oa(this, a).Ta(b)
			}
			async Ja(a, b)
			{
					return (await this.na(!0).Ia((null != b ? b : this.Re || !a.Ga(this.url)) ? await Za(a) : void 0, a)).Ta(a).na(!1)
			}
			async Ia()
			{
					return this
			}
			Error()
			{
					return this
			}
	}
	Ya.oa("section");
	function $a(a, b, c=".*", d=a.url) {
			if (a.Kb !== b.ba(1)) {
					let e;
					null == (e = a.Kb) || e.ba(0)
			}
			if ((a.Kb = b).Na === a)
					return a;
			H(b, a.da).jb(a, d);
			d = a.Za.findIndex(e => e[0].test(c));
			~d ? a.Za[d][1] = b : a.Za.push([new RegExp(b.We || "^" + c + "$", "i"), b]);
			return a
	}
	class ab extends Ya {
			constructor(a="x-layout")
			{
					super(a);
					this.Za = [];
					this.level = 1;
					D(this, "layout");
					let b;
					this.da = null != (b = x(this.e.getElementsByTagName("x-main")).hb(0)) ? b : H(new w("x-main"), this)
			}
			jb(a, b)
			{
					this.level = qa(a.level || 0, 0) + 1;
					return super.jb(a, b)
			}
			async Ja(a)
			{
					let b;
					const c = a.pathname.slice(1),
							d = null == (b = this.Za.find(e => e[0].test(c))) ? void 0 : b[1];
					await $a(this.Ta(a), !this.Kb && v(this.da.e.children[0]) || (d ? d instanceof Function ? new d : d : await Za(a, this.level)), c, a);
					this.na(!1);
					await this.Kb.Ja(a);
					return this
			}
			Error(a)
			{
					let b;
					null == (b = this.Kb) || b.Error(a);
					return this
			}
	}
	ab.oa("x-layout");
	async function bb(a, b) {
			if (b) {
					if ("number" === typeof b) {
							if (Math.abs(b) < ta.length)
									return ta.go(b);
							let c;
							b = (null == (c = window.location.pathname.match(/^\/[^/]+\//)) ? void 0 : c[0]) || "/"
					}
					if (b.startsWith("http") && (window.location.href = b))
							return Function.Wb(6E4);
					b = URL.Rd(b);
					window.history.replaceState({
							scroll: u.scrollY
					}, "");
					window.history.pushState({
							scroll: 0
					}, "", b);
					await a.Ja(b)
			}
	}
	class cb extends ab {
			constructor()
			{
					window.history.scrollRestoration = "manual";
					super(document.body.children[0]);
					K(F(this.aa(this.Ke = new Xa).aa(new Wa(Va)), "click", this.Wd.bind(this), {
							capture: !1,
							passive: !1
					}), "popstate", a => this.Ja(URL.Pb(), a.state.scroll));
					x(this.e.getElementsByTagName("x-loading")).hb(0)
			}
			Xb(a={})
			{
					for (const [b, c] of Object.entries(a))
							this.Za.push([new RegExp(b, "i"), c]);
					return this.Ja(URL.Pb())
			}
			ma(a)
			{
					document.title = a;
					return this
			}
			Wd(a)
			{
					if (0 === a.button) {
							M(a);
							for (var b = v(a.target), c = b, d; c &&
							c !== this;) {
									if (c.disabled)
											return O(a);
									if (c.Qa(b, a))
											break;
									if (c instanceof P.A && (d = c.Od()))
											return !c.Md() && (O(a), bb(this, d));
									c = y(c)
							}
					}
			}
			Ta(a)
			{
					ta.replaceState({}, "", a);
					return super.Ta(a)
			}
			async Ja(a, b)
			{
					const c = this.url;
					var d = this.url = a;
					if (d.pathname + d.search + "" !== (null == c ? void 0 : c.pathname + c.search + ""))
							try {
									(await super.Ja(a)).hd(b)
							} catch (e) {
									console.error(e),
									this.Error(e)
							}
					return this
			}
			hd(a)
			{
					a && window.scrollTo({
							top: a
					})
			}
			Ic(a, b="")
			{
					this.Ke.Ic(a, b)
			}
	}
	;
	const Q = new cb;
	async function db(a) {
			var b;
			const c = a.response.status,
					d = null != (b = a.response.headers.get("content-type")) ? b : "";
			if (400 <= c)
					try {
							throw (await a.response.json()).ex.msg;
					} catch (e) {
							throw "string" === typeof e ? e : c;
					}
			300 <= c ? a = bb(Q, a.response.headers.get("$Location")) : d.includes("text/html") ? (a = await a.response.text(), b = document.createElement("div"), b.innerHTML = a, a = v(b.children[0])) : a = d.includes("application/json") ? await a.response.json() : await a.response.text();
			return a
	}
	class eb {
			constructor(a)
			{
					this.response = a
			}
	}
	async function Za(a, b=-1) {
			let c;
			return null == (c = await fb(new gb, a, {
					method: "GET",
					headers: {
							$Level: b
					}
			})) ? void 0 : db(c)
	}
	function hb(a, b, c, d) {
			try {
					console.log(a, b, c, d);
					let e;
					const h = {
							f: "715-" + a,
							m: b + (q ? "-iframe" : ""),
							a: c,
							e: d.message || d,
							s: null == (e = d.stack) ? void 0 : e.trim(),
							t: Error().stack.trim()
					};
					fetch("/error", {
							method: "POST",
							headers: {
									"Content-Type": "application/json"
							},
							body: JSON.stringify(h)
					}).then(k => k.text()).then(k => k).catch(k => k)
			} catch (e) {}
	}
	async function fb(a, b, {method: c, headers: d, body: e}={}) {
			if (a.aborted)
					throw 413;
			try {
					const h = e instanceof Blob || e instanceof Uint8Array || e instanceof ReadableStream;
					return new eb(await fetch(b.toString(), {
							signal: a.abort.signal,
							method: c || (e ? h ? "PUT" : "POST" : "GET"),
							body: h ? e : JSON.stringify(e),
							headers: Object.assign({
									$Level: "-1",
									"content-type": "application/" + (h ? "octet-stream" : "json")
							}, d)
					}))
			} catch (h) {
					throw "اتصال به سرور برقرار نشد.";
			}
	}
	class gb {
			constructor()
			{
					this.abort = new AbortController
			}
			xc(a)
			{
					return fb(this, a, {
							method: "GET",
							headers: {
									$Level: -1
							}
					})
			}
			async bb(a, b)
			{
					return fb(this, a, {
							method: "POST",
							body: b
					})
			}
	}
	;
	function ib(a, b) {
			try {
					void 0 === b ? window.localStorage.removeItem(a) : window.localStorage.setItem(a, b.toString())
			} catch (c) {
					throw "خطایی در خواندن نوشتن اطلاعات LocalStorage روی داد. لطفا Third Party Cookie را در تنظیمات مرورگر فعال نمایید.";
			}
	}
	function jb(a) {
			try {
					let c;
					if (null == (c = window.localStorage.getItem(a)))
							var b = void 0;
					else {
							a = c;
							try {
									b = JSON.parse(a)
							} catch (d) {
									b = a
							}
					}
					return b
			} catch (c) {
					throw "خطایی در خواندن اطلاعات LocalStorage روی داد. لطفا Third Party Cookie را در تنظیمات مرورگر فعال نمایید.";
			}
	}
	;
	function kb(a, b) {
			if (navigator.wakeLock)
					if (b)
							a.lock || navigator.wakeLock.request("screen").then(c => (a.lock = c).onrelease = () => a.lock && kb(a, !0)).catch(c => {
									hb("wakelock", "Lock", {
											v: document.visibilityState
									}, c);
									Q.Ic("برنامه دسترسی لازم برای روشن نگه داشتن صفحه را ندارد.", "r")
							});
					else {
							let c;
							null == (c = a.lock) || c.release();
							a.lock = null
					}
			else
					14 <= p && (a.lc || (a.lc = (new P.ke).ce().Fb("data:video/mp4;base64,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").ee(c =>
					.6 < c && a.lc.ya(.3 * Math.random()))), b ? a.lc.Play().catch(c => hb("wakelock", "Play", {
							v: document.visibilityState,
							l: a.lock
					}, c)) : a.lc.Fc(), a.lock = b)
	}
	class lb {}
	;
	function mb(a) {
			const b = a.head;
			if (b)
					return (a.head = b.next) ? a.head.Oa = void 0 : a.gb = void 0, b.Oa = b.next = void 0, a.size--, b
	}
	class nb {
			constructor()
			{
					this.size = this.push = 0;
					this.head = this.gb = null
			}
			ob(a)
			{
					this.push++;
					this.size++ ? this.gb = (a.Oa = this.gb).next = a : this.head = this.gb = a;
					return this
			}
			wc()
			{
					(void 0).Oa ? (void 0).Oa.next = (void 0).next : this.head = (void 0).next;
					(void 0).next ? (void 0).next.Oa = (void 0).Oa : this.gb = (void 0).Oa;
					this.size--
			}
			ja()
			{
					for (let a = this.head; a; a = a.next)
							a.Oa = a.head = void 0;
					this.head = this.gb = null;
					this.size = 0
			}
	}
	;
	class ob extends w {
			constructor(a)
			{
					super(document.createElementNS("http://www.w3.org/2000/svg", a))
			}
			ka(a)
			{
					return A(this, "fill", a)
			}
			Gc(a, b)
			{
					return A(A(this, "x", a), "y", b)
			}
	}
	class R extends ob {
			constructor(a, b, c=0, d=0)
			{
					super("svg");
					A(D(this, "svg"), "viewBox", `${c} ${d} ${a} ${b}`)
			}
			Rect(a, b)
			{
					return E(E(this, "width", a), L, b)
			}
	}
	class S extends ob {
			constructor(a)
			{
					super("polygon");
					A(this, "points", a)
			}
	}
	class T extends ob {
			constructor(a)
			{
					super("path");
					this.Ia(a)
			}
			Ia(a)
			{
					return A(this, "d", a)
			}
	}
	class pb extends ob {
			constructor(a, b, c)
			{
					super("circle");
					a = A(A(this, "cx", a), "cy", b);
					A(a, "r", c)
			}
	}
	class qb extends ob {
			constructor()
			{
					super("rect");
					var a = this.Gc(50, 35);
					A(A(a, "width", 25), "height", 75)
			}
	}
	;
	const rb = {
			0: "خطای نامشخصی روی داد.",
			[102]: "ارتباط با سرور برقرار نشد.",
			541: "خطایی در فعال کردن خروجی صدا روی داد.",
			[540]: "خطایی هنگام ذخیره اطلاعات در دیتابیس روی داد.",
			550: "مطلبی با این شناسه وجود نداشت.",
			551: "فعالسازی این لایسنس نیاز به نسخه جدیدتری از پخش کننده دارد.",
			[560]: "لایسنس وارد شده صحیح نبود.",
			[561]: "این لایسنس وجود نداشت یا حذف شده است.",
			[562]: "دفعات مجاز استفاده از این لایسنس تمام شده است.",
			[563]: "دفعات مجاز استفاده از این لایسنس در نسخه وب تمام شده است.",
			[564]: "لایسنس این دستگاه توسط ناشر لغو شده است و از پخش کننده حذف گردید.",
			[583]: "دانلود این حساب محدود شده است. برای اطلاعات بیشتر با پشتیبانی تماس بگیرید.",
			[584]: "دسترسی به این مطلب به یکی از دلایل پشت سر نگذاشتن آزمون پیش نیاز، عدم پرداخت اقساط یا ... ممکن نیست. برای اطلاعات بیشتر با پشتیبانی تماس بگیرید.",
			582: "این فایل به طور کامل آپلود نشده است، لطفا بعدا تلاش کنید."
	};
	const sb = u.AudioContext || u.webkitAudioContext;
	u.AudioContext || (AudioBuffer.prototype.copyToChannel = function(a, b) {
			b = this.getChannelData(b);
			for (let c = 0; c < a.length; c++)
					b[c] = a[c]
	});
	class tb {
			constructor()
			{
					this.gain = 1;
					this.list = new nb
			}
			Ra()
			{
					if (!this.ga)
							try {
									return this.ga = new sb, this.ga.suspend(), this.Nb = this.ga.createGain(), this.Nb.gain.value = this.gain, this.Nb.connect(this.ga.destination), this.next = 0, this.rate = this.ga.sampleRate, "running" === this.ga.state && this.ga.suspend(), this
							} catch (a) {
									throw hb("audio", "Start", null, a), 541;
							}
			}
			async Play(a=!0)
			{
					if (this.ga) {
							var b = this.ga.state;
							try {
									const c = "running" === this.ga.state;
									await (a ? !c && this.ga.resume() : c && this.ga.suspend())
							} catch (c) {
									throw hb("audio",
									"Play", {
											b: a,
											o: b,
											n: this.ga.state,
											v: document.visibilityState,
											r: this.ga.sampleRate
									}, c), 541;
							}
					}
			}
			ob({c0: a, c1: b})
			{
					if (this.ga) {
							var c,
									d = (null == (c = this.list.head) ? void 0 : c.end) < this.ga.currentTime && mb(this.list);
							d && d.length === a.length || (d = this.ga.createBuffer(b.length ? 2 : 1, a.length, this.rate));
							this.list.ob(d);
							d.copyToChannel(a, 0, 0);
							b.length && d.copyToChannel(b, 1, 0);
							a = this.ga.createBufferSource();
							a.connect(this.Nb);
							a.buffer = d;
							d.source = a;
							this.next < this.ga.currentTime && (this.next = this.ga.currentTime);
							a.start(this.next);
							return d.end = this.next += d.duration
					}
			}
			ja(a=!1)
			{
					let b;
					for (let c = null == (b = this.list) ? void 0 : b.head; c; c = c.next)
							try {
									c.end = -1,
									c.source.stop()
							} catch (d) {}
					a && (this.list = new nb);
					this.next = 0;
					return this
			}
			xa()
			{
					let a;
					null == (a = this.ga) || a.close();
					this.ga = null;
					return this
			}
			Ca(a)
			{
					this.gain = a;
					this.Nb && (this.Nb.gain.value = a);
					return this
			}
	}
	;
	function ub(a) {
			let b = new Date(0);
			b.setMilliseconds(a);
			return b.toISOString().substr(11, 8)
	}
	;
	function vb(a, b, c=!1, d=!1) {
			const e = b / a.max * 100 + "%";
			E(a.ze, "left", e);
			E(a.De, "width", e);
			(a.track || d) && a.ia(b, c, d);
			return a
	}
	function wb(a, b) {
			a.max = b;
			return a
	}
	class xb extends w {
			constructor()
			{
					super("x-slider");
					F(this.aa([this.De = new w("x-prog"), this.ze = new w("x-knob")]), "mousedown", this.Ec.bind(this));
					this.Da = this.Da.bind(this);
					this.Ka = this.Ka.bind(this)
			}
			Ec(a)
			{
					a.button || (K(K(D(this, "x"), "mousemove", this.Da, {
							passive: !1
					}), "mouseup", this.Ka, {
							passive: !1
					}), this.Id = !0)
			}
			Da(a, b)
			{
					O(M(a));
					const c = this.rect;
					vb(this, qa(a.x - c.left, 0, c.width) / c.width * this.max, !0, b);
					return this
			}
			Ka(a)
			{
					G(G(C(this.Da(a, !0), "x"), this.Da), this.Ka);
					this.Id = !1
			}
			fa(a, b=!1)
			{
					return this.Id ? this :
					vb(this, a, !1, b)
			}
			nb(a)
			{
					this.ia = a;
					return this
			}
			ia() {}
	}
	;
	class yb extends w {
			constructor()
			{
					super("x-cover");
					this.aa([this.te = (new P.Ac).ca("back"), this.da = (new P.Ac).ca("main"), this.Lb = (new w).ca("start").ba(0)]).ba(!1)
			}
			Bb(a, b=!1)
			{
					this.te.Fb(a && "/img/" + a);
					this.da.Fb(a && "/img/" + a).ba(!b);
					this.Lb.ba(b);
					this.ba(!!a || b)
			}
	}
	;
	var U;
	(function(a) {
			class b extends w {
					constructor(e="input")
					{
							super(e)
					}
					mb(e="")
					{
							this.e.name = e.toString().trim();
							return this
					}
					qb(e)
					{
							this.e.type = e;
							return this
					}
					Db(e="")
					{
							this.e.placeholder = e;
							return this
					}
					nb(e)
					{
							this.e.onchange = e;
							return this
					}
					fa(e="")
					{
							this.e.value = e;
							return this
					}
					ha()
					{
							return this.e.value
					}
					Ub(e)
					{
							return A(Ka(this, this.ea, this.ea = (new w("datalist")).ca("$" + Number.Xc(9E9)).aa(e.map(h => (new w("option")).Text(h)))), "list", this.ea.id)
					}
			}
			a.be = b;
			class c extends b {
					constructor()
					{
							super("input");
							this.qb("file")
					}
					ha()
					{
							return null
					}
			}
			a.kf =
			c;
			class d extends b {
					constructor()
					{
							super("button");
							this.qb("button")
					}
					na(e=!0)
					{
							return B(this, "i-loading", e).qa(!e)
					}
			}
			a.uc = d
	})(U || (U = {}));
	function zb(a) {
			F(F(a, "click", b => M(b), {
					capture: !0
			}), "mousedown", a.Ec.bind(a), {
					capture: !1
			})
	}
	function Ab(a, b=!1) {
			a.wa.la(c => c.$a(b));
			return a
	}
	function Bb(a, b=!1) {
			a.wa.la(c => c.cb(b))
	}
	function Cb(a, b, c=!1) {
			a.Va.$a(b);
			const d = a.Va.length;
			if (a.max < d) {
					let h;
					null == (h = a.Va[0]) || h.cb(c)
			}
			let e;
			null == (e = a.Na) || Db(e, b, 1 === d, d === a.wa.length, c);
			a.Xa.aa(Eb(b))
	}
	function Fb(a, b, c=!1) {
			const d = a.Va.length;
			if (c && a.Va.length <= a.min)
					throw null;
			let e;
			null == (e = a.Na) || Gb(e, b, d === a.wa.length, 1 === d, c);
			a.Va.cb(b)
	}
	function Hb(a, b, c=!1) {
			a.ia(b, c, a);
			let d;
			null == (d = a.Na) || d.ia(b, c)
	}
	class Ib extends w {
			constructor()
			{
					super("X-LIST");
					this.Xa = new w("x-tags");
					this.Va = [];
					this.Da = this.Da.bind(this);
					this.Ka = this.Ka.bind(this)
			}
			ia() {}
			nb(a)
			{
					this.ia = a;
					return this
			}
			qb(a)
			{
					if (!(this.type = a))
							return this;
					a === Jb && zb(this);
					a === Kb && Ma(this);
					let b;
					null == (b = this.wa) || b.la(c => Lb(c, a));
					return this
			}
			Sa(a, b)
			{
					this.min = a;
					this.max = b;
					return this
			}
			ma(a)
			{
					A(this, "data-label", a);
					return this
			}
			Eb(a)
			{
					this.wa = x(this.aa(a.zb((b, c) => Lb(Oa(b instanceof Mb ? b : (new Mb).Sb(c, b), this), this.type).Gc(c)), !0).e.children);
					this.Xa.ja();
					this.Va = [];
					return this
			}
			Ec(a)
			{
					M(a);
					if (!this.disabled && 0 === a.button) {
							var b = Aa(v(a.target), Mb, this);
							b && (this.Ze = Fa(b, "x"), F(this, "mousemove", this.Da, {
									capture: !0,
									event: a
							}), K(this, "mouseup", this.Ka, {
									capture: !0
							}))
					}
			}
			Da(a)
			{
					(a = Aa(v(a.target), Mb, this)) && (this.Ze ? a.cb(!0) : a.$a(!0))
			}
			Ka()
			{
					G(G(this, this.Da), this.Ka)
			}
			fa(a, b=!1)
			{
					this.Na || Bb(this, b);
					this.draggable && this.aa(this.wa.Zc((c, d) => c.Sc - d.Sc));
					void 0 !== a && (a instanceof Array && 1 !== this.max ? this.draggable ? a.reverse().la(c => {
							let d;
							return null == (d = this.yb(c,
							b)) ? void 0 : Ja(d, this)
					}) : a.forEach(c => this.yb(c, b)) : this.yb(a, b));
					return this
			}
			yb(a, b=!1)
			{
					const c = a instanceof Array;
					let d;
					return null == (d = this.wa.hb(c ? a[0] : a)) ? void 0 : d.fa(c ? a[1] : [], b)
			}
			ha()
			{
					const a = (this.draggable ? x(this.e.querySelectorAll(":scope > X-LI.xx")) : this.Va).map(b => b.ha());
					return 1 === this.max ? a[0] : a
			}
	}
	var Jb = 1,
			Kb = 2;
	function Lb(a, b) {
			if (b) {
					let c;
					null == (c = a.ea) || c.qb(b)
			}
			return a
	}
	function Db(a, b, c=!1, d=!1, e=!1) {
			c && Nb(a, e);
			if (d) {
					let h;
					null == (h = a.kc) || Ob(h, !1)
			}
			D(a, "xx", d ? "x" : "").ia(b, e)
	}
	function Eb(a) {
			let b;
			return null != (b = a.kc) ? b : a.kc = new Pb(a)
	}
	function Gb(a, b, c=!1, d=!1, e=!1) {
			d && Qb(a, e);
			if (c) {
					let h;
					null == (h = a.kc) || Ob(h, !0)
			}
			C(a, "x", d ? "xx" : "").ia(b, e)
	}
	function Nb(a, b) {
			Cb(a.Na, a, b);
			a.oc = !0;
			return a
	}
	function Qb(a, b) {
			Fb(a.Na, a, b);
			a.oc = !1;
			let c;
			null == (c = a.kc) || I(c);
			return a
	}
	class Mb extends w {
			constructor(a, b)
			{
					super("X-LI");
					this.oc = !1;
					this.aa(this.ic = new w("X-LL"));
					void 0 !== a && this.Sb(a, b)
			}
			Sb(a, b)
			{
					return this.ca(b._id || a).Tb(b.name || b).ba(0 <= (b.stat || 1))
			}
			qa(a=!0)
			{
					Eb(this).qa(a);
					return super.qa(a).ba(a)
			}
			Tb(a)
			{
					this.ic.aa(z(new w("X-LT"), this.label = a.toString()), !0);
					return this
			}
			Ub(a)
			{
					let b;
					null == (b = this.ea) || I(b);
					return this.aa(this.ea = Oa(a, this))
			}
			Gc(a)
			{
					this.Sc = a;
					return this
			}
			Eb(a)
			{
					return this.Ub((new Ib).Eb(a))
			}
			Qa(a)
			{
					La(this.ic, a) && this.pb(!0);
					return !0
			}
			pb(a)
			{
					return Fa(this,
					"x") ? this.cb(a) : this.$a(a)
			}
			$a(a)
			{
					if (Fa(this, "x"))
							return this;
					let b;
					null != (null == (b = this.ea) ? void 0 : Ab(b, a)) || D(Nb(this, a), "x", "xx").ba(1).ia(this, a);
					return this
			}
			cb(a)
			{
					if (!Fa(this, "xx"))
							return this;
					if (this.ea)
							return Bb(this.ea, a), this;
					try {
							C(Qb(this, a), "x", "xx")
					} catch (b) {
							return this
					}
					return this.ia(this, a)
			}
			ia(a, b)
			{
					Hb(this.Na, a, b);
					return this
			}
			fa(a, b=!1)
			{
					let c;
					null != (null == (c = this.ea) ? void 0 : c.fa(a, b)) || this.$a(b);
					return this
			}
			ha()
			{
					let a;
					return this.ea ? [this.id, this.ea.ha()] : null != (a = this.id) ? a : this.Sc
			}
	}
	function Ob(a, b=!0) {
			let c;
			null == (c = a.Xa) || c.ba(b)
	}
	class Pb extends w {
			constructor(a)
			{
					super("x-ti");
					this.aa(z(new w("x-tl"), (this.Oc = a).label));
					let b;
					this.aa(this.Xa = null == (b = a.ea) ? void 0 : b.Xa)
			}
			Qa()
			{
					this.Oc.cb(!0);
					return !0
			}
	}
	;
	class Rb extends w {
			constructor(a="err")
			{
					super("X-FN");
					B(this, a).aa(this.eb = (new w).Text("-"));
					this.re = !1
			}
			ab(a)
			{
					z(this.eb, a);
					return this
			}
			Qa()
			{
					this.re && I(this);
					return !0
			}
	}
	function Sb(a, b, c=!1) {
			a.da.aa(b, c);
			return a
	}
	function Tb(a, b, c, d) {
			if (b) {
					let e;
					null != (e = d) ? a = e : (d = (new Rb(c)).Ba(0), a = a.da, a = d = H(d, y(a), !1, a));
					a.ab(b).Ba(1)
			} else
					d && d.Ba(0);
			return d
	}
	function Ub(a, b=!0) {
			a.nc = b;
			return a
	}
	class Vb extends w {
			nb(a)
			{
					this.$c = a;
					return this
			}
			$c() {}
			constructor(a="X-FIELD")
			{
					super(a);
					this.qc = 0;
					this.Gd = 9E9;
					this.nc = this.Jc = !1;
					super.aa([this.za = new w("X-FH"), this.va = (new w("X-FB")).aa(this.da = new w("X-FM"))])
			}
			lb(a)
			{
					this.za.aa(a, !1);
					return this
			}
			Body(a, b=!1)
			{
					this.va.aa(a, b);
					return this
			}
			mb(a="")
			{
					return this.ca(this.name = a)
			}
			Tb(a)
			{
					let b;
					I(H((null != (b = this.ic) ? b : this.ic = new w("X-FL")).Text(this.label = null != a ? a : ""), this.za), null === a);
					return B(this.ma(null != a ? a : ""), "vert", !1)
			}
			Sa(a=1, b=9E9)
			{
					this.Gd = b;
					-1 ===
					a && J(D(this, "optional").za, () => !!this.qa(this.disabled));
					return B(this, "req", this.qc = Number(a))
			}
			Gb()
			{
					try {
							return this.$b(this.ha()).Error(null), !0
					} catch (a) {
							a && this.Error(a)
					}
					return !1
			}
			$b(a)
			{
					if (this.qc && (void 0 === a || 0 === a.length))
							throw "این مقدار الزامی است.";
					return this
			}
			Error(a=null, b=!0, c=!1)
			{
					this.rd = Tb(B(this, "invalid", !(!b || !a)), a, "err", this.rd);
					if (a && c) {
							let d;
							null != (d = this.rd) && D(Ea(C(d.eb, "a-flash")), "a-flash")
					}
					return this
			}
			ab(a, b="grn")
			{
					this.jc = Tb(this, a, b, this.jc);
					return this
			}
			ba(a=1, b=!a)
			{
					return Ub(super.ba(a),
					b)
			}
			qa(a=1, b=!a)
			{
					return Ub(super.qa(a), b).Error(null)
			}
			Ba(a=1, b=null, c=!a)
			{
					return Ub(super.Ba(a, b), c)
			}
			ia(a, b=!1)
			{
					b || (this.initial = a);
					let c,
							d;
					null == (c = this.tf) || c.ba(void 0 !== a && null !== a && (null != (d = a.length) ? d : 1));
					this.$c(this.value = a, b, this);
					return B(this, "changed", this.Jc = b && !Object.Ga(this.initial, a))
			}
			fa(a, b=!1)
			{
					return this.Error().ia(a, b)
			}
			ha()
			{
					return this.value
			}
	}
	;
	function Wb(a, b) {
			a.Jb = x(Sb(a, b, !1).da.e.children);
			return a
	}
	class Xb extends Vb {
			constructor(a)
			{
					super(a);
					this.Jb = new za;
					this.Jc = !0;
					D(this, "fields")
			}
			la(a)
			{
					this.Jb.la(a)
			}
			Gb()
			{
					return !Ua(this.Jb, a => !(a.nc || a.Gb()))
			}
			fa(a)
			{
					this.initial = a;
					this.Jb.la(b => b.fa(a && (b.name ? a[b.name] : b instanceof Xb ? a : void 0)));
					return this.Error(null)
			}
			ha(a=!1)
			{
					let b,
							c;
					return this.Jb.Yc((d, e) => e.nc || !a && !e.Jc || void 0 === (b = e.ha(a)) || (c = b instanceof Object && !(b instanceof Array)) && !Object.Qd(b) ? d : Object.$(d, e.name ? {
							[e.name]: b
					} : c ? b : {}), Object.$({}, this.json))
			}
	}
	;
	function Yb(a, b) {
			a.kd = b;
			return a
	}
	async function Zb() {}
	function $b(a) {
			a.redirect = null;
			return a
	}
	function ac(a, b) {
			a.Rc.Text(b || "").ba(!!b);
			return a
	}
	function bc(a) {
			a.Me.Text("").ba(!1);
			return a
	}
	class cc extends Xb {
			constructor()
			{
					super("form");
					this.redirect = -1;
					this.fetch = new gb;
					var a = D(this, "form");
					a = A(a, "action", a.url = "#");
					F(a.fd("POST"), "submit", this.Yb.bind(this, !1), {
							passive: !1,
							capture: !1
					});
					this.va.aa((new w("x-fa")).aa([this.Me = J((new U.uc).Text("انصراف"), this.Pa.bind(this)), this.Rc = (new U.uc).qb("submit").Text("تایید")]))
			}
			async kd()
			{
					return !1
			}
			fd(a)
			{
					this.method = a;
					return this
			}
			rb(a)
			{
					this.Rc.qa(!(this.af = a));
					return this
			}
			async Pa()
			{
					await Zb() || await bb(Q, -1);
					return this
			}
			async Yb(a=!1, b=null)
			{
					null ==
					b || O(b);
					return this.af ? this : a || this.Gb() ? (await this.Error(null).rb(!0).Zb(this.ha())).rb(!1) : this.Error("مقادیر را بررسی نمایید.", !0, !0)
			}
			async Zb(a)
			{
					try {
							this.Ia(await this.kd(a) || await db(await fb(this.fetch, this.url, {
									method: this.method,
									body: a
							})))
					} catch (b) {
							this.Error(b)
					}
					return this
			}
			Ia()
			{
					bb(Q, this.redirect);
					return this
			}
			qa(a=1)
			{
					this.Rc.qa(a);
					return this
			}
	}
	;
	class dc extends w {
			constructor()
			{
					super("X-BOX");
					this.aa((new w("X-IN")).aa([this.za = new w("X-HEAD"), this.va = new w("X-BODY")])).ba(!1);
					this.Hb = this.Hb.bind(this);
					this.ac = this.ac.bind(this);
					this.se = void 0
			}
			Qb() {}
			lb(a)
			{
					this.za.aa(a, !0);
					return this
			}
			Body(a, b=!0)
			{
					this.va.aa(a, b);
					return this
			}
			Ra(a)
			{
					if (!this.hidden)
							return this;
					const b = Ga(a),
							c = Ga(a, !0);
					var d;
					var e = ((null == (d = y(a, !0)) ? void 0 : Ha(d, !0)) || 0) - (a.e.offsetLeft + Ha(a));
					a = window.innerHeight;
					Ea(this.ba());
					d = Ia(this.za);
					const h = Math.min(Ia(E(this.va, L,
					null), !0), a - d - 30, 500);
					E(this.va, L, h);
					return K(K(E(E(this, "top", Math.min(b + a - d - c - h - 15, b - 30)), "right", e), "click", this.Hb, {
							passive: !1
					}), "mousedown", this.ac)
			}
			xa()
			{
					return this.Hb.event ? G(G(this, this.Hb), this.ac).ba(0).Qb() : this
			}
			ac(a)
			{
					this.Cd = v(a.target)
			}
			Hb(a)
			{
					let b;
					!this.Cd || La(this.va, this.Cd) || null != (b = this.se) && La(b, v(a.target)) || (O(M(a)), this.xa())
			}
			Qa()
			{
					return !0
			}
	}
	;
	var ec;
	(function(a) {
			class b extends Vb {
					constructor()
					{
							super();
							this.signal = !0;
							D(this, "select").Ub((new Ib).nb(this.pb.bind(this)))
					}
					Ub(g)
					{
							(this.ea = g) && Sb(this, g);
							return this
					}
					Sa(g=0, l=9E9)
					{
							let t;
							null == (t = this.ea) || B(t.Sa(g, l), 1 === l ? "highlight" : "checklist");
							B(B(this, "single", 1 === l), "multi", 1 < l);
							return super.Sa(g, l)
					}
					pb(g, l=!1)
					{
							g.oc && this.qc && this.Error();
							l && this.signal && this.ia(this.ha(), !0)
					}
					jd(g)
					{
							this.signal = g;
							return this
					}
					Eb(g)
					{
							let l;
							null == (l = this.ea) || l.Eb(g);
							return this
					}
					fa(g=this.default, l=!1)
					{
							if (null === g)
									return this;
							let t;
							null == (t = this.ea) || t.fa("string" == typeof g ? g.split(",") : g, l);
							return super.fa(this.vb = this.ha(), l)
					}
					ha()
					{
							return this.ea ? this.ea.ha() : this.value
					}
					hb(g)
					{
							let l;
							return null == (l = this.ea) ? void 0 : l.wa.hb(g)
					}
					la(g)
					{
							let l;
							null == (l = this.ea) || l.wa.la(g)
					}
			}
			a.pf = b;
			class c extends b {
					constructor()
					{
							super();
							var g = Sb(D(this, "popup"), this.Xa = this.ea.Xa, !0),
									l = g.Body,
									t = new dc;
							t.Qb = this.Qb.bind(this);
							l.call(g, this.ec = t).ge(this.ea).Db("انتخاب کنید")
					}
					ge(g)
					{
							this.ec.Body(g);
							return this
					}
					ma(g)
					{
							this.ec.lb(g);
							return super.ma(g)
					}
					Db(g)
					{
							let l;
							null == (l = this.Xa) || A(l, "data-holder", g);
							return this.ma(g)
					}
					Qa()
					{
							return !!this.Ra()
					}
					Ra(g=!0)
					{
							if (!g)
									return this;
							this.ec.Ra(this.da);
							return this.jd(!1)
					}
					async xa(g=200)
					{
							g && await Function.Wb(g);
							this.ec.xa();
							return this
					}
					Qb()
					{
							this.jd(!0).Gb();
							Object.Ga(this.vb, this.value = this.ha()) || this.ia(this.vb = this.value, !0);
							return this
					}
					pb(g, l=!1)
					{
							g.oc && 1 === this.Gd && this.xa();
							super.pb(g, l)
					}
			}
			a.nf = c;
			class d extends b {
					constructor()
					{
							super();
							D(this, "radio").Sa(0)
					}
					Sa(g=0)
					{
							super.Sa(g, 1);
							let l;
							null == (l = this.ea) || B(l, "checklist");
							return this
					}
			}
			a.he = d;
			class e extends b {
					constructor()
					{
							super();
							D(this, "check");
							let g;
							null == (g = this.ea) || g.qb(Jb)
					}
					$b(g)
					{
							if (this.qc && !g)
									throw "این مقدار الزامی است.";
							return this
					}
					fa(g=this.default || 0, l=!1)
					{
							return super.fa(Array.Pd().reduce((t, N) => g >> N & 1 ? t.ob(N) : t, []), l)
					}
					ha()
					{
							let g;
							return (null == (g = super.ha()) ? void 0 : g.reduce((l, t) => l | 1 << t, 0)) || 0
					}
			}
			a.ff = e;
			class h extends e {
					ha()
					{
							return super.ha() || null
					}
			}
			a.gf = h;
			class k extends Xb {
					constructor()
					{
							super();
							D(C(this, "fields"), "selects")
					}
			}
			a.qf = k
	})(ec || (ec = {}));
	function fc(a, b) {
			a.Fa = b.id;
			const c = (a.Ea = b).data,
					d = c.exam,
					e = d.mark,
					h = d.time,
					k = d.wait;
			a.da.ja().aa([(new w("x-head")).aa([(new w("h2")).Text(b.data.name), (new w).ca("info").aa([a.Be = (new w).ca("pass").Text("گذرانده شده").ba(b.Aa), (new w).ca("preq").Text("پیش نیاز مطالب بعدی").ba(d.preq), (new w).ca("mark").Text("حداقل درصد صحیح: " + e + "%"), (new w).ca("time").Text("زمان آزمون: " + h + " دقیقه"), (new w).ca("wait").Text("شرکت مجدد: ~".$(1440 < k ? "~ روز".$((k / 1440).toFixed(2)) : 60 < k ? "~ ساعت".$((k / 60).toFixed(2)) :
			"~ دقیقه".$(k)))])]), a.sb = Wb(Yb(bc($b((new cc).ba(0))), a.Yb.bind(a)), c.items.map(g => (new ec.he).mb(g._id).Tb(g.desc).ma(null).lb(g.img && (new P.Ac).Fb("/img/" + g.img)).Eb(oa(g.opts.zb((l, t) => (new Mb).ca(t).Tb(l)))))), a.jc = (new w).ca("exam-res").ba(0), a.Lb = J(B((new U.uc).ca("start"), "green"), a.Xb.bind(a))]);
			a.Dd = d.online;
			a.mark = Math.ceil((a.count = c.items.length) * (e / 100));
			a.wait = 6E4 * k + (a.time = 6E4 * h);
			a.vb = Number(jb(a.Fa)) || 0;
			a.ua().ba(!0)
	}
	class gc extends w {
			constructor(a)
			{
					super();
					this.ca("exam").ba(!1).aa([this.Mb = (new w).ca("time").ba(0), this.da = (new w).ca("exam-in")]);
					this.pd = a;
					this.ya = this.ya.bind(this);
					this.ua = this.ua.bind(this)
			}
			ba(a=!0)
			{
					a || this.ua.Pa();
					return super.ba(a)
			}
			ua()
			{
					const a = this.wait - (Date.now() - this.vb),
							b = this.Aa = this.Ea.Aa || 0 > a;
					this.Lb.qa(b).Text("شروع آزمون" + (b ? "" : " پس از " + (new Date(a)).$(({Oe: c, h: d, m: e, s: h}) => `${1 < c ? c - 1 + "d/" : ""}${r(d)}:${r(e)}:${r(h)}`)));
					b ? this.ua.Pa() : this.ua.interval || ma(this.ua, 1E3);
					return this
			}
			async Xb()
			{
					try {
							this.jc.ja();
							if (!this.Ea.Aa) {
									if (!this.Aa || this.Dd && !await this.pd.ib(this.Fa))
											return this.ab("زمان انتظار برای شرکت مجدد در این آزمون پایان نیافته است.", "r");
									ib(this.Fa, this.vb = Date.now())
							}
							this.start = Date.now();
							this.Lb.ba(0);
							C(ac(this.sb.fa(), "تایید"), "pass").ba(1);
							this.Mb.ba(1);
							ma(this.ya, 1E3)
					} catch (a) {
							this.ab("ارتباط با سرور برقرار نشد.", "r")
					}
			}
			ya()
			{
					const a = this.time - (Date.now() - this.start);
					this.Mb.Text((new Date(a)).$(({h: b, m: c, s: d}) => `${r(b)}:${r(c)}:${r(d)}`));
					0 > a && this.ab("زمان آزمون پایان یافت.", "r").sb.Yb();
					return this
			}
			Yb(a)
			{
					this.ya.Pa();
					this.Mb.ba(0);
					const b = Object.entries(a),
							c = b.reduce((d, [, e]) => d + !e, 0);
					a = c >= this.mark;
					this.Ea.Aa || !a && !this.Dd || this.pd.Zb(111, 1 + 13 * b.length, d => (va(d, c), b.la(([e, h]) => va(xa(d, Uint8Array.pa(e)), h)), d));
					a && hc(this.Ea);
					this.ua().ab("پاسخ صحیح به ~ از ~ سوال، حداقل نمره کسب ~.".$(c, this.count, a ? "شد" : "نشد"), a ? "g" : "r");
					B(ac(this.sb, null), "pass", this.Ea.Aa).ba(this.Ea.Aa);
					this.Be.ba(this.Ea.Aa);
					this.Lb.ba(1);
					return this
			}
			ab(a, b="")
			{
					this.jc.aa(B(new w, b).Text(a)).ba(1);
					return this
			}
	}
	;
	class ic {
			constructor(a, b, c, d)
			{
					const e = (this.Ya = a).createTexture();
					if (!e)
							throw "خطایی در پخش ویدیو روی داد.";
					a.activeTexture([a.TEXTURE0, a.TEXTURE1, a.TEXTURE2][b]);
					a.bindTexture(a.TEXTURE_2D, this.$e = e);
					a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MAG_FILTER, a.LINEAR);
					a.texParameteri(a.TEXTURE_2D, a.TEXTURE_MIN_FILTER, a.LINEAR);
					a.texParameteri(a.TEXTURE_2D, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE);
					a.texParameteri(a.TEXTURE_2D, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE);
					a.uniform1i(a.getUniformLocation(c, d), b)
			}
			kb(a, b, c)
			{
					const d =
					this.Ya;
					d.bindTexture(d.TEXTURE_2D, this.$e);
					d.texImage2D(d.TEXTURE_2D, 0, d.LUMINANCE, a, b, 0, d.LUMINANCE, d.UNSIGNED_BYTE, c)
			}
	}
	class jc extends w {
			constructor()
			{
					super("canvas");
					this.ba(!1)
			}
			Sb()
			{
					const a = this.e.getContext("webgl2", {
							alpha: !1,
							antialias: !1,
							desynchronized: !0,
							preserveDrawingBuffer: !0,
							powerPreference: "high-performance"
					}) || this.e.getContext("webgl", {
							alpha: !1
					});
					if (!a)
							throw "خطایی در ایجاد canvas پخش ویدیو روی داد.";
					this.Ya = a;
					a.pixelStorei(a.UNPACK_ALIGNMENT, 1);
					const b = a.createProgram();
					if (!b)
							throw "خطایی در ایجاد برنامه OpenGL پخش ویدیو روی داد.";
					var c = a.createShader(a.VERTEX_SHADER);
					if (!c)
							throw "خطایی در ایجاد Vertex Shader روی داد.";
					a.shaderSource(c, "attribute vec4 aVertexPosition;\nattribute vec2 aTextureCoord;\nvarying vec2 vTextureCoord;\nvoid main(void) {\n gl_Position = aVertexPosition;\n vTextureCoord = aTextureCoord;\n}");
					a.compileShader(c);
					const d = a.createShader(a.FRAGMENT_SHADER);
					if (!d)
							throw "خطایی در ایجاد Fragment Shader روی داد.";
					a.shaderSource(d, "precision lowp float;\nvarying vec2 vTextureCoord;\nuniform sampler2D YTexture;\nuniform sampler2D UTexture;\nuniform sampler2D VTexture;\nconst mat4 YUV2RGB = mat4(\n 1.1643828125, 0, 1.59602734375, -.87078515625,\n 1.1643828125, -.39176171875, -.81296875, .52959375,\n 1.1643828125, 2.017234375, 0, -1.081390625,\n 0, 0, 0, 1);\nvoid main(void) {\n gl_FragColor = vec4(texture2D(YTexture, vTextureCoord).x, texture2D(UTexture, vTextureCoord).x, texture2D(VTexture, vTextureCoord).x, 1) * YUV2RGB;\n}");
					a.compileShader(d);
					a.attachShader(b, c);
					a.attachShader(b, d);
					a.linkProgram(b);
					a.useProgram(b);
					a.getProgramParameter(b, a.LINK_STATUS) || console.log("[ER] Shader link failed.");
					c = a.getAttribLocation(b, "aVertexPosition");
					a.enableVertexAttribArray(c);
					a.bindBuffer(a.ARRAY_BUFFER, a.createBuffer());
					a.bufferData(a.ARRAY_BUFFER, new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0]), a.STATIC_DRAW);
					a.vertexAttribPointer(c, 3, a.FLOAT, !1, 0, 0);
					c = a.getAttribLocation(b, "aTextureCoord");
					a.enableVertexAttribArray(c);
					a.bindBuffer(a.ARRAY_BUFFER,
					a.createBuffer());
					a.bufferData(a.ARRAY_BUFFER, new Float32Array([1, 0, 0, 0, 1, 1, 0, 1]), a.STATIC_DRAW);
					a.vertexAttribPointer(c, 2, a.FLOAT, !1, 0, 0);
					this.y = new ic(a, 0, b, "YTexture");
					this.u = new ic(a, 1, b, "UTexture");
					this.v = new ic(a, 2, b, "VTexture");
					return this.jb(1280, 720)
			}
			jb(a, b)
			{
					this.w = (this.W = this.e.width = a) >> 1;
					this.h = (this.H = this.e.height = b) >> 1;
					this.Ya.viewport(0, 0, a, b);
					return this.ka().ba(!!a)
			}
			ka(a=0)
			{
					this.Ya.clearColor(a, 0, 0, 0);
					this.Ya.clear(this.Ya.COLOR_BUFFER_BIT);
					return this
			}
			kb({y: a, u: b, v: c})
			{
					this.y.kb(this.W,
					this.H, a);
					this.u.kb(this.w, this.h, b);
					this.v.kb(this.w, this.h, c);
					this.Ya.drawArrays(this.Ya.TRIANGLE_STRIP, 0, 4)
			}
	}
	;
	class kc extends w {
			constructor()
			{
					super("x-message");
					this.aa((new w).aa([(new R(128, 128)).aa([(new qb).ka("#FFF"), (new T("M126.8,113.5L72,5.1c-0.8-1.6-1.9-2.9-3.3-3.8S65.6,0,64,0s-3.2,0.5-4.6,1.4S56.8,3.6,56,5.1L1.2,113.5\nc-1.7,3.2-1.6,6.5,0.1,9.7c0.8,1.5,1.9,2.7,3.3,3.5c1.4,0.9,2.9,1.3,4.5,1.3h109.6c1.6,0,3.1-0.4,4.5-1.3c1.4-0.9,2.5-2,3.3-3.5\nC128.4,119.9,128.5,116.7,126.8,113.5z M73.1,105.7c0,0.7-0.2,1.3-0.7,1.8c-0.4,0.5-1,0.7-1.6,0.7H57.2c-0.6,0-1.1-0.2-1.6-0.7\nc-0.4-0.5-0.7-1.1-0.7-1.8V91.1c0-0.7,0.2-1.3,0.7-1.8c0.4-0.5,1-0.7,1.6-0.7h13.7c0.6,0,1.1,0.2,1.6,0.7c0.4,0.5,0.7,1.1,0.7,1.8\nV105.7L73.1,105.7L73.1,105.7z M73,77c0,0.5-0.3,0.9-0.7,1.3c-0.4,0.3-1,0.5-1.7,0.5H57.4c-0.7,0-1.2-0.2-1.7-0.5\nC55.2,77.9,55,77.5,55,77l-1.2-35.2c0-0.7,0.2-1.3,0.7-1.6c0.6-0.6,1.2-0.8,1.7-0.8h15.7c0.5,0,1.1,0.3,1.7,0.8\nc0.5,0.4,0.7,0.8,0.7,1.5L73,77z")).ka("#F27")]),
					this.eb = new w("p"), this.ue = new w])).ba(!1)
			}
			sa(a, b)
			{
					z(this.eb, a || "");
					this.ue.aa(b, !0);
					return this.ba(!!a)
			}
	}
	function lc(a, b) {
			a.zd.ba(a.Ye = b);
			return a
	}
	function mc(a, b, c=a.xb) {
			B(a.zd.ba(c && a.Ye), "x", b);
			return Fa(B(a.Ie.ba(a.xb = c), "x", b), "x") && a.xb
	}
	function W(a) {
			a.vd.ba(!1);
			a.eb.ba(!1);
			a.Ea.ba(!1);
			a.fc.ba(!1);
			a.Ad.ba(!1);
			a.Pc.ba(!1);
			return lc(a, !1)
	}
	function nc(a, b=!0) {
			W(a);
			a.Pc.ba(b);
			return a
	}
	function X(a, b=!0) {
			a.Pc.ba(0);
			a.Ad.ba(b)
	}
	function oc(a, b, c, d) {
			return new Promise(e => a.sa(b, [J(B(new P.A, "btn green").Text(c), () => (a.sa(null), e(1))), ...(d ? [J(B(new P.A, "btn red").Text(d), () => (a.sa(null), e(0)))] : [])]))
	}
	function pc(a, {name: b, time: c, img: d, items: e=[]}, h, k) {
			a.Za = e;
			X(W(a), !0);
			a.fc.Bb(h ? "" : d);
			a.ub.jb(h, k);
			a.za.ba(1);
			a.sd.ba(1);
			a.Ae.Text(b);
			wb(a.yd, c / 1E3);
			a.ya(0).zc()
	}
	class qc extends w {
			constructor(a)
			{
					super("x-main");
					F(F(F(lc(this.aa([this.vd = new kc, this.eb = (new w).ca("text").ba(0), this.Ea = new gc(a), this.Pc = (new w("x-logo")).aa((new w).aa([(new w).ca("logo"), new w("h1"), (new w("h2")).Text("Version 5.0.3.24")])), this.fc = new yb, this.ub = new jc, this.Ad = (new w("x-load")).ba(0).aa((new R(40, 40, 20, 20)).ca("svg").aa((new pb(40, 40, 17)).ca("circle"))), this.za = (new w("x-head")).aa([(new w("x-icon")).aa([(new w).ca("icon"), B(new w, "name")]), new w("x-grow"), (new w("x-full")).ca("full").aa([this.td =
					(new R(128, 128)).Rect(22, 22).ka("#FFF").aa([new S("18.3,78 0,78 0,128 50,128 50,109.7 18.3,109.7"), new S("0,50 18.3,50 18.3,18.3 50,18.3 50,0 0,0"), new S("78,0 78,18.3 109.7,18.3 109.7,50 128,50 128,0"), new S("109.7,109.7 78,109.7 78,128 128,128 128,78 109.7,78")]), this.wd = (new R(128, 128)).Rect(22, 22).ka("#FFF").aa([new S("31.7,128 50,128 50,78 0,78 0,96.3 31.7,96.3"), new S("50,0 31.7,0 31.7,31.7 0,31.7 0,50 50,50"), new S("128,50 128,31.7 96.3,31.7 96.3,0 78,0 78,50"), new S("96.3,96.3 128,96.3 128,78 78,78 78,128 96.3,128")]).ba(0)]).ba(!p ||
					q)]).ba(0), this.sd = (new w("x-foot")).aa([(new w("x-info")).aa([(new w("x-ttl")).aa([this.Ae = new w("x-name"), this.Ge = new w("x-sect")]), this.Mb = new w("x-time")]), this.yd = (new xb).ca("seek").nb(b => Y(a, b)), (new w("x-ctrls")).aa([(new R(512, 512)).ca("rewind").ka("#FFF").aa([new T("M256.1,512.3c-2.3,0-4.6,0-6.9-0.1c-60.2-1.8-116.5-26.6-158.5-69.8S25.7,342.3,25.7,282c-0.2-51.6,17.4-102.3,49.5-142.7c4.1-5.4,10.7-8.6,17.6-8.6c1,0,2.1,0.1,3.1,0.2c7.9,1.1,14.7,6.4,17.6,13.9c2.9,7.4,1.6,15.9-3.4,22.1C84.2,199.5,70.1,240.4,70.2,282c0,100.2,78.4,181.8,178.5,185.7c2.5,0.1,5,0.1,7.5,0.1c96.2,0,177.5-75.2,185.1-171.2c7.4-94-55.8-177.1-146.2-196.3l10.1,8.7c6.2,5.1,9.2,13.2,7.8,21.1c-1.4,8-7,14.5-14.7,17.2c-2.3,0.8-4.8,1.2-7.2,1.2c-5.5,0-10.8-2-14.8-5.7l-60.6-52c-4.9-4.2-7.8-10.4-7.8-16.9c0-6.5,2.8-12.7,7.8-16.9L276.3,5c4-3.2,8.9-5,14-5c6.5,0,12.7,2.8,16.9,7.8c7.9,9.2,7,22.8-2,31l-17.7,15.2c55.5,7.6,105.9,34.9,142.8,77.6c39.4,45.6,59.1,103.8,55.6,164C478.7,417.1,377.8,512.3,256.1,512.3C256.1,512.3,256.1,512.3,256.1,512.3z"),
					new T("M178.3,148.5c-5.5,0-10.8-2-14.8-5.7l-60.6-52c-4.9-4.2-7.8-10.4-7.8-16.9c0-6.5,2.8-12.7,7.8-16.9L163.6,5c4-3.2,8.9-5,14-5c6.5,0,12.7,2.8,16.9,7.8c7.9,9.2,7,22.8-2,31L151.5,74l40.9,35.1c6.2,5.1,9.2,13.2,7.8,21.1c-1.4,8-7,14.5-14.7,17.2C183.2,148.1,180.8,148.5,178.3,148.5L178.3,148.5z"), new T("M175.6,188.3L149.1,206c-7.9,5.3-10.2,15.9-5.2,24s15.5,10.7,23.8,6v117.1h-8.8c-9.8,0-17.7,7.9-17.7,17.7c0,9.8,7.9,17.7,17.7,17.7h53c9.8,0,17.7-7.9,17.7-17.7c0-9.8-7.9-17.7-17.7-17.7H203V203c0-6.5-3.6-12.5-9.3-15.6S181,184.7,175.6,188.3z"),
					new T("M326.6,388.4c24.4,0,44.1-19.8,44.1-44.1V229.5c0-24.4-19.8-44.1-44.1-44.1h-26.5c-24.4,0-44.1,19.8-44.1,44.1v114.8c0,24.4,19.8,44.1,44.1,44.1H326.6z M291.3,344.3V229.5c0-4.9,4-8.8,8.8-8.8h26.5c4.9,0,8.8,4,8.8,8.8v114.8c0,4.9-4,8.8-8.8,8.8h-26.5C295.3,353.1,291.3,349.2,291.3,344.3z")]), this.Ce = (new w("x-play")).ca("play").aa(new w), (new R(512, 512)).ca("forward").ka("#FFF").aa([new T("M255.9,512.3c2.3,0,4.6,0,6.9-0.1c60.2-1.8,116.5-26.6,158.5-69.8s65.1-100.2,65.1-160.5c0.2-51.6-17.4-102.3-49.5-142.7c-4.1-5.4-10.7-8.6-17.6-8.6c-1,0-2.1,0.1-3.1,0.2c-7.9,1.1-14.7,6.4-17.6,13.9c-2.9,7.4-1.6,15.9,3.4,22.1c25.9,32.5,40.1,73.4,39.9,115.1c0,100.2-78.4,181.8-178.5,185.7c-2.5,0.1-5,0.1-7.5,0.1c-96.2,0-177.5-75.2-185.1-171.2c-7.4-94,55.8-177.1,146.2-196.3l-10.1,8.7c-6.2,5.1-9.2,13.2-7.8,21.1c1.4,8,7,14.5,14.7,17.2c2.3,0.8,4.8,1.2,7.2,1.2c5.5,0,10.8-2,14.8-5.7l60.6-52c4.9-4.2,7.8-10.4,7.8-16.9c0-6.5-2.8-12.7-7.8-16.9L235.7,5c-4-3.2-8.9-5-14-5c-6.5,0-12.7,2.8-16.9,7.8c-7.9,9.2-7,22.8,2,31l17.7,15.2c-55.5,7.6-105.9,34.9-142.8,77.6c-39.4,45.6-59.1,103.8-55.6,164C33.3,417.1,134.2,512.3,255.9,512.3C255.9,512.3,255.9,512.3,255.9,512.3z"),
					new T("M333.7,148.5c5.5,0,10.8-2,14.8-5.7l60.6-52c4.9-4.2,7.8-10.4,7.8-16.9c0-6.5-2.8-12.7-7.8-16.9L348.4,5c-4-3.2-8.9-5-14-5c-6.5,0-12.7,2.8-16.9,7.8c-7.9,9.2-7,22.8,2,31L360.5,74L319.6,109c-6.2,5.1-9.2,13.2-7.8,21.1c1.4,8,7,14.5,14.7,17.2C328.8,148.1,331.2,148.5,333.7,148.5L333.7,148.5z"), new T("M175.6,188.3L149.1,206c-7.9,5.3-10.2,15.9-5.2,24s15.5,10.7,23.8,6v117.1h-8.8c-9.8,0-17.7,7.9-17.7,17.7c0,9.8,7.9,17.7,17.7,17.7h53c9.8,0,17.7-7.9,17.7-17.7c0-9.8-7.9-17.7-17.7-17.7H203V203c0-6.5-3.6-12.5-9.3-15.6S181,184.7,175.6,188.3z"),
					new T("M326.6,388.4c24.4,0,44.1-19.8,44.1-44.1V229.5c0-24.4-19.8-44.1-44.1-44.1h-26.5c-24.4,0-44.1,19.8-44.1,44.1v114.8c0,24.4,19.8,44.1,44.1,44.1H326.6z M291.3,344.3V229.5c0-4.9,4-8.8,8.8-8.8h26.5c4.9,0,8.8,4,8.8,8.8v114.8c0,4.9-4,8.8-8.8,8.8h-26.5C295.3,353.1,291.3,349.2,291.3,344.3z")]), (new w("x-volume")).aa([(new w).ca("volume").aa((new R(459, 459)).ka("#FFF").aa(this.ud = [new S("0,150 0,306 101,306 231,458.9 231,0.2 101,150"), E(new T("M353.4,228.4c0-53.5-29.7-98-74.4-118.9v237.8C323.6,326.5,353.4,281.9,353.4,228.4z"),
					"transition", "500ms opacity"), E(new T("M277,0v54.7c75.3,23.4,129.8,91.2,129.8,174.7S352.3,380.6,277,404.1v54.7c103.8-23.5,181.7-117.4,181.7-229.4S380.8,23.4,277,0z"), "transition", "500ms opacity").Opacity(0)])), this.xe = wb(new xb, 1).fa(1).nb(a.Ca.bind(a))]).ba(!p), new w("x-grow"), (new w("x-rate")).aa((new w).aa([this.Ee = (new w("span")).Text("1.00x"), J((new w("ul")).aa(this.Fe = [this.xd = D((new w("li")).ca(1).Text("1.00x"), "x"), (new w("li")).ca(1.25).Text("1.25x"), (new w("li")).ca(1.5).Text("1.50x"), (new w("li")).ca(1.75).Text("1.75x"),
					(new w("li")).ca(2).Text("2.00x")]), b => a.Vb(b.id))])), this.Ie = D((new w).ca("side"), "x").aa(new w)])]).ba(0), this.zd = D((new w).ca("side"), "x").aa(new w)]), !1), "mousemove", this.zc.bind(this)), "dblclick", this.Yd.bind(this)), "auxclick", this.Td.bind(this));
					ma(this.Cc.bind(this), 1E3);
					this.od = a;
					this.Za = []
			}
			zc()
			{
					this.mc || D(this, "hover");
					this.mc = Date.now();
					return this
			}
			Cc()
			{
					this.mc && this.fb && 5E3 < Date.now() - this.mc && B(this, "hover", this.mc = 0)
			}
			Yd()
			{
					this.od.Play(-1)
			}
			Td(a)
			{
					1 === a.button && this.od.Cb()
			}
			Play(a)
			{
					B(this.Ce,
					"play", this.fb = a);
					return this.zc()
			}
			ya(a)
			{
					this.Ge.Text(this.Za.reduce((b, c) => a < c.time ? b : c.name, ""));
					this.yd.fa(a);
					this.Mb.Text(ub(1E3 * a));
					return this
			}
			Vb(a)
			{
					C(this.xd, "x");
					this.xd = D(this.Fe[qa(a, 1, 2) / .25 - 4], "x");
					this.Ee.Text(a.toFixed(2) + "x");
					return this
			}
			Ca(a)
			{
					this.xe.fa(a);
					this.ud[1].Opacity(2 * a);
					this.ud[2].Opacity(2 * a - 1);
					return this
			}
			Bb(a, b=!1)
			{
					W(this);
					this.fc.Bb(a, b)
			}
			sa(a, b)
			{
					W(this);
					this.vd.sa(a, b);
					return this
			}
			ta(a)
			{
					W(this);
					this.fc.Bb(a);
					this.ub.ba(!1);
					this.za.ba(!1);
					this.sd.ba(!1);
					return this
			}
	}
	;
	class rc extends w {
			constructor(a)
			{
					super("x-pane");
					this.aa([this.za = (new w("x-head")).aa([this.ve = J(B(new P.A, "i-cross"), () => !!a.Ha()), this.Je = new w("x-title")]), this.va = new w("x-body")])
			}
			xa(a, b=this.close)
			{
					this.ve.qa(a).ba(this.close = b);
					return this
			}
			ma(a)
			{
					this.Je.Text(a);
					return this
			}
			ba(a=!0)
			{
					return E(this, "right", a ? 0 : null)
			}
			lb(a)
			{
					this.za.aa(a);
					return this
			}
			Body(a, b=!1)
			{
					this.va.aa(a, b);
					return this
			}
			na(a)
			{
					this.va.na(a);
					return this.xa(!a).ba(!0)
			}
	}
	;
	class sc extends w {
			constructor(a)
			{
					super("x-segment");
					super.aa([J((new w("x-head")).aa([(new w("x-name")).Text(a.name).md(a.name), (new R(32, 32)).ca("expand").ka("#FFF").aa(new T("M16,25.2c-0.6,0-1.1-0.2-1.6-0.7L0.7,10.8c-0.9-0.9-0.9-2.3,0-3.2c0.9-0.9,2.3-0.9,3.2,0L16,19.9L28.1,7.7c0.9-0.9,2.3-0.9,3.2,0c0.9,0.9,0.9,2.3,0,3.2L17.6,24.6C17.1,25,16.6,25.2,16,25.2z"))]), this.Ba.bind(this, -1)), this.va = (new w("x-body")).aa([(this.hc = z(new w("x-desc"), a.desc)).ba(!!Ba(this.hc)), this.ea = new w("x-list")])]);
					this.Ba(0)
			}
			Ba(a=-1)
			{
					return B(this, "expanded", !this.va.Ba(a).collapsed)
			}
			aa(a)
			{
					this.ea.aa(a);
					return this
			}
	}
	function tc(a, b) {
			b && a.He.Ba(1);
			return B(a, "x", b)
	}
	class uc extends w {
			constructor(a, b, c, d)
			{
					super("x-content");
					B(this.ca((this.data = a)._id), this.type = a.type).aa([(new w("x-head")).aa([(new P.A).Text(a.name).ma(a.name), (new w("x-time")).Text(ub(a.time || 0).replace(/^00:/, ""))]), this.hc = z(new w("x-desc"), a.desc)]);
					this.hc.ba(!!Ba(this.hc));
					this.Qe = b;
					this.He = c;
					this.we = d
			}
			ib()
			{
					let a;
					return null == (a = this.we) ? void 0 : a.ib(!0)
			}
	}
	function hc(a) {
			a.Aa = !0;
			ib(a.id, 1)
	}
	class vc extends uc {
			constructor(a, b, c, d, e)
			{
					super(a, b, c, d);
					this.Te = a.exam.preq;
					this.Aa = e || 1 === Number(jb(this.id))
			}
			ib(a)
			{
					return super.ib() || a && this.Te && !this.Aa && this
			}
	}
	class wc extends rc {
			constructor(a)
			{
					super(a);
					J(this.ca("course").Body(this.ea = new w("x-list")), b => b instanceof uc && xc(a, b.id));
					this.wa = {}
			}
			Ia(a, b)
			{
					const c = b.confs & 1,
							d = b.limit[a.i._id];
					b = b.exams || [];
					let e = this.ea.ja(),
							h = 0,
							k = null;
					for (const g of a.d) {
							h += 1;
							if (!g.stat && !c || g.size && !g.size[0])
									continue;
							let l;
							const t = g.type,
									N = !(null == (l = d) ? 0 : l.some(([Hc, Ic]) => Hc <= h && h <= Ic));
							"seg" === t ? e = H(new sc(g), this.ea) : e.aa(this.wa[g._id] = "exm" === t ? k = new vc(g, N, e, k, b.includes(g._id)) : new uc(g, N, e, k))
					}
					return this.ma(a.i.name).na(!1)
			}
			yb(a)
			{
					return this.wa[a]
			}
	}
	;
	class yc extends w {
			constructor(a)
			{
					super("x-item");
					B(this.ca(this.c = a.c.pa()), "course").aa([(new w("x-head")).Text(a.i.name), (new w("x-body")).Text(a.i.desc), (new w("x-foot")).aa([(new w("x-publisher")).Text(a.i.publisher), (new w("x-size")).Text(a.z + " MB")])]);
					this.k = (this.l = a.l.pa()) + a.k.pa();
					this.c = a.c.pa()
			}
	}
	class zc extends rc {
			constructor(a)
			{
					super(a);
					J(this.ca("courses").ma("لیست دوره ها").Body(this.ea = new w("x-list")), b => (b instanceof yc && a.Ab(b.k, b.c), !0)).lb(J(B(new P.A, "i-plus"), () => (a.Wa.oa(), !0)))
			}
			Ia(a)
			{
					this.ea.ja();
					a instanceof Array && this.ea.aa(a.zb(b => new yc(b)));
					return this
			}
	}
	;
	function Ac() {
			var a = (new Bc).mb("key").Db("کلید لایسنس").Dc(!0).Sa(1);
			a.Fd = /^[\da-f]{152}$/;
			a.error = "لایسنس وارد شده صحیح نیست.";
			return a
	}
	class Bc extends Vb {
			constructor()
			{
					super("X-FIELD");
					Sb(D(this, "text"), this.tb = F(F(F(new U.be("textarea"), "input", this.de.bind(this)), "blur", this.Ud.bind(this)), "focus", this.$d.bind(this)))
			}
			de(a)
			{
					this.tb.fa(this.ra(this.tb.ha()));
					a && this.Error(null).ia(this.ha(), !0)
			}
			Ud()
			{
					this.Gb()
			}
			$d() {}
			mb(a)
			{
					this.tb.mb(a);
					return super.mb(a)
			}
			md(a)
			{
					A(this.da, "a-tip", a);
					return this
			}
			Db(a)
			{
					this.tb.Db(a);
					return this
			}
			dd(a)
			{
					this.ra = a;
					return this
			}
			ra(a)
			{
					return pa(a)
			}
			$b(a)
			{
					super.$b(a);
					if (a && this.Fd && !this.Fd.test(a))
							throw this.error;
					return this
			}
			fa(a=this.default, b=!1)
			{
					this.tb.fa(a && this.ra(a.toString()));
					return super.fa(this.ha(), b)
			}
			ha()
			{
					return this.tb.ha() || void 0
			}
	}
	;
	class Cc extends Vb {
			constructor()
			{
					super();
					Ub(Sb(D(this, "value"), this.Le = new w("X-FV")), !0);
					this.default = ""
			}
			fa(a=this.default)
			{
					this.Le.aa(this.ra(this.value = a), !0);
					return this
			}
			dd(a)
			{
					this.ra = a;
					return this
			}
			ra(a)
			{
					return a
			}
	}
	;
	class Dc extends rc {
			constructor(a)
			{
					super(a);
					this.ca("register").ma("ثبت دوره جدید").Body(this.sb = Yb(Wb(bc($b(new cc)), [(new Cc).fa("برای ثبت دوره جدید کلید لایسنس دریافت شده از ناشر را وارد نموده و فرم را تایید نمایید."), this.ye = Ac().dd(b => pa(b).replace(/[^\da-f]/g, "")), (new Cc).fa("توجه داشته باشید لایسنس شما در کش مرورگر ذخیره میشود و پاک کردن اطلاعات مرورگر، ریست دستگاه یا نصب سیستم عامل جدید باعث حذف لایسنس خواهد شد.")]), b => a.oa(b.key)))
			}
			Bc(a)
			{
					this.ye.fa(a);
					return this
			}
			rb(a)
			{
					this.sb.rb(a);
					return this.xa(!a)
			}
			Error(a)
			{
					this.sb.Error(a);
					return this.rb(!1)
			}
	}
	;
	class Ec extends w {
			constructor(a)
			{
					super("x-side");
					this.aa([this.qd = (new zc(a)).xa(!1, !1), this.Qc = (new Dc(a)).ba(!1), this.Mc = (new wc(a)).ba(!1)])
			}
			oa(a)
			{
					this.Qc.Bc(a).rb(!!a).ba(!0);
					return this
			}
			Ab(a, b)
			{
					this.Mc.Ia(a, null == b ? void 0 : b.u);
					return this
			}
			Ha(a)
			{
					this.Mc.ba(!1);
					this.Qc.ba(a instanceof Array && !a.length);
					this.qd.Ia(a);
					this.qd.na(null === a);
					return this
			}
	}
	;
	const Fc = Uint8Array;
	async function Y(a, b, c=0) {
			if (!a.seeking)
					try {
							a.seeking = !0;
							await a.ua(!0);
							a.audio.ja();
							a.frames.ja();
							await ba(a.dc, 89);
							await ba(a.Ua, 89, {
									t: b,
									d: c
							});
							let d;
							null == (d = a.La) || m(d, 85, {
									$: "seek",
									t: b
							});
							a.Ob || (a.Kc = a.Tc = !0, a.stop = a.seeking = !1)
					} catch (d) {
							a.Error("Seek", d, {
									x: a.X,
									i: a.Fa,
									t: b
							})
					}
	}
	async function xc(a, b) {
			if ("rep" === b)
					b = a.Fa;
			else if (b === a.Fa)
					return;
			if (b)
					try {
							a.ta(!1);
							const h = a.Wa.Mc.yb(b);
							if (!h)
									throw 550;
							if (h.Qe)
									throw 584;
							const k = h.ib();
							if (k)
									return await oc(a.da, "شما آزمون پیش نیاز این مطلب را نگذرانده‌ایید.", "رفتن به آزمون") && xc(a, k.id);
							a.ae = Fc.pa(a.Fa = b);
							switch ((a.Oc = tc(h, !0)).type) {
							case "aud":
							case "vid":
									return await Gc(a, h.data);
							case "txt":
									var c = a.da,
											d = h.data;
									W(c);
									z(c.eb, d.text).ba(1);
									return lc(c, !0);
							case "exm":
									var e = a.da;
									c = h;
									W(e);
									fc(e.Ea, c);
									return lc(e, !0)
							}
					} catch (h) {
							console.error("APP.Content ->",
							b, h),
							(null == h ? 0 : h.message) && a.Error("Content", h, {
									x: a.X,
									i: b,
									r: a.audio.rate
							}),
							a.ta(),
							a.da.sa("string" === typeof h ? h : rb[h] || "خطایی در باز کردن این محتوا روی داد.")
					}
	}
	function Z(a, b=-1, c) {
			a.Wa.ba(a.xb = mc(a.da, b, c));
			return a
	}
	async function Jc(a) {
			try {
					a.low = !!jb("low");
					a.ub = F(a.da.ub.Sb(), "wheel", a.me.bind(a), {
							passive: !1
					});
					a.frames = new nb;
					a.Ob = a.seeking = !0;
					a.bf = a.click = 0;
					const b = navigator.serviceWorker;
					b.oncontrollerchange = () => {
							window.location.reload()
					};
					a.Xe = await b.register("/assets/js/app-service.js", {
							scope: "/"
					});
					b.controller ? (a.dc = new ca({
							send: b.controller,
							Ed: b
					}), F(a, "visibilitychange", a.le.bind(a), void 0, document), a.X = "06" + (q ? URL.Pb().xc("x") : ea()), a.Xd = Fc.pa(a.qe = a.X.slice(2, 26)), a.Uc = new Worker("/assets/js/app-worker-st.js?715",
					{
							type: "module",
							name: a.qe
					}), a.Uc.onmessage = a.fe.bind(a), a.Uc.onerror = c => Kc(a, "worker.err", c), a.Ua = new ca({
							client: a.Uc
					})) : window.location.reload()
			} catch (b) {
					await Kc(a, "init", b)
			}
	}
	async function Kc(a, b, c) {
			Z(a.Error(b, c), !1, !1);
			Q.na(!1);
			await oc(a.da, (null == c ? void 0 : c.message) || c, "بارگذاری مجدد صفحه");
			window.location.reload()
	}
	function Lc(a, b={
			t: 0
	}) {
			5 < a.time - a.view && a.Jd.push([Math.round(a.view / 5), Math.round(a.time / 5)]);
			a.da.ya(a.time = a.view = Math.round(b.t));
			a.Tc = !1
	}
	async function Mc(a, b, c="", d=!1) {
			try {
					Date.now() > Number.parseInt(a.X.slice(26, 38), 16) && (a.X = "06" + (a.La ? await n(a.La, 86) : (await (await fetch("/", {
							method: "HEAD"
					})).text(), ea())))
			} catch (e) {}
			c = Fc.pa(("0" + b.toString(16)).slice(-2) + a.X + c);
			return d ? c : n(a.dc, b, c, [c.buffer])
	}
	async function Gc(a, {_id: b, size: c, ...d}) {
			a.Jd = [];
			a.time = a.view = a.nd = 0;
			a.stop = a.Ob = !1;
			X(a.da, a.Kc = a.waiting = !0);
			await a.Play(1);
			a.Kd = c[1];
			const e = a.low && a.Kd,
					{w: h, h: k} = await n(a.Ua, 87, {
							m: b + (e ? "L" : ""),
							z: e || c[0],
							r: a.audio.rate
					});
			if (a.Fa === b) {
					a.duration = d.time / 1E3;
					pc(a.da, d, h, k);
					var g;
					null == (g = a.La) || m(g, 85, {
							$: "start",
							i: b,
							d: a.duration
					});
					a.seeking = !1
			}
	}
	async function Nc(a, b) {
			b && !a.Vc && !a.waiting && a.fb && (await a.audio.Play(!0), a.Vc = !0);
			b || (a.Vc = !1, await a.audio.Play(!1))
	}
	async function Oc(a) {
			await a.Play(0);
			await oc(a.da, "به علت وقفه در پخش، آیا مایلید نسخه کم حجم را مشاهده نمایید؟", "بله", "خیر") ? (ib("low", Number(a.low = !0)), xc(a, "rep")) : a.Play(1)
	}
	class Pc extends Ya {
			Error(a, b=null, c=null)
			{
					hb("app", a, c, b);
					return this
			}
			Bc(a)
			{
					switch (a.key) {
					case " ":
							this.Play();
							break;
					case "ArrowUp":
							this.Ca(this.gain + .1);
							break;
					case "ArrowDown":
							this.Ca(this.gain - .1);
							break;
					case "ArrowLeft":
							Y(this, this.time - 10, -1);
							break;
					case "ArrowRight":
							Y(this, this.time + 10, 1);
							break;
					case "Enter":
							this.Cb();
							break;
					case "Tab":
							break;
					default:
							return
					}
					O(M(a))
			}
			Qa(a)
			{
					switch (a.id || y(a).id) {
					case "start":
							xc(this, "rep");
							break;
					case "full":
							this.Cb();
							break;
					case "rewind":
							Y(this, this.time - 10, -1);
							break;
					case "play":
							this.Play();
							break;
					case "forward":
							Y(this, this.time + 10, 1);
							break;
					case "volume":
							this.Ca(this.gain ? 0 : 2);
							break;
					case "side":
							Z(this);
							break;
					default:
							return
					}
					return !0
			}
			me(a)
			{
					this.Ca(this.gain + (0 < a.deltaY ? -.1 : .1));
					M(O(a))
			}
			ie()
			{
					Z(this, this.width < this.height)
			}
			le()
			{
					"visible" === document.visibilityState && (this.Xe.update().catch(() => null), p && (this.click = 0, this.ta(), this.audio.xa()))
			}
			je()
			{
					this.ta();
					m(this.dc, 89)
			}
			constructor()
			{
					super("x-app");
					this.Hd = [];
					Jc(K(F(F(F(A(this, "tabIndex", 0).aa([this.da = new qc(this),
					this.Wa = new Ec(this)]), "keydown", this.Bc.bind(this), {
							passive: !1
					}), "click", () => this.click = 1, {
							capture: !0,
							passive: !1
					}), "fullscreenchange", () => {
							var a = this.da,
									b = document.fullscreenElement === this.e;
							a.td.ba(!b);
							a.wd.ba(b)
					}), "resize", p ? this.ie.bind(this) : null))
			}
			fe(a)
			{
					const b = a.data;
					switch (b.$) {
					case 99:
							if (this.seeking)
									break;
							this.Tc && Lc(this, b);
							a = this.audio.ob(b);
							this.nd = b.t - a;
							for (let c = this.frames.gb; c && !c.bc; c = c.Oa)
									c.bc = a;
							break;
					case 98:
							if (this.seeking)
									break;
							this.Kc && (this.ub.kb(b), this.Kc = !1);
							b.ne = this.audio.next;
							this.frames.ob(b);
							break;
					case 83:
							return this.stop = !0;
					case 71:
							return this.Hd[b.T].postMessage(b.M);
					case 80:
							return b.e ? Kc(this, "worker.msg", b.e) : this.Xb();
					case 70:
							a = this.Hd[b.T] = new Worker("/assets/js/app-thread.js?715", {
									type: "module"
							}),
							a.onmessage = c => m(this.Ua, 71, {
									T: b.T,
									D: c.data
							}),
							a.onerror = c => m(this.Ua, 71, {
									T: b.T,
									E: c
							})
					}
			}
			async Xb()
			{
					try {
							const a = URL.Pb();
							Z(this, !0, ua(a));
							await this.Ha();
							"/" !== a.pathname && Q.Ta("/");
							this.audio = new tb;
							this.Ca(Number(jb("gain")) || 1);
							(this.tc = this.tc.bind(this))();
							ma(this.Cc.bind(this),
							3);
							K(this, "beforeunload", this.je.bind(this));
							na(() => Q.na(!1), 300);
							q && m(this.La = new da({
									[82]: this.Ra.bind(this),
									[83]: this.ta.bind(this),
									[88]: this.Play.bind(this),
									[89]: b => Y(this, b.t, b.d)
							}), 80)
					} catch (a) {
							await Kc(this, "start", a)
					}
			}
			async Ja(a)
			{
					a = a.pathname.slice(1);
					const [b, c, d] = a.split("/");
					"register" === a ? this.Wa.oa() : await (b ? this.Ra({
							k: b,
							c,
							i: d
					}) : this.Ha());
					return this
			}
			async Cb()
			{
					if (!p)
							return super.Cb();
					if (this.La) {
							var a = this.da,
									b = await ba(this.La, 84);
							a.td.ba(!b);
							a.wd.ba(b)
					}
					return this
			}
			na()
			{
					return this
			}
			async ib(a)
			{
					a =
					await Mc(this, 50, this.ed.pa() + a, !0);
					a = (new gb).bb("/?v=24", a);
					return db(await a)
			}
			Zb(a, b, c)
			{
					a = c(xa(xa(xa(xa(va(va(new DataView(new ArrayBuffer(50 + b)), a), 7), this.Xd), this.ed), this.Vd), this.ae));
					m(this.dc, 85, {
							b: a
					}, [a.buffer]);
					return this
			}
			async Ra({k: a, c: b, i: c, t: d})
			{
					!this.wb && this.Ua && (await this.Ab(a, b, !0), await xc(this, c), d && await Y(this, d))
			}
			async oa(a, b=!1)
			{
					try {
							return this.xb ? this.Wa.oa(a) : X(nc(this.da, !1), !0), await Mc(this, 10, a), await this.Ha(), !0
					} catch (c) {
							console.error("APP.Register ->", c);
							(null ==
							c ? 0 : c.message) && this.Error("Register", c, {
									x: this.X,
									k: a
							});
							let d,
									e;
							a = null != (e = (null == c ? 0 : null == (d = c.message) ? 0 : d.toLowerCase().includes("fetch")) ? "ارتباط با سرور برقرار نشد." : rb[c || 0]) ? e : "خطای ~ در ثبت دوره روی داد.".$((null == c ? void 0 : c.message) || c);
							this.xb ? this.Wa.Qc.Error(a) : this.da.sa(a);
							if (b)
									throw c;
					}
			}
			async Ha()
			{
					if (this.wb)
							return this;
					this.Ib = null;
					this.ta();
					this.xb && X(this.da, !0);
					this.Wa.Ha(null).Ha(await Mc(this, 1));
					nc(this.da, !0);
					return this
			}
			async Ab(a, b=null, c=!1)
			{
					if (this.wb || this.Ib && this.Ib ===
					b)
							return this;
					this.wb = !0;
					this.Ib = b;
					try {
							if (!a)
									throw 560;
							X(this.da, !0);
							const {L: h, C: k} = await Mc(this, 11, a.slice(0, 24) + (b || ""));
							await n(this.Ua, 11, {
									l: this.ed = h.l,
									m: h.m,
									e: h.e,
									c: this.Vd = k.c
							}, [h.e.buffer]);
							k.d = JSON.parse((new TextDecoder).decode(k.d));
							this.da.Bb(this.pe = k.i.img);
							this.Wa.Ab(k, h);
							this.ma(k.i.name)
					} catch (h) {
							this.Ib = null;
							this.wb = !1;
							if (1 === h)
									return Z(this, !0, !0).Ha();
							console.error("APP.Course ->", h);
							let k;
							(null == (k = h) ? 0 : k.message) && this.Error("course", h, {
									x: this.X,
									k: a,
									c: b
							});
							10 === h && Z(this, !1);
							if (rb[h]) {
									if (this.wb = !1, 564 === h && await this.Ha(), this.da.sa(h = rb[h]), c)
											throw h;
							} else
									try {
											let g;
											var d = this.da;
											var e = 10 === h ? "آیا مایلید لایسنس را در این مرورگر فعال نمایید؟<br/><b>توجه داشته باشید حذف اطلاعات مرورگر یا وب اپ باعث حذف لایسنس خواهد شد.</b>" : "خطای ~ هنگام باز کردن دوره روی داد.".$((null == (g = h) ? void 0 : g.message) || h);
											await oc(d, e, "فعالسازی لایسنس");
											await this.oa(a, !0);
											Z(this, !0);
											b && await this.Ab(a, b, !0)
									} catch (g) {
											if (c)
													throw g;
									}
					} finally {
							this.wb = !1
					}
					return this
			}
			async Play(a=-1)
			{
					a = -1 === a ? !this.fb :
					a;
					if (!(this.Ob || a && "hidden" === document.visibilityState))
							try {
									this.da.Play(this.fb = !(p && !this.click || !a));
									kb(lb, this.fb);
									this.audio.Ra();
									await Nc(this, !!a);
									let b;
									null == (b = this.La) || m(b, 85, {
											$: this.fb ? "play" : "pause",
											t: this.time
									})
							} catch (b) {
									this.Error("Play", b),
									a && (this.click = 0, this.ta(), this.audio.xa())
							}
			}
			ta(a=!0)
			{
					this.Fa = null;
					let b;
					null == (b = this.Oc) || tc(b, !1);
					this.da.ta(a ? this.pe : "");
					this.Ib || nc(this.da, !0);
					if (!this.Ob) {
							Lc(this);
							var c = this.Jd;
							c.length && this.Zb(110, 4 * c.length, e => (c.la(([h, k]) => wa(wa(e,
							h), k)), e));
							var d;
							null == (d = this.La) || m(d, 85, {
									$: "stop",
									t: this.time
							});
							this.Play(!1);
							Z(this, !0);
							this.audio.ja(!0);
							this.frames.ja();
							this.Ob = this.seeking = !0
					}
			}
			Ca(a)
			{
					this.da.Ca(a = this.gain = qa(a, 0, 1));
					let b;
					null == (b = this.audio) || b.Ca(a);
					ib("gain", a);
					return this
			}
			Vb(a)
			{
					a && (n(this.Ua, 90, a = qa(a, 1, 2)), this.da.Vb(a))
			}
			wc()
			{
					const a = this.audio.ga.currentTime;
					let b;
					for (; (null == (b = this.frames.head) ? void 0 : b.bc) < a;)
							mb(this.frames)
			}
			Cc()
			{
					if (!this.seeking) {
							var a = this.audio.ga.currentTime,
									b;
							(null == (b = this.frames.head) ? void 0 :
							b.bc) < a && this.wc();
							b = this.nd + a;
							var c = Math.round(b);
							if (this.time !== c && !this.Tc) {
									this.da.ya(this.time = c);
									let d;
									null == (d = this.La) || m(d, 85, {
											$: "time",
											t: c
									});
									c % 5 || ib(this.Fa, c > this.duration - 15 ? 0 : c)
							}
							a = Math.max(this.audio.next - a, this.frames.size);
							if (!(30 < a)) {
									if (this.waiting)
											(5 < a || this.stop) && this.ua(!1);
									else {
											if (this.stop)
													return b > this.duration && this.ta();
											1 > a && (this.ua(!0), this.low || !this.Kd || ++this.bf % 3 || Oc(this))
									}
									ba(this.Ua, 97, .4 * (10 - a))
							}
					}
			}
			tc()
			{
					requestAnimationFrame(this.tc);
					if (this.Vc && !this.seeking) {
							var a =
									this.audio.ga.currentTime,
									b = this.frames.head;
							!b || b.ne > a || (b.bc < a && this.wc(), (b = mb(this.frames)) && this.ub.kb(b))
					}
			}
			async ua(a)
			{
					X(this.da, this.waiting = a);
					try {
							await Nc(this, !a)
					} catch (b) {
							this.Error("Wait", b, {
									b: a,
									v: document.visibilityState
							}),
							await this.Play(0)
					}
			}
	}
	class Qc extends Ya {
			constructor()
			{
					super("x-chrome");
					this.aa([new w("x-icon"), new w("h1"), (new w).Text("این مرورگر پشتیبانی نمیشود، برای استفاده از برنامه لطفا از آخرین نسخه مرورگر کروم استفاده کنید."), (new P.A).Text("دانلود کروم").Ta("https://www.google.com/chrome/").ld()]);
					Q.na(!1)
			}
	}
	class Rc extends Ya {
			constructor()
			{
					super("x-a2hs");
					this.aa([new w("x-icon"), new w("h1"), (new w).Text("برای استفاده از برنامه لطفا آن را به صفحه اصلی آیفون یا آیپد خود اضافه و از آنجا اجرا کنید."), (new w("ul")).aa([I((new w("li")).aa([D(new R(24, 24), "icon").aa([(new pb(12, 12, 11)).ka("#888"), (new S("10.6,10.6 5.1,18.9 13.4,13.4")).ka("#FFF"), (new S("10.6,10.6 13.4,13.4 18.9,5.1")).ka("#333")]), (new w("span")).Text("سایت را در مرورگر سافاری باز کنید.")]), !!p), (new w("li")).aa([D(new R(24, 24), "icon").ka("#007AFF").aa([new T("M11.965 15.709a.662.662 0 00.658-.651V4.73l-.045-1.438.787.825 1.596 1.665a.617.617 0 00.454.204c.34 0 .606-.25.606-.59a.592.592 0 00-.197-.439l-3.382-3.291c-.167-.167-.31-.22-.477-.22-.174 0-.318.053-.484.22L8.09 4.957c-.12.129-.197.265-.197.439 0 .34.258.59.606.59.159 0 .34-.068.461-.204l1.59-1.665.801-.825L11.3 4.73v10.328c0 .356.303.65.666.65z"),
					new T("M17.572 23.275c1.96 0 2.943-.991 2.943-2.92v-9.89c0-1.93-.984-2.913-2.943-2.913H14.81v1.34h2.731c1.037 0 1.635.56 1.635 1.641v9.753c0 1.082-.598 1.642-1.635 1.642H6.374c-1.06 0-1.635-.56-1.635-1.642v-9.753c0-1.082.575-1.642 1.635-1.642h2.739V7.552h-2.77c-1.952 0-2.943.976-2.943 2.913v9.89c0 1.936.991 2.92 2.943 2.92h11.229z")]), (new w("span")).Text("در نوار پایین سافاری دکمه Share را بزنید.")]), (new w("li")).aa([D(new R(30, 24, -4), "icon").ka("#999").aa([new T("M16.893.92c2.253 0 3.955.237 5.185 1.457 1.22 1.21 1.436 2.902 1.436 5.164V17.3c0 2.263-.216 3.945-1.436 5.165-1.22 1.22-2.932 1.456-5.185 1.456H7.056c-2.253 0-3.955-.236-5.184-1.456C.652 21.255.435 19.563.435 17.3V7.472c0-2.184.227-3.876 1.446-5.086C3.101 1.166 4.813.921 6.987.921zm-4.938 5.274c-.56 0-.885.423-.885 1.023v4.279H6.81c-.63 0-1.033.344-1.033.925 0 .56.433.895 1.033.895h4.26v4.092c0 .6.324 1.014.885 1.014.58 0 .925-.394.925-1.014v-4.092h4.279c.59 0 1.013-.335 1.013-.895 0-.58-.393-.925-1.013-.925h-4.28v-4.28c0-.62-.344-1.022-.924-1.022z")]),
					(new w("span")).Text("در بخش پایین منوی باز شده گزینه Add to Home Screen را انتخاب کنید.")]), (new w("li")).aa([D(new R(24, 24), "icon").ka("#007AFF").aa([new T("M2.19 16.875l.911-2.708h3.612l.912 2.708h1.19l-3.35-9.463H4.348L1 16.875h1.19zm4.19-3.711H3.434L4.857 8.94h.1l1.422 4.224zM12.09 17c.938 0 1.743-.466 2.17-1.252h.101v1.127h1.033V7h-1.083v3.92h-.095c-.383-.773-1.182-1.239-2.126-1.239-1.724 0-2.85 1.443-2.85 3.66 0 2.223 1.114 3.659 2.85 3.659zm.252-1.017c-1.24 0-1.982-.99-1.982-2.642 0-1.646.749-2.643 1.982-2.643 1.226 0 1.994 1.023 1.994 2.643 0 1.633-.76 2.642-1.994 2.642zM19.697 17c.937 0 1.743-.466 2.17-1.252h.101v1.127H23V7h-1.082v3.92h-.094c-.385-.773-1.183-1.239-2.127-1.239-1.724 0-2.85 1.443-2.85 3.66 0 2.223 1.114 3.659 2.85 3.659zm.251-1.017c-1.239 0-1.982-.99-1.982-2.642 0-1.646.75-2.643 1.982-2.643 1.228 0 1.995 1.023 1.995 2.643 0 1.633-.761 2.642-1.994 2.642z")]),
					(new w("span")).Text("سپس در منوی بالا Add را بزنید.")])])]);
					Q.na(!1)
			}
	}
	var Sc = Q.na(!0);
	Sc.da.ja();
	$a(Sc, new (p ? ja || q ? Pc : Rc : 85 < ka && (!la || q) ? Pc : Qc));
})();
