import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DqCoN_AF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WORLD_W = 800;
var WORLD_H = 520;
var BEST_KEY = "emtd-best-wave";
var TOWERS = [
	{
		id: "guard",
		name: "Guard",
		label: 2,
		cost: 10,
		range: 108,
		damage: 9,
		cooldown: .38
	},
	{
		id: "sniper",
		name: "Sniper",
		label: 3,
		cost: 25,
		range: 280,
		damage: 42,
		cooldown: 1.05
	},
	{
		id: "colonel",
		name: "Colonel",
		label: 5,
		cost: 45,
		range: 132,
		damage: 18,
		cooldown: .32
	},
	{
		id: "assault",
		name: "Assault",
		label: 7,
		cost: 90,
		range: 148,
		damage: 14,
		cooldown: .16
	},
	{
		id: "gladiator",
		name: "Gladiator",
		label: 11,
		cost: 200,
		range: 188,
		damage: 36,
		cooldown: .22
	}
];
var KINDS = [
	{
		symbol: "+",
		hp: 22,
		speed: 48,
		value: 2
	},
	{
		symbol: "−",
		hp: 30,
		speed: 42,
		value: 2
	},
	{
		symbol: "×",
		hp: 38,
		speed: 56,
		value: 3
	},
	{
		symbol: "÷",
		hp: 52,
		speed: 62,
		value: 3
	},
	{
		symbol: "√",
		hp: 44,
		speed: 34,
		value: 3
	},
	{
		symbol: "∑",
		hp: 78,
		speed: 30,
		value: 4
	},
	{
		symbol: "π",
		hp: 24,
		speed: 82,
		value: 4
	},
	{
		symbol: "∫",
		hp: 120,
		speed: 38,
		value: 5
	},
	{
		symbol: "∞",
		hp: 96,
		speed: 44,
		value: 5
	}
];
var BOSSES = [
	{
		symbol: "◉",
		name: "Circulando"
	},
	{
		symbol: "△",
		name: "Triangelo"
	},
	{
		symbol: "▣",
		name: "Quadralith"
	},
	{
		symbol: "✶",
		name: "Legendary Star"
	}
];
var PATH = [
	{
		x: 16,
		y: 64
	},
	{
		x: 168,
		y: 64
	},
	{
		x: 168,
		y: 148
	},
	{
		x: 48,
		y: 148
	},
	{
		x: 48,
		y: 248
	},
	{
		x: 168,
		y: 248
	},
	{
		x: 168,
		y: 348
	},
	{
		x: 48,
		y: 348
	},
	{
		x: 48,
		y: 440
	},
	{
		x: 300,
		y: 440
	},
	{
		x: 300,
		y: 64
	},
	{
		x: 432,
		y: 64
	},
	{
		x: 432,
		y: 440
	},
	{
		x: 564,
		y: 440
	},
	{
		x: 564,
		y: 64
	},
	{
		x: 696,
		y: 64
	},
	{
		x: 696,
		y: 440
	},
	{
		x: 784,
		y: 440
	}
];
var CAPTIONS = [
	"Math is good, physics is good, chemistry is… normal things.",
	"Place numbers. Stop the symbols.",
	"Keep studying. The field does not forgive leaks.",
	"A grey flash means the symbol took a hit.",
	"Prime labels, messy algebra.",
	"Do the homework, or the path wins."
];
function distPointSeg(px, py, a, b) {
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	const len2 = dx * dx + dy * dy;
	let t = len2 === 0 ? 0 : ((px - a.x) * dx + (py - a.y) * dy) / len2;
	t = Math.max(0, Math.min(1, t));
	const x = a.x + t * dx;
	const y = a.y + t * dy;
	return Math.hypot(px - x, py - y);
}
function pathClearance(x, y) {
	let best = Infinity;
	for (let i = 0; i < PATH.length - 1; i++) best = Math.min(best, distPointSeg(x, y, PATH[i], PATH[i + 1]));
	return best;
}
function readBest() {
	try {
		return Number(localStorage.getItem(BEST_KEY) || 0) || 0;
	} catch {
		return 0;
	}
}
function writeBest(n) {
	try {
		localStorage.setItem(BEST_KEY, String(n));
	} catch {}
}
function createSim(onHud) {
	const towers = [];
	const enemies = [];
	const shots = [];
	const bursts = [];
	const queue = [];
	let wave = 0;
	let lives = 18;
	let coins = 90;
	let phase = "intro";
	let boss = "";
	let bossTimer = 0;
	let best = 0;
	let survived = 0;
	let pointer = null;
	let selected = null;
	let hudAcc = 0;
	function pushHud(force = false) {
		if (!force && hudAcc < .12) return;
		hudAcc = 0;
		onHud({
			wave,
			lives,
			coins,
			phase,
			boss,
			best,
			survived
		});
	}
	function spawnBurst(x, y) {
		const sparks = [];
		const n = 11;
		for (let i = 0; i < n; i++) {
			const a = Math.PI * 2 * i / n + (Math.random() - .5) * .5;
			const s = 55 + Math.random() * 110;
			const life = .22 + Math.random() * .16;
			sparks.push({
				x,
				y,
				vx: Math.cos(a) * s,
				vy: Math.sin(a) * s,
				life,
				max: life
			});
		}
		bursts.push({
			x,
			y,
			life: .28,
			max: .28,
			sparks
		});
	}
	function makeEnemy(waveN, bossKind) {
		if (bossKind) {
			const hp = Math.round(520 * (1 + (waveN - 1) * .18));
			return {
				symbol: bossKind.symbol,
				hp,
				maxHp: hp,
				speed: 26,
				value: 36 + waveN,
				leak: 4,
				pathIndex: 0,
				x: PATH[0].x,
				y: PATH[0].y,
				boss: true,
				flash: 0
			};
		}
		const kind = KINDS[Math.floor(Math.random() * Math.min(KINDS.length, 3 + Math.floor(waveN / 2)))];
		const hp = Math.round(kind.hp * (1 + (waveN - 1) * .16));
		return {
			symbol: kind.symbol,
			hp,
			maxHp: hp,
			speed: kind.speed * (1 + waveN * .012),
			value: kind.value,
			leak: 1,
			pathIndex: 0,
			x: PATH[0].x,
			y: PATH[0].y,
			boss: false,
			flash: 0
		};
	}
	function furthest(list) {
		let bestE = list[0];
		let score = -1;
		for (const e of list) {
			const next = PATH[Math.min(e.pathIndex + 1, PATH.length - 1)];
			const along = e.pathIndex * 1e3 - Math.hypot(e.x - next.x, e.y - next.y);
			if (along > score) {
				score = along;
				bestE = e;
			}
		}
		return bestE;
	}
	function damageEnemy(e, amount, x, y) {
		e.hp -= amount;
		e.flash = .16;
		spawnBurst(x, y);
		if (e.hp <= 0) {
			coins += e.value;
			const i = enemies.indexOf(e);
			if (i >= 0) enemies.splice(i, 1);
		}
	}
	return {
		setSelected(next) {
			selected = next;
		},
		begin() {
			best = readBest();
			phase = "prep";
			pushHud(true);
		},
		restart() {
			towers.length = 0;
			enemies.length = 0;
			shots.length = 0;
			bursts.length = 0;
			queue.length = 0;
			wave = 0;
			lives = 18;
			coins = 90;
			phase = "prep";
			boss = "";
			survived = 0;
			pushHud(true);
		},
		startWave() {
			if (phase !== "prep" || lives <= 0) return;
			wave += 1;
			phase = "fight";
			const count = 5 + wave * 2;
			for (let i = 0; i < count; i++) queue.push({
				wait: .42 + i * .38,
				make: () => makeEnemy(wave, null)
			});
			if (wave % 7 === 0) {
				const kind = BOSSES[(wave / 7 - 1) % BOSSES.length];
				boss = kind.name;
				bossTimer = 2.4;
				queue.push({
					wait: .42 + count * .38 + .6,
					make: () => makeEnemy(wave, kind)
				});
			} else boss = "";
			pushHud(true);
		},
		pointer(p) {
			pointer = p;
		},
		click(p) {
			if (phase === "intro" || phase === "over") return;
			if (p.x < 0 || p.y < 0 || p.x > WORLD_W || p.y > WORLD_H) return;
			if (selected === "scrap") {
				const hit = towers.find((t) => Math.hypot(t.x - p.x, t.y - p.y) < 22);
				if (hit) {
					coins += Math.floor(hit.def.cost * .7);
					towers.splice(towers.indexOf(hit), 1);
					pushHud(true);
				}
				return;
			}
			if (!selected) return;
			if (coins < selected.cost) return;
			if (pathClearance(p.x, p.y) < 26) return;
			if (towers.some((t) => Math.hypot(t.x - p.x, t.y - p.y) < 34)) return;
			towers.push({
				x: p.x,
				y: p.y,
				def: selected,
				cool: 0
			});
			coins -= selected.cost;
			pushHud(true);
		},
		step(dt) {
			hudAcc += dt;
			if (phase === "intro" || phase === "over") {
				pushHud();
				return;
			}
			if (bossTimer > 0) bossTimer -= dt;
			if (bossTimer <= 0 && phase === "prep") boss = "";
			for (const item of queue) item.wait -= dt;
			while (queue.length && queue[0].wait <= 0) enemies.push(queue.shift().make());
			for (const e of enemies) {
				e.flash = Math.max(0, e.flash - dt);
				const nextI = e.pathIndex + 1;
				if (nextI >= PATH.length) continue;
				const next = PATH[nextI];
				const dx = next.x - e.x;
				const dy = next.y - e.y;
				const d = Math.hypot(dx, dy) || 1;
				const step = e.speed * dt;
				if (d <= step) {
					e.x = next.x;
					e.y = next.y;
					e.pathIndex = nextI;
				} else {
					e.x += dx / d * step;
					e.y += dy / d * step;
				}
			}
			for (let i = enemies.length - 1; i >= 0; i--) {
				const e = enemies[i];
				if (e.pathIndex >= PATH.length - 1) {
					lives -= e.leak;
					enemies.splice(i, 1);
				}
			}
			for (const t of towers) {
				t.cool -= dt;
				if (t.cool > 0) continue;
				const inRange = enemies.filter((e) => Math.hypot(e.x - t.x, e.y - t.y) <= t.def.range);
				if (!inRange.length) continue;
				const target = furthest(inRange);
				shots.push({
					x: t.x,
					y: t.y,
					target,
					damage: t.def.damage,
					speed: 320
				});
				t.cool = t.def.cooldown;
			}
			for (let i = shots.length - 1; i >= 0; i--) {
				const s = shots[i];
				if (!enemies.includes(s.target) || s.target.hp <= 0) {
					shots.splice(i, 1);
					continue;
				}
				const dx = s.target.x - s.x;
				const dy = s.target.y - s.y;
				const d = Math.hypot(dx, dy) || 1;
				const step = s.speed * dt;
				if (d <= step + 10) {
					damageEnemy(s.target, s.damage, s.target.x, s.target.y);
					shots.splice(i, 1);
				} else {
					s.x += dx / d * step;
					s.y += dy / d * step;
				}
			}
			for (let i = bursts.length - 1; i >= 0; i--) {
				const b = bursts[i];
				b.life -= dt;
				for (const sp of b.sparks) {
					sp.life -= dt;
					sp.x += sp.vx * dt;
					sp.y += sp.vy * dt;
					sp.vx *= .96;
					sp.vy *= .96;
				}
				if (b.life <= 0) bursts.splice(i, 1);
			}
			if (lives <= 0) {
				const leftovers = enemies.length > 0 || queue.length > 0;
				survived = Math.max(0, wave - (leftovers ? 1 : 0));
				best = Math.max(best, survived, readBest());
				writeBest(best);
				phase = "over";
				pushHud(true);
				return;
			}
			if (phase === "fight" && enemies.length === 0 && queue.length === 0) {
				phase = "prep";
				survived = wave;
				if (wave > best) {
					best = wave;
					writeBest(best);
				}
				pushHud(true);
			} else pushHud();
		},
		draw(ctx) {
			ctx.clearRect(0, 0, WORLD_W, WORLD_H);
			ctx.fillStyle = "#e8e5de";
			ctx.fillRect(0, 0, WORLD_W, WORLD_H);
			ctx.strokeStyle = "#b7b2a8";
			ctx.lineWidth = 22;
			ctx.lineJoin = "round";
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(PATH[0].x, PATH[0].y);
			for (let i = 1; i < PATH.length; i++) ctx.lineTo(PATH[i].x, PATH[i].y);
			ctx.stroke();
			ctx.strokeStyle = "#d9d4cb";
			ctx.lineWidth = 14;
			ctx.stroke();
			if (selected && selected !== "scrap" && pointer) {
				ctx.beginPath();
				ctx.setLineDash([5, 6]);
				ctx.strokeStyle = "rgba(47, 158, 194, 0.85)";
				ctx.lineWidth = 1.5;
				ctx.arc(pointer.x, pointer.y, selected.range, 0, Math.PI * 2);
				ctx.stroke();
				ctx.setLineDash([]);
			}
			for (const t of towers) {
				if (pointer && Math.hypot(pointer.x - t.x, pointer.y - t.y) < 22) {
					ctx.beginPath();
					ctx.setLineDash([4, 5]);
					ctx.strokeStyle = "rgba(47, 158, 194, 0.55)";
					ctx.lineWidth = 1;
					ctx.arc(t.x, t.y, t.def.range, 0, Math.PI * 2);
					ctx.stroke();
					ctx.setLineDash([]);
				}
				ctx.fillStyle = "#f7f4ee";
				ctx.strokeStyle = "#8d887e";
				ctx.lineWidth = 1.5;
				roundRect(ctx, t.x - 15, t.y - 15, 30, 30, 5);
				ctx.fill();
				ctx.stroke();
				ctx.fillStyle = "#1c1b19";
				ctx.font = "700 14px 'Libre Baskerville', Georgia, serif";
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText(String(t.def.label), t.x, t.y + 1);
			}
			for (const s of shots) {
				ctx.fillStyle = "#2a2a2a";
				ctx.beginPath();
				ctx.arc(s.x, s.y, 3, 0, Math.PI * 2);
				ctx.fill();
			}
			for (const e of enemies) {
				const size = e.boss ? 34 : 20;
				ctx.fillStyle = e.flash > 0 ? "#6e6e6e" : "#1c1b19";
				ctx.font = `${e.boss ? 700 : 500} ${size}px 'Libre Baskerville', Georgia, serif`;
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.fillText(e.symbol, e.x, e.y);
				const w = e.boss ? 54 : 36;
				const ratio = Math.max(0, e.hp / e.maxHp);
				ctx.fillStyle = "#c9c4ba";
				ctx.fillRect(e.x - w / 2, e.y - size * .85, w, 4);
				ctx.fillStyle = ratio > .35 ? "#8a8a8a" : "#b4232a";
				ctx.fillRect(e.x - w / 2, e.y - size * .85, w * ratio, 4);
			}
			for (const b of bursts) {
				const t = 1 - b.life / b.max;
				const r = 8 + t * 30;
				const alpha = Math.max(0, 1 - t);
				ctx.beginPath();
				ctx.strokeStyle = `rgba(110, 110, 110, ${alpha * .95})`;
				ctx.lineWidth = 2;
				ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
				ctx.stroke();
				ctx.beginPath();
				ctx.fillStyle = `rgba(150, 150, 150, ${alpha * .22})`;
				ctx.arc(b.x, b.y, r * .72, 0, Math.PI * 2);
				ctx.fill();
				for (const sp of b.sparks) {
					if (sp.life <= 0) continue;
					ctx.fillStyle = `rgba(120, 120, 120, ${sp.life / sp.max})`;
					ctx.beginPath();
					ctx.arc(sp.x, sp.y, 1.7, 0, Math.PI * 2);
					ctx.fill();
				}
			}
		}
	};
}
function roundRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
function MathDefense() {
	const canvasRef = (0, import_react.useRef)(null);
	const viewRef = (0, import_react.useRef)({
		scale: 1,
		ox: 0,
		oy: 0
	});
	const simRef = (0, import_react.useRef)(null);
	const [hud, setHud] = (0, import_react.useState)({
		wave: 0,
		lives: 18,
		coins: 90,
		phase: "intro",
		boss: "",
		best: 0,
		survived: 0
	});
	const [pick, setPick] = (0, import_react.useState)(null);
	const [caption, setCaption] = (0, import_react.useState)(CAPTIONS[0]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const sim = createSim(setHud);
		simRef.current = sim;
		setCaption(CAPTIONS[Math.floor(Math.random() * CAPTIONS.length)]);
		const fit = () => {
			const rect = canvas.getBoundingClientRect();
			const dpr = Math.min(2, window.devicePixelRatio || 1);
			canvas.width = Math.max(1, Math.floor(rect.width * dpr));
			canvas.height = Math.max(1, Math.floor(rect.height * dpr));
			const scale = Math.min(rect.width / WORLD_W, rect.height / WORLD_H);
			const ox = (rect.width - WORLD_W * scale) / 2;
			const oy = (rect.height - WORLD_H * scale) / 2;
			viewRef.current = {
				scale,
				ox,
				oy
			};
			ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
		};
		fit();
		const ro = new ResizeObserver(fit);
		ro.observe(canvas);
		let last = performance.now();
		let raf = 0;
		const loop = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			fit();
			sim.step(dt);
			sim.draw(ctx);
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
		};
	}, []);
	function worldFrom(ev) {
		const canvas = canvasRef.current;
		if (!canvas) return null;
		const rect = canvas.getBoundingClientRect();
		const view = viewRef.current;
		return {
			x: (ev.clientX - rect.left - view.ox) / view.scale,
			y: (ev.clientY - rect.top - view.oy) / view.scale
		};
	}
	function choose(id) {
		setPick(id);
		if (id === "scrap") simRef.current?.setSelected("scrap");
		else simRef.current?.setSelected(TOWERS.find((t) => t.id === id) ?? null);
	}
	const nextWave = hud.phase === "fight" ? hud.wave : hud.wave + 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh min-h-0 flex-col bg-chrome text-ink md:flex-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "flex shrink-0 flex-col gap-2 bg-paper px-4 py-3 md:w-72 md:gap-4 md:px-5 md:py-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-3 md:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-xs tracking-[0.22em] text-muted uppercase",
							children: "Beta"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-1 font-serif text-2xl leading-none font-bold md:text-3xl",
							children: "Endless Math"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-serif text-base italic md:text-lg",
							children: "Tower Defense"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted md:hidden",
						children: ["Best ", hud.best]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hidden max-w-xs text-sm leading-relaxed text-muted md:block",
					children: caption
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "grid grid-cols-3 gap-2 font-serif text-sm md:grid-cols-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							k: "Wave θ",
							v: String(hud.wave || "—")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							k: "f (λe)",
							v: String(hud.lives)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							k: "(i)ˣ",
							v: `${hud.coins}x`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "hidden text-xs text-muted md:block",
					children: ["Best wave ", hud.best]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative flex min-h-0 min-w-0 flex-1 flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between gap-3 bg-line/70 px-4 py-2 font-serif text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Wave(θ) = ", hud.wave || 0] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hidden sm:inline",
							children: ["f (λe) = ", hud.lives]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"(i)ˣ = ",
							hud.coins,
							"x"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "italic",
							children: hud.phase === "fight" ? `Wave ${hud.wave}` : `Prepare for wave ${nextWave}`
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-h-0 flex-1 bg-field",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
							ref: canvasRef,
							className: "h-full w-full touch-none",
							onPointerMove: (ev) => simRef.current?.pointer(worldFrom(ev)),
							onPointerLeave: () => simRef.current?.pointer(null),
							onPointerDown: (ev) => {
								const p = worldFrom(ev);
								if (p) simRef.current?.click(p);
							}
						}),
						hud.boss ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "pointer-events-none absolute top-3 left-3 rounded-md bg-paper/90 px-3 py-1 font-serif text-sm",
							children: ["Boss: ", hud.boss]
						}) : null,
						hud.phase === "intro" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, {
							title: "Defend the field",
							body: "Pick a numbered tower, then tap the chalk to place it. Symbols walk the path. A grey ring and sparks mark every hit.",
							action: "Begin",
							onAction: () => simRef.current?.begin()
						}) : null,
						hud.phase === "over" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, {
							title: "The field broke",
							body: `You held through ${hud.survived} wave${hud.survived === 1 ? "" : "s"}.`,
							action: "Try again",
							onAction: () => simRef.current?.restart()
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 overflow-x-auto bg-paper p-3",
					children: [
						TOWERS.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: hud.phase === "intro" || hud.phase === "over" || hud.coins < t.cost,
							onClick: () => choose(t.id),
							className: `min-h-11 shrink-0 rounded-md border px-4 font-serif text-sm disabled:opacity-40 ${pick === t.id ? "border-accent bg-accent-soft" : "border-accent/50 bg-paper hover:bg-accent-soft"}`,
							children: [
								t.name,
								" (",
								t.cost,
								"x)"
							]
						}, t.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: hud.phase !== "prep",
							onClick: () => simRef.current?.startWave(),
							className: "min-h-11 shrink-0 rounded-md border border-ink bg-ink px-4 font-serif text-sm text-paper disabled:opacity-40",
							children: ["Start wave ", nextWave]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: hud.phase === "intro" || hud.phase === "over",
							onClick: () => choose("scrap"),
							className: `min-h-11 shrink-0 rounded-md border px-4 font-serif text-sm ${pick === "scrap" ? "border-ink bg-field" : "border-line bg-paper"}`,
							children: "Scrap tower"
						})
					]
				})
			]
		})]
	});
}
function Stat({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-line bg-field px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs text-muted",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-lg leading-tight",
			children: v
		})]
	});
}
function Overlay({ title, body, action, onAction }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 flex items-center justify-center bg-ink/35 p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-sm rounded-lg bg-paper px-6 py-6 shadow-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-muted",
					children: body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onAction,
					className: "mt-4 min-h-11 rounded-md bg-ink px-5 font-serif text-sm text-paper",
					children: action
				})
			]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathDefense, {});
}
//#endregion
export { Home as component };
