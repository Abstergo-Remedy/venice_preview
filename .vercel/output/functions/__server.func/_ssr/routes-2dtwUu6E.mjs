import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Star, c as Play, d as Github, f as Bookmark, h as ArrowRight, l as MessageCircle, m as ArrowUpRight, n as WandSparkles, o as Settings, p as BookOpen, r as Users, s as RotateCcw, t as Workflow, u as Image } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-2dtwUu6E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var repo = "https://github.com/Abstergo-Remedy/Venice_Forge";
var groups = [
	{
		title: "Chat",
		icon: MessageCircle,
		detail: "Organize conversations by project, attach references and revisit earlier drafts in History.",
		tools: [
			"Chat",
			"History",
			"Prompt Library"
		]
	},
	{
		title: "Images",
		icon: Image,
		detail: "Compose scenes, edit an image, inspect its details and compare variations in Media Studio.",
		tools: [
			"Image Studio",
			"Image Editor",
			"Image Inspector",
			"Scene Composer",
			"Media Studio"
		]
	},
	{
		title: "Motion & sound",
		icon: Play,
		detail: "Queue video clips, prepare voiceovers and shape a soundtrack with lyrics or instrumental settings.",
		tools: [
			"Video Studio",
			"Audio Studio",
			"Music Studio"
		]
	},
	{
		title: "Research",
		icon: BookOpen,
		detail: "Combine Venice and Jina search, inspect embeddings and review document revisions.",
		tools: [
			"Research",
			"Documents",
			"Embeddings"
		]
	},
	{
		title: "Characters",
		icon: Users,
		detail: "Build character cards and lorebooks, then bring a cast into a shared roleplay scene.",
		tools: [
			"Character Creator",
			"Character Chats",
			"RP Studio"
		]
	},
	{
		title: "Workflows",
		icon: Workflow,
		detail: "Link steps in the visual Playground or start from a reusable workflow template.",
		tools: ["Workflows", "Playground"]
	},
	{
		title: "Settings",
		icon: Settings,
		detail: "Customize profiles and themes, review local storage and check provider diagnostics.",
		tools: [
			"Config",
			"Privacy",
			"Status"
		]
	}
];
var samples = [
	["Write an opening line set in Venice.", "By the time the last vaporetto left, every window on the canal was lit except hers."],
	["Suggest a name for my studio.", "Try “Canal Light” for a photography studio or “Laguna Press” for an editorial project."],
	["Describe the color palette.", "Pair the cool blue of the lagoon with cherry blossom pink. Use pearl white for highlights and slate for shadows."]
];
var scenes = [
	"The last ferry",
	"A letter at dawn",
	"The glassmaker"
];
var cast = [
	{
		name: "Mira",
		role: "Photographer"
	},
	{
		name: "Luca",
		role: "Boat builder"
	},
	{
		name: "Ada",
		role: "Archivist"
	}
];
var lines = [
	"The ferry is leaving. Are you coming?",
	"I found your letter under the blue door.",
	"The glass is still warm. Hold it to the light."
];
var jobs = [
	"Video storyboard",
	"Voiceover script",
	"Music brief"
];
var faqs = [
	["What runs locally?", "This demo uses bundled artwork and scripted examples. Your changes stay in this tab until you reset or reload. The Electron desktop app keeps its workspace locally and sends live requests to the providers you configure."],
	["Do I need a subscription?", "The walkthrough needs no account or API key. The media studio on this site sends live jobs only after you paste a Venice key, and that key stays in the tab. Venice bills those jobs. Forge does not sell a plan."],
	["How do I try the desktop beta?", "Open the source repository and follow its Quick Start instructions. You may need repository access. This independent project is not affiliated with Venice.ai."]
];
function asset(file) {
	if (typeof document !== "undefined" && document.documentElement.dataset.offline === "1") return `./${file}`;
	return `/${file}`;
}
function studioHref() {
	if (typeof document !== "undefined" && document.documentElement.dataset.offline === "1") return "#access";
	return "/studio";
}
function showDemo() {
	const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	document.getElementById("demo")?.scrollIntoView({
		behavior: reduce ? "auto" : "smooth",
		block: "start"
	});
}
var briefs = [
	"Wide shot of the lagoon → close-up of the desk → fade to blue.",
	"",
	"Instrumental · 80 BPM · felt piano with brushed percussion."
];
function Demo({ area, dark, theme }) {
	const [turns, setTurns] = (0, import_react.useState)([0]);
	const [cursor, setCursor] = (0, import_react.useState)(0);
	const [saved, setSaved] = (0, import_react.useState)([]);
	const [art, setArt] = (0, import_react.useState)(0);
	const [ratio, setRatio] = (0, import_react.useState)("2 / 1");
	const [filter, setFilter] = (0, import_react.useState)("Original");
	const [media, setMedia] = (0, import_react.useState)(0);
	const [queue, setQueue] = (0, import_react.useState)([]);
	const [query, setQuery] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)(0);
	const [scene, setScene] = (0, import_react.useState)(0);
	const [step, setStep] = (0, import_react.useState)(0);
	const safeCursor = Math.min(cursor, turns.length - 1);
	const current = turns[safeCursor] ?? 0;
	const person = cast[role];
	const picture = art ? "Badge collection" : "Neon workstation";
	const job = jobs[media];
	const line = lines[scene];
	const needle = query.trim().toLowerCase();
	const matches = groups.filter((group) => [group.detail, ...group.tools].join(" ").toLowerCase().includes(needle));
	function ask(sample) {
		const next = [...turns, sample].slice(-20);
		setTurns(next);
		setCursor(next.length - 1);
	}
	function invalidate() {
		setStep(0);
	}
	switch (area) {
		case 0: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "bubble",
				children: samples[current][0]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reply",
				"aria-live": "polite",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { size: 20 }), samples[current][1]]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: samples.map(([question], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "chip",
					"aria-pressed": current === index && safeCursor === turns.length - 1,
					onClick: () => ask(index),
					children: question
				}, question))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setSaved((prev) => prev.includes(current) ? prev.filter((item) => item !== current) : [...prev, current]),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
						size: 16,
						fill: saved.includes(current) ? "currentColor" : "none"
					}), saved.includes(current) ? "Unsave" : "Save prompt"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["History", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: safeCursor,
					onChange: (event) => setCursor(Number(event.target.value)),
					children: turns.map((sample, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: index,
						children: [
							index + 1,
							". ",
							samples[sample][0]
						]
					}, `${index}-${sample}`))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [
				"Prompt Library (",
				saved.length,
				")"
			] }), saved.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "empty",
				children: "Nothing saved yet. Save the reply you are viewing."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "library",
				children: saved.map((index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => ask(index),
					children: samples[index][0]
				}, index))
			})] })
		] });
		case 1: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Gallery", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: art,
						onChange: (event) => {
							invalidate();
							setArt(Number(event.target.value));
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: 0,
							children: "Neon workstation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: 1,
							children: "Badge collection"
						})]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Crop", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: ratio,
						onChange: (event) => {
							invalidate();
							setRatio(event.target.value);
						},
						children: [
							"2 / 1",
							"1 / 1",
							"9 / 16"
						].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: value }, value))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Look", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: filter,
						onChange: (event) => {
							invalidate();
							setFilter(event.target.value);
						},
						children: [
							"Original",
							"Mono",
							"Warm"
						].map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: value }, value))
					})] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: "preview",
				alt: picture,
				src: asset(art ? "badges.jpg" : "og.jpg"),
				style: {
					aspectRatio: ratio,
					filter: filter === "Mono" ? "grayscale(1)" : filter === "Warm" ? "sepia(.6)" : "none"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				picture,
				" · ",
				art ? "1536 × 1024" : "1774 × 887",
				" · ",
				filter,
				" · crop ",
				ratio
			] })
		] });
		case 2: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "row",
				children: [
					"Video",
					"Audio",
					"Music"
				].map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "chip",
					"aria-pressed": media === index,
					onClick: () => {
						invalidate();
						setMedia(index);
					},
					children: label
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: job }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				scenes[scene],
				" ·",
				" ",
				media === 1 ? `${person.name} reads softly, “${line}”` : briefs[media]
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "primary",
				disabled: queue.length >= 5,
				onClick: () => setQueue((prev) => [...prev.slice(-4), `${job} · ${scenes[scene]}`]),
				children: queue.length >= 5 ? "Sample queue is full" : "Add to sample queue"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"aria-live": "polite",
				children: "Simulation only · No rendering"
			}),
			queue.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "queue",
				children: queue.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-label": `Remove ${item}`,
					onClick: () => setQueue((prev) => prev.filter((_, itemIndex) => itemIndex !== index)),
					children: [item, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Remove" })]
				}) }, `${item}-${index}`))
			})
		] });
		case 3: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Search this page’s feature index", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "search",
				value: query,
				placeholder: "Try lorebooks or image",
				onChange: (event) => setQuery(event.target.value)
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"aria-live": "polite",
				children: [
					matches.length,
					" ",
					matches.length === 1 ? "section" : "sections",
					" found. This is not the desktop manual."
				]
			}),
			matches.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: group.title }),
				group.detail,
				" ",
				group.tools.join(" · ")
			] }, group.title))
		] });
		case 4: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Character", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: role,
					onChange: (event) => {
						invalidate();
						setRole(Number(event.target.value));
					},
					children: cast.map((personOption, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: index,
						children: personOption.name
					}, personOption.name))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["RP scene", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					value: scene,
					onChange: (event) => {
						invalidate();
						setScene(Number(event.target.value));
					},
					children: scenes.map((name, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: index,
						children: name
					}, name))
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
				person.name,
				" · ",
				person.role
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "reply",
				children: [
					"“",
					line,
					"”"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Scene and character also feed the voiceover in Motion & sound." })
		] });
		case 5: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Build a scene from your current selections. Changing them above starts this preview over." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "queue",
				children: [
					`${scenes[scene]} · ${person.name}`,
					`${picture} · ${filter} · ${ratio}`,
					job
				].map((value, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					index < step ? "Done" : "Waiting",
					" · ",
					value
				] }) }, value))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "primary",
				onClick: () => setStep((value) => (value + 1) % 4),
				children: step === 3 ? "Restart preview" : "Run next step"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"aria-live": "polite",
				children: [Math.min(step, 3), "/3 simulated steps complete"]
			})
		] });
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Workspace appearance" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "chip",
				"aria-pressed": dark,
				onClick: () => theme(!dark),
				children: [
					"Switch to ",
					dark ? "light" : "dark",
					" theme"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Provider disconnected · No API key" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				saved.length,
				" saved prompts · ",
				queue.length,
				" queued examples · This tab only"
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Browser storage from older versions of this page is left untouched and is not read." })
		] });
	}
}
function HomePage() {
	const [area, setArea] = (0, import_react.useState)(0);
	const [session, setSession] = (0, import_react.useState)(0);
	const [dark, setDark] = (0, import_react.useState)(false);
	function open(index) {
		setArea(index);
		showDemo();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "forge",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				"aria-label": "Page",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "brand",
						href: "#top",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							width: "36",
							height: "36",
							src: asset("favicon.svg"),
							alt: ""
						}), "Venice Forge"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#features",
						children: "Features"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#demo",
						children: "Demo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: studioHref(),
						children: "Media studio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#access",
						children: "API & pricing"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "outline",
						href: repo,
						rel: "noreferrer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, { size: 17 }),
							"GitHub ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 15 })
						]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "hero",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
								size: 15,
								fill: "currentColor"
							}), " Local-first desktop studio"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
								"One studio for",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "every idea." })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Write, research and create images, video and sound in one workspace for the Venice API." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "primary",
									href: studioHref(),
									children: ["Open media studio ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 18 })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "#demo",
									children: "Try the sample ↓"
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: asset("og.jpg"),
							alt: "Pink-haired creator at a Venice Forge workstation overlooking the canals at dusk"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { children: [
							"Venice Forge ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "✦" }),
							" Desktop edition"
						] })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "demo",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Inside the studio" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Offline demo · Sample data" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: dark ? "studio dark" : "studio",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
								"aria-label": "Studio areas",
								children: groups.map(({ icon: Icon, title }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": area === index,
									onClick: () => setArea(index),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 17 }), title]
								}, title))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel",
								"aria-label": groups[area].title,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: groups[area].title }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setSession((value) => value + 1);
											setDark(false);
											setArea(0);
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 15 }), "Reset demo"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Demo, {
									area,
									dark,
									theme: setDark
								}, session)]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "features",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Desktop features" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From first draft to final cut" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "These names match the Electron app. The studio above runs a local sample of each area. It does not call a model." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid",
								children: groups.map(({ title, icon: Icon, detail, tools }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: detail }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: [tools.length, " tools"] }), tools.join(" · ")] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => open(index),
										children: [
											"Try ",
											title,
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 16 })
										]
									})
								] }, title))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "access",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Access & pricing" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "split",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "This demo" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Scripted replies and bundled artwork. Reset or reload and the tab forgets them." })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Desktop beta" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The Electron app keeps its workspace on your machine and uses the providers you add." })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Media studio" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your Venice key stays in this tab. This site forwards requests and does not store the key." })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "What you pay" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Forge does not sell a plan. Live generation is billed by Venice at their current rates." })] })
								]
							}),
							faqs.map(([question, answer]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: question }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: answer })] }, question)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "primary",
										href: "https://docs.venice.ai/pricing",
										rel: "noreferrer",
										children: "API rates ↗"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://venice.ai/pricing",
										rel: "noreferrer",
										children: "Venice plans ↗"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: repo,
										rel: "noreferrer",
										children: "Source & setup ↗"
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [
				"Venice Forge · Unofficial desktop client",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "https://discord.gg/askvenice",
					rel: "noreferrer",
					children: "Venice Discord ↗"
				})
			] })
		]
	});
}
var SplitComponent = HomePage;
export { SplitComponent as component };
