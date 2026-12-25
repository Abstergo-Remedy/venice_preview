import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import "./router-CPCEvRsG.mjs";
// node_modules/.nitro/vite/services/ssr/assets/studio-BoKGuNDK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VENICE_API_BASE = "https://api.venice.ai/api/v1";
var LOCAL_PROXY_BASE = "/api/venice";
var DEFAULT_API_BASE = LOCAL_PROXY_BASE;
var MAX_IMAGE_BYTES = 26214400;
var MAX_INLINE_VIDEO_BYTES = 25165824;
var MAX_REFERENCE_AUDIO_BYTES = 0xf00000;
var MAX_VIDEO_JSON_BYTES = 36700160;
var EDIT_MIN_PIXELS = 65536;
var EDIT_MAX_PIXELS = 33177600;
var UPSCALE_MAX_OUTPUT_PIXELS = 16777216;
var VIDEO_POLL_MS = 5e3;
var VIDEO_MAX_POLLS = 240;
var VIDEO_TRANSIENT_RETRY_STATUSES = /* @__PURE__ */ new Set([
	429,
	500,
	502,
	503,
	504
]);
function resolveProxyBase() {
	if (typeof window === "undefined") return LOCAL_PROXY_BASE;
	const host = window.location.hostname.toLowerCase();
	const preview = host === "preview.grok.genai.mil" || host === "preview.grok.mil" || host === "preview.grokgsac.com";
	const match = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i.exec(window.location.pathname);
	return `${preview && match ? match[0] : ""}${LOCAL_PROXY_BASE}`;
}
function resolveShareBase() {
	return resolveProxyBase().replace(/\/api\/venice$/, "/api/venice-share");
}
var MODES = [
	["generate", "Image"],
	["edit", "Edit"],
	["multi-edit", "Multi-edit"],
	["upscale", "Upscale"],
	["background-remove", "Remove BG"],
	["inspect", "Inspect"],
	["video-text", "Text → Video"],
	["video-image", "Image → Video"],
	["video-reference", "Video Remix"],
	["video-upscale", "Video Upscale"]
];
var IMAGE_MODES = [
	"generate",
	"edit",
	"multi-edit",
	"upscale",
	"background-remove",
	"inspect"
];
var VIDEO_MODES = [
	"video-text",
	"video-image",
	"video-reference",
	"video-upscale"
];
var FALLBACK_MODELS = [
	{
		id: "venice-sd35",
		type: "image",
		model_spec: {
			name: "Venice SD35",
			privacy: "private",
			description: "Venice image generation model",
			constraints: {
				promptCharacterLimit: 7500,
				widthHeightDivisor: 8
			}
		}
	},
	{
		id: "qwen-image-2",
		type: "image",
		model_spec: {
			name: "Qwen Image 2",
			privacy: "anonymized",
			description: "Aspect-ratio image generation model",
			constraints: {
				promptCharacterLimit: 7500,
				aspectRatios: [
					"1:1",
					"16:9",
					"9:16",
					"4:3",
					"3:4"
				]
			}
		}
	},
	{
		id: "gpt-image-2",
		type: "image",
		model_spec: {
			name: "GPT Image 2",
			privacy: "anonymized",
			description: "Resolution-tier image generation model",
			constraints: {
				promptCharacterLimit: 7500,
				aspectRatios: [
					"1:1",
					"16:9",
					"9:16",
					"4:3",
					"3:4"
				],
				resolutions: [
					"1K",
					"2K",
					"4K"
				],
				defaultResolution: "1K",
				qualities: [
					"low",
					"medium",
					"high"
				],
				defaultQuality: "high"
			}
		}
	},
	{
		id: "qwen-edit",
		type: "inpaint",
		model_spec: {
			name: "Qwen Edit",
			privacy: "anonymized",
			description: "Image editing model",
			constraints: {
				promptCharacterLimit: 32768,
				aspectRatios: ["auto"]
			}
		}
	},
	{
		id: "qwen-edit-uncensored",
		type: "inpaint",
		model_spec: {
			name: "Qwen Edit Uncensored",
			privacy: "private",
			description: "Private image editing model",
			constraints: {
				promptCharacterLimit: 32768,
				aspectRatios: ["auto"]
			}
		}
	},
	{
		id: "wan-2.5-preview-text-to-video",
		type: "video",
		model_spec: {
			name: "Wan 2.5 Preview",
			privacy: "anonymized",
			description: "Text-to-video"
		}
	},
	{
		id: "wan-2-7-image-to-video",
		type: "video",
		model_spec: {
			name: "Wan 2.7",
			privacy: "anonymized",
			description: "Image-to-video"
		}
	},
	{
		id: "wan-2.5-preview-image-to-video",
		type: "video",
		model_spec: {
			name: "Wan 2.5 Preview",
			privacy: "anonymized",
			description: "Image-to-video"
		}
	},
	{
		id: "seedance-2-0-reference-to-video-basic",
		type: "video",
		model_spec: {
			name: "Seedance 2.0 R2V",
			privacy: "anonymized",
			description: "Reference, edit, extend, and stitch video workflows"
		}
	},
	{
		id: "seedance-2-5-reference-to-video-basic",
		type: "video",
		model_spec: {
			name: "Seedance 2.5 R2V",
			privacy: "anonymized",
			description: "Reference, edit, extend, and stitch video workflows"
		}
	},
	{
		id: "topaz-video-upscale",
		type: "video",
		model_spec: {
			name: "Topaz Video Upscale",
			privacy: "anonymized",
			description: "1× enhancement, 2× or 4× video upscale"
		}
	}
];
var FALLBACK_STYLES = [
	"3D Model",
	"Analog Film",
	"Anime",
	"Cinematic",
	"Comic Book"
];
var COMMON_ASPECTS = [
	"1:1",
	"16:9",
	"9:16",
	"4:3",
	"3:4",
	"3:2",
	"2:3",
	"4:5",
	"5:4",
	"21:9"
];
var VIDEO_ASPECTS = [
	"",
	"16:9",
	"9:16",
	"1:1",
	"4:3",
	"3:4",
	"21:9",
	"adaptive",
	"auto"
];
var VIDEO_RESOLUTIONS = [
	"",
	"480p",
	"720p",
	"1080p",
	"4k"
];
var VIDEO_DURATIONS = [
	"4s",
	"5s",
	"6s",
	"8s",
	"10s",
	"12s",
	"15s",
	"20s",
	"30s"
];
var KNOWN_VIDEO_PROFILES = {
	"wan-2.5-preview-image-to-video": {
		durations: ["5s", "10s"],
		resolutions: [
			"480p",
			"720p",
			"1080p"
		],
		aspects: [],
		supportsAudio: false
	},
	"wan-2.6-image-to-video": {
		durations: [
			"5s",
			"10s",
			"15s"
		],
		resolutions: ["720p", "1080p"],
		aspects: [],
		supportsAudio: true
	},
	"wan-2.6-flash-image-to-video": {
		durations: [
			"5s",
			"10s",
			"15s"
		],
		resolutions: ["720p", "1080p"],
		aspects: [],
		supportsAudio: false
	},
	"wan-2-7-image-to-video": {
		durations: [
			"5s",
			"10s",
			"15s"
		],
		resolutions: ["720p", "1080p"],
		aspects: [],
		supportsAudio: false
	},
	"kling-v3-pro-image-to-video": {
		durations: [
			"3s",
			"4s",
			"5s",
			"6s",
			"7s",
			"8s",
			"9s",
			"10s",
			"11s",
			"12s",
			"13s",
			"14s",
			"15s"
		],
		resolutions: [],
		aspects: [],
		supportsAudio: false
	},
	"kling-v3-standard-image-to-video": {
		durations: [
			"3s",
			"4s",
			"5s",
			"6s",
			"7s",
			"8s",
			"9s",
			"10s",
			"11s",
			"12s",
			"13s",
			"14s",
			"15s"
		],
		resolutions: [],
		aspects: [],
		supportsAudio: false
	}
};
var IMAGE_PRESETS = [
	["Cinematic", "cinematic framing, deliberate composition, volumetric lighting, realistic materials, sophisticated color grading, high detail"],
	["Anime", "high-end anime key visual, precise line art, expressive character design, polished lighting, detailed environment"],
	["Venice Noir", "dark Venetian architecture, black marble, subtle red-orange highlights, wet reflective stone, luxury gothic atmosphere"],
	["Product", "premium commercial product photography, controlled reflections, clean composition, detailed materials, studio lighting"]
];
var VIDEO_PRESETS = [
	["Cinematic", "slow cinematic camera movement, natural motion, coherent lighting, realistic temporal consistency"],
	["Handheld", "subtle handheld camera movement, documentary realism, natural motion blur"],
	["Product", "premium commercial product film, controlled camera move, crisp material detail, studio-grade lighting"],
	["Anime", "high-end anime animation, expressive motion, clean line consistency, cinematic compositing"]
];
var SEEDANCE_WORKFLOW_PRESETS = {
	reference: "Refer to <Subject 1> in <Image 1> and the visual language in <Video 1> to generate a new coherent shot.",
	edit: "Strictly edit <Video 1>, preserving its timing and camera work while changing the requested subject, object, style, or environment.",
	extend: "Extend <Video 1>, continuing the motion, camera trajectory, lighting, and scene naturally beyond the source clip.",
	stitch: "<Video 1> followed naturally by <Video 2>, creating a coherent transition while preserving subject and scene continuity."
};
var arr = (value, fallback = []) => Array.isArray(value) && value.length ? value.map(String) : fallback;
var modelSpec = (model) => model?.model_spec || {};
var constraints = (model) => modelSpec(model).constraints || {};
var modelName = (model) => modelSpec(model).name || model?.name || model?.id || "Unknown model";
var modelDescription = (model) => modelSpec(model).description || inferVideoDescription(model?.id) || "No model description provided.";
var normalizeApiBase = (value) => String(value || "").trim().replace(/\/+$/, "");
var promptLimitFor = (model, fallback) => Number(constraints(model).promptCharacterLimit) > 0 ? Number(constraints(model).promptCharacterLimit) : fallback;
var sleep = (ms, signal) => new Promise((resolve, reject) => {
	const timer = setTimeout(resolve, ms);
	if (signal) signal.addEventListener("abort", () => {
		clearTimeout(timer);
		reject(new DOMException("Aborted", "AbortError"));
	}, { once: true });
});
function inferVideoDescription(id = "") {
	if (id.includes("text-to-video")) return "Text-to-video generation";
	if (id.includes("image-to-video")) return "Image-to-video generation";
	if (id.includes("reference-to-video")) return "Reference-to-video / remix workflow";
	if (id.includes("video-to-video")) return "Video-to-video edit workflow";
	if (id === "topaz-video-upscale") return "Video enhancement and upscaling";
	return id ? "Venice video model" : "";
}
function sizingModeFor(model) {
	const c = constraints(model);
	if (arr(c.resolutions).length) return "resolution";
	if (arr(c.aspectRatios).length) return "aspect";
	return "pixels";
}
function clampDimension(value, divisor = 1) {
	const n = Number(value) || 1024;
	const d = Math.max(1, Number(divisor) || 1);
	return Math.max(d, Math.min(1280, Math.round(n / d) * d));
}
function formatBytes(bytes) {
	if (!Number.isFinite(bytes)) return "";
	return bytes < 1048576 ? `${Math.round(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function formatDuration(seconds) {
	if (!Number.isFinite(seconds)) return "";
	if (seconds < 60) return `${seconds.toFixed(1)}s`;
	return `${Math.floor(seconds / 60)}m ${Math.round(seconds % 60)}s`;
}
function formatPrice(value) {
	const number = Number(value);
	if (!Number.isFinite(number)) return null;
	return number < .01 ? `$${number.toFixed(4)}` : `$${number.toFixed(2)}`;
}
function splitLines(value) {
	return String(value || "").split(/\r?\n|,/).map((item) => item.trim()).filter(Boolean);
}
function readFileAsDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result);
		reader.onerror = () => reject(reader.error || /* @__PURE__ */ new Error("Unable to read file."));
		reader.readAsDataURL(file);
	});
}
function imageDimensions(dataUrl) {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.onload = () => resolve({
			width: image.naturalWidth,
			height: image.naturalHeight
		});
		image.onerror = () => reject(/* @__PURE__ */ new Error("Unable to decode image dimensions."));
		image.src = dataUrl;
	});
}
function mediaMetadata(dataUrl, kind) {
	return new Promise((resolve) => {
		const element = document.createElement(kind === "audio" ? "audio" : "video");
		element.preload = "metadata";
		element.onloadedmetadata = () => resolve({
			duration: Number.isFinite(element.duration) ? element.duration : null,
			width: kind === "video" ? element.videoWidth : null,
			height: kind === "video" ? element.videoHeight : null
		});
		element.onerror = () => resolve({
			duration: null,
			width: null,
			height: null
		});
		element.src = dataUrl;
	});
}
async function normalizeImageForVideo(asset) {
	if (!asset?.dataUrl) throw new Error("No local image is available to normalize for video.");
	const image = new Image();
	await new Promise((resolve, reject) => {
		image.onload = resolve;
		image.onerror = () => reject(/* @__PURE__ */ new Error("Unable to decode the image for video normalization."));
		image.src = asset.dataUrl;
	});
	const sourceWidth = image.naturalWidth || asset.width || 1;
	const sourceHeight = image.naturalHeight || asset.height || 1;
	const maxSide = 2048;
	const minSide = 512;
	const downscale = Math.min(1, maxSide / Math.max(sourceWidth, sourceHeight));
	const upscale = Math.max(1, minSide / Math.min(sourceWidth, sourceHeight));
	const scale = downscale < 1 ? downscale : Math.min(upscale, maxSide / Math.max(sourceWidth, sourceHeight));
	const width = Math.max(2, Math.round(sourceWidth * scale / 2) * 2);
	const height = Math.max(2, Math.round(sourceHeight * scale / 2) * 2);
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d", { alpha: false });
	if (!ctx) throw new Error("Unable to create an image normalization canvas.");
	ctx.fillStyle = "#ffffff";
	ctx.fillRect(0, 0, width, height);
	ctx.drawImage(image, 0, 0, width, height);
	const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .92));
	if (!blob) throw new Error("Unable to encode the image as provider-safe JPEG.");
	return {
		dataUrl: await readFileAsDataUrl(blob),
		width,
		height,
		size: blob.size,
		type: "image/jpeg"
	};
}
async function fileToImageAsset(file) {
	if (!file) throw new Error("No file selected.");
	if (!file.type.startsWith("image/")) throw new Error(`${file.name} is not an image file.`);
	if (file.size >= MAX_IMAGE_BYTES) throw new Error(`${file.name} exceeds the Venice 25 MB image-input limit.`);
	const preview = await readFileAsDataUrl(file);
	const { width, height } = await imageDimensions(preview);
	return {
		id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`,
		name: file.name,
		type: file.type,
		size: file.size,
		width,
		height,
		pixels: width * height,
		preview,
		dataUrl: preview,
		base64: String(preview).split(",")[1] || ""
	};
}
async function fileToMediaAsset(file, kind) {
	if (!file) throw new Error("No file selected.");
	if (!file.type.startsWith(`${kind}/`)) throw new Error(`${file.name} is not a ${kind} file.`);
	const maxBytes = kind === "video" ? MAX_INLINE_VIDEO_BYTES : MAX_REFERENCE_AUDIO_BYTES;
	if (file.size > maxBytes) {
		const hint = kind === "video" ? "24 MB inline-browser limit; use an HTTPS URL for larger clips (Venice supports up to 50 MB reference clips)." : "15 MB Venice reference-audio limit.";
		throw new Error(`${file.name} exceeds the ${hint}`);
	}
	const dataUrl = await readFileAsDataUrl(file);
	const metadata = await mediaMetadata(dataUrl, kind);
	return {
		id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`,
		name: file.name,
		type: file.type,
		size: file.size,
		dataUrl,
		preview: dataUrl,
		...metadata
	};
}
function validateEditAsset(asset) {
	if (!asset) throw new Error("Choose an input image first.");
	if (asset.pixels < EDIT_MIN_PIXELS) throw new Error(`${asset.name} is too small for editing (${asset.width}×${asset.height}).`);
	if (asset.pixels > EDIT_MAX_PIXELS) throw new Error(`${asset.name} exceeds the image-edit pixel limit (${asset.width}×${asset.height}).`);
}
async function parseApiError(response) {
	const text = await response.text();
	if (!text) return `${response.status} ${response.statusText}`;
	try {
		const json = JSON.parse(text);
		return json?.error?.message || json?.error || json?.message || JSON.stringify(json, null, 2);
	} catch {
		return text;
	}
}
function enhancedPrompt(response) {
	const value = response.headers.get("x-venice-enhanced-prompt");
	if (!value) return null;
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}
function scrubDataUrl(value) {
	const text = String(value || "");
	if (!text.startsWith("data:")) return value;
	const comma = text.indexOf(",");
	return `[${comma >= 0 ? text.slice(0, comma) : text.slice(0, 80)}; payload omitted: ${text.length} chars]`;
}
function sanitizedRequest(request) {
	const clone = typeof structuredClone === "function" ? structuredClone(request) : JSON.parse(JSON.stringify(request));
	[
		"image",
		"image_url",
		"video_url",
		"audio_url"
	].forEach((key) => {
		if (clone[key] && String(clone[key]).startsWith("data:")) clone[key] = scrubDataUrl(clone[key]);
		if (key === "image" && clone[key] && !String(clone[key]).startsWith("data:")) clone[key] = `[base64 omitted: ${String(clone[key]).length} chars]`;
	});
	if (Array.isArray(clone.images)) clone.images = clone.images.map((item) => `[base64 omitted: ${String(item).length} chars]`);
	[
		"reference_image_urls",
		"reference_video_urls",
		"reference_audio_urls"
	].forEach((key) => {
		if (Array.isArray(clone[key])) clone[key] = clone[key].map(scrubDataUrl);
	});
	return clone;
}
function jsonBodyBytes(value) {
	return new Blob([JSON.stringify(value)]).size;
}
function looksLikeMp4(buffer) {
	const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer || /* @__PURE__ */ new ArrayBuffer(0));
	const limit = Math.min(bytes.length - 3, 64);
	for (let index = 0; index < limit; index += 1) if (bytes[index] === 102 && bytes[index + 1] === 116 && bytes[index + 2] === 121 && bytes[index + 3] === 112) return true;
	return false;
}
function normalizeVideoStatus(data) {
	const value = data?.status ?? data?.state ?? data?.data?.status ?? data?.data?.state ?? data?.result?.status ?? data?.result?.state;
	return String(value || "PROCESSING").toUpperCase();
}
function extractVideoUrl(data, fallback = null) {
	return data?.download_url || data?.downloadUrl || data?.video_url || data?.videoUrl || data?.output_url || data?.outputUrl || data?.url || data?.data?.download_url || data?.data?.video_url || data?.data?.output_url || data?.data?.url || data?.result?.download_url || data?.result?.video_url || data?.result?.output_url || data?.result?.url || fallback || null;
}
function videoFamily(model) {
	const id = model?.id || "";
	if (id === "topaz-video-upscale") return "upscale";
	if (id.includes("text-to-video") || id.endsWith("-text")) return "text";
	if (id.includes("image-to-video") || id.includes("first-last-frame")) return "image";
	if (id.includes("reference-to-video")) return "reference";
	if (id.includes("video-to-video") || id.includes("transition") || id.includes("motion-control")) return "remix";
	return "other";
}
function optionList(value) {
	if (Array.isArray(value)) return value.map(String).filter(Boolean);
	if (!value || typeof value !== "object") return [];
	for (const key of [
		"options",
		"values",
		"allowed",
		"enum"
	]) if (Array.isArray(value[key])) return value[key].map(String).filter(Boolean);
	return [];
}
function firstOptionList(source, keys) {
	for (const key of keys) {
		const values = optionList(source?.[key]);
		if (values.length) return values;
	}
	return [];
}
function normalizeVideoDuration(value) {
	const text = String(value ?? "").trim();
	if (!text) return "";
	if (/^\d+(?:\.\d+)?s$/i.test(text)) return text.toLowerCase();
	if (/^\d+(?:\.\d+)?$/.test(text)) return `${text}s`;
	return text;
}
function videoRequestProfile(model) {
	const spec = modelSpec(model);
	const c = constraints(model);
	const caps = spec.capabilities || {};
	const id = model?.id || "";
	const family = videoFamily(model);
	const known = KNOWN_VIDEO_PROFILES[id] || {};
	const liveDurations = firstOptionList(c, [
		"durations",
		"duration",
		"supportedDurations",
		"videoDurations"
	]).map(normalizeVideoDuration);
	const liveResolutions = firstOptionList(c, [
		"resolutions",
		"resolution",
		"supportedResolutions",
		"videoResolutions"
	]);
	const liveAspects = firstOptionList(c, [
		"aspectRatios",
		"aspect_ratios",
		"aspectRatio",
		"supportedAspectRatios"
	]);
	const durations = liveDurations.length ? liveDurations : known.durations || [];
	const resolutions = liveResolutions.length ? liveResolutions : known.resolutions || [];
	const aspects = liveAspects.length ? liveAspects : known.aspects || [];
	const advertisedAudio = [
		c.supportsAudioConfig,
		spec.supportsAudioConfig,
		caps.supportsAudioConfig
	].find((value) => typeof value === "boolean");
	return {
		family,
		durations,
		resolutions,
		aspects,
		supportsAudio: typeof advertisedAudio === "boolean" ? advertisedAudio : known.supportsAudio,
		supportsNegativePrompt: [
			c.supportsNegativePrompt,
			spec.supportsNegativePrompt,
			caps.supportsNegativePrompt
		].find((value) => typeof value === "boolean"),
		seedanceImage: family === "image" && id.includes("seedance")
	};
}
function supportsListedValue(values, value) {
	return Boolean(value) && Array.isArray(values) && values.includes(String(value));
}
function Field({ label, hint, children }) {
	return import_react.createElement("label", { className: "field" }, import_react.createElement("span", { className: "field-label" }, label, hint ? import_react.createElement("em", null, hint) : null), children);
}
function Toggle({ checked, onChange, label, description }) {
	return import_react.createElement("button", {
		type: "button",
		className: `toggle-row ${checked ? "on" : ""}`,
		onClick: () => onChange(!checked)
	}, import_react.createElement("span", null, import_react.createElement("strong", null, label), description ? import_react.createElement("small", null, description) : null), import_react.createElement("span", { className: "switch" }, import_react.createElement("span", null)));
}
function ImageInput({ value, onChange, multiple = false, max = 1, title }) {
	async function load(event) {
		const files = Array.from(event.target.files || []).slice(0, max);
		event.target.value = "";
		if (!files.length) return;
		try {
			onChange(multiple ? await Promise.all(files.map(fileToImageAsset)) : await fileToImageAsset(files[0]));
		} catch (error) {
			window.dispatchEvent(new CustomEvent("venice-local-error", { detail: error.message }));
		}
	}
	const items = multiple ? value || [] : value ? [value] : [];
	return import_react.createElement("div", null, import_react.createElement("label", { className: "upload-zone" }, import_react.createElement("input", {
		hidden: true,
		type: "file",
		accept: "image/*",
		multiple,
		onChange: load
	}), import_react.createElement("strong", null, title || (multiple ? "Choose images" : "Choose image")), import_react.createElement("small", null, multiple ? `Up to ${max} local images` : "PNG, JPEG, WebP, and other browser-readable formats")), items.length ? import_react.createElement("div", { className: `input-preview-grid ${multiple ? "multi" : ""}` }, items.map((asset, i) => import_react.createElement("div", {
		className: "input-preview",
		key: asset.id
	}, import_react.createElement("img", {
		src: asset.preview,
		alt: asset.name
	}), import_react.createElement("div", null, import_react.createElement("strong", null, multiple ? `${i + 1}. ${asset.name}` : asset.name), import_react.createElement("small", null, asset.width, "×", asset.height, " · ", formatBytes(asset.size)))))) : null);
}
function MediaInput({ value, onChange, kind = "video", multiple = false, max = 1, title }) {
	async function load(event) {
		const files = Array.from(event.target.files || []).slice(0, max);
		event.target.value = "";
		if (!files.length) return;
		try {
			onChange(multiple ? await Promise.all(files.map((file) => fileToMediaAsset(file, kind))) : await fileToMediaAsset(files[0], kind));
		} catch (error) {
			window.dispatchEvent(new CustomEvent("venice-local-error", { detail: error.message }));
		}
	}
	const items = multiple ? value || [] : value ? [value] : [];
	return import_react.createElement("div", null, import_react.createElement("label", { className: "upload-zone" }, import_react.createElement("input", {
		hidden: true,
		type: "file",
		accept: `${kind}/*`,
		multiple,
		onChange: load
	}), import_react.createElement("strong", null, title || `Choose ${kind}${multiple ? " files" : ""}`), import_react.createElement("small", null, kind === "video" ? "MP4 / MOV / WebM · local inline clips ≤24 MB" : "Reference audio · local clips ≤15 MB")), items.length ? import_react.createElement("div", { className: `media-file-list ${multiple ? "multi" : ""}` }, items.map((asset, index) => import_react.createElement("div", {
		className: "media-file-row",
		key: asset.id
	}, import_react.createElement("div", { className: `media-kind ${kind}` }, kind === "video" ? "▶" : "♪"), import_react.createElement("div", null, import_react.createElement("strong", null, multiple ? `${index + 1}. ${asset.name}` : asset.name), import_react.createElement("small", null, asset.width && asset.height ? `${asset.width}×${asset.height} · ` : "", asset.duration ? `${formatDuration(asset.duration)} · ` : "", formatBytes(asset.size)))))) : null);
}
function ModelCard({ model }) {
	if (!model) return null;
	return import_react.createElement("div", { className: "model-card" }, import_react.createElement("header", null, import_react.createElement("strong", null, modelName(model)), import_react.createElement("span", { className: `badge ${modelSpec(model).privacy === "private" ? "private" : ""}` }, modelSpec(model).privacy || "unknown privacy")), import_react.createElement("p", null, modelDescription(model)), modelSpec(model).deprecation?.removesAt ? import_react.createElement("p", { className: "warning-text" }, "Deprecates ", new Date(modelSpec(model).deprecation.removesAt).toLocaleDateString()) : null);
}
var RuntimeErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.state = { error: null };
	}
	static getDerivedStateFromError(error) {
		return { error };
	}
	componentDidCatch(error, info) {
		console.error("Venice Media Studio render error", error, info);
	}
	render() {
		if (this.state.error) {
			const detail = this.state.error.stack || this.state.error.message || String(this.state.error);
			return import_react.createElement("main", { style: {
				minHeight: "100vh",
				background: "#080808",
				color: "#f2f0ea",
				padding: 32
			} }, import_react.createElement("h1", { style: { fontSize: 18 } }, "Venice Media Studio render error"), import_react.createElement("p", { style: {
				maxWidth: 760,
				color: "#aaa",
				lineHeight: 1.55
			} }, "The interface crashed while rendering. The exception is shown instead of a blank page."), import_react.createElement("pre", { style: {
				maxWidth: 1e3,
				whiteSpace: "pre-wrap",
				overflowWrap: "anywhere",
				background: "#111",
				border: "1px solid #333",
				borderRadius: 10,
				padding: 16,
				color: "#e5a58b"
			} }, detail));
		}
		return this.props.children;
	}
};
function MediaStudio() {
	return import_react.createElement(RuntimeErrorBoundary, null, import_react.createElement(App));
}
function App() {
	const [apiBase, setApiBase] = (0, import_react.useState)(DEFAULT_API_BASE);
	const [apiKey, setApiKey] = (0, import_react.useState)("");
	const [showKey, setShowKey] = (0, import_react.useState)(false);
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	const [connected, setConnected] = (0, import_react.useState)(false);
	const [loadingCatalog, setLoadingCatalog] = (0, import_react.useState)(false);
	const [catalog, setCatalog] = (0, import_react.useState)(FALLBACK_MODELS);
	const [styles, setStyles] = (0, import_react.useState)(FALLBACK_STYLES);
	const [mode, setMode] = (0, import_react.useState)("generate");
	const [imageModelId, setImageModelId] = (0, import_react.useState)("venice-sd35");
	const [editModelId, setEditModelId] = (0, import_react.useState)("qwen-edit");
	const [prompt, setPrompt] = (0, import_react.useState)("A quiet desk overlooking a canal at dusk, black stone, warm window light, cinematic still, no text");
	const [negativePrompt, setNegativePrompt] = (0, import_react.useState)("low resolution, blurry, distorted anatomy, duplicate subjects, text, watermark");
	const [stylePreset, setStylePreset] = (0, import_react.useState)("");
	const [format, setFormat] = (0, import_react.useState)("webp");
	const [variants, setVariants] = (0, import_react.useState)(1);
	const [safeMode, setSafeMode] = (0, import_react.useState)(false);
	const [hideWatermark, setHideWatermark] = (0, import_react.useState)(false);
	const [embedExif, setEmbedExif] = (0, import_react.useState)(false);
	const [enhancePrompt, setEnhancePrompt] = (0, import_react.useState)(false);
	const [disableOptimizationThinking, setDisableOptimizationThinking] = (0, import_react.useState)(false);
	const [enableWebSearch, setEnableWebSearch] = (0, import_react.useState)(false);
	const [seed, setSeed] = (0, import_react.useState)("");
	const [cfgScale, setCfgScale] = (0, import_react.useState)("");
	const [width, setWidth] = (0, import_react.useState)(1024);
	const [height, setHeight] = (0, import_react.useState)(1024);
	const [aspectRatio, setAspectRatio] = (0, import_react.useState)("1:1");
	const [resolution, setResolution] = (0, import_react.useState)("1K");
	const [quality, setQuality] = (0, import_react.useState)("high");
	const [singleInput, setSingleInput] = (0, import_react.useState)(null);
	const [multiInputs, setMultiInputs] = (0, import_react.useState)([]);
	const [backgroundUrl, setBackgroundUrl] = (0, import_react.useState)("");
	const [upscaleScale, setUpscaleScale] = (0, import_react.useState)(2);
	const [upscaleCreativity, setUpscaleCreativity] = (0, import_react.useState)(.01);
	const [editOutputFormat, setEditOutputFormat] = (0, import_react.useState)("png");
	const [videoModelIds, setVideoModelIds] = (0, import_react.useState)({
		text: "wan-2.5-preview-text-to-video",
		image: "wan-2-7-image-to-video",
		reference: "seedance-2-5-reference-to-video-basic",
		upscale: "topaz-video-upscale"
	});
	const [videoPrompt, setVideoPrompt] = (0, import_react.useState)("A slow tracking shot along a rain-dark canal, warm windows, natural motion, no text");
	const [videoNegativePrompt, setVideoNegativePrompt] = (0, import_react.useState)("flicker, temporal artifacts, warped anatomy, text, watermark");
	const [videoDuration, setVideoDuration] = (0, import_react.useState)("5s");
	const [videoResolution, setVideoResolution] = (0, import_react.useState)("720p");
	const [videoAspect, setVideoAspect] = (0, import_react.useState)("16:9");
	const [videoAudio, setVideoAudio] = (0, import_react.useState)("omit");
	const [videoImageInput, setVideoImageInput] = (0, import_react.useState)(null);
	const [videoImageUrl, setVideoImageUrl] = (0, import_react.useState)("");
	const [referenceImages, setReferenceImages] = (0, import_react.useState)([]);
	const [referenceVideos, setReferenceVideos] = (0, import_react.useState)([]);
	const [referenceAudio, setReferenceAudio] = (0, import_react.useState)([]);
	const [referenceImageUrls, setReferenceImageUrls] = (0, import_react.useState)("");
	const [referenceVideoUrls, setReferenceVideoUrls] = (0, import_react.useState)("");
	const [referenceAudioUrls, setReferenceAudioUrls] = (0, import_react.useState)("");
	const [referenceVideoTotalDuration, setReferenceVideoTotalDuration] = (0, import_react.useState)("");
	const [seedanceWorkflow, setSeedanceWorkflow] = (0, import_react.useState)("reference");
	const [videoUpscaleInput, setVideoUpscaleInput] = (0, import_react.useState)(null);
	const [videoUpscaleUrl, setVideoUpscaleUrl] = (0, import_react.useState)("");
	const [videoUpscaleFactor, setVideoUpscaleFactor] = (0, import_react.useState)(2);
	const [videoInputHeight, setVideoInputHeight] = (0, import_react.useState)("");
	const [videoInputDuration, setVideoInputDuration] = (0, import_react.useState)("");
	const [deleteMediaOnCompletion, setDeleteMediaOnCompletion] = (0, import_react.useState)(false);
	const [videoQuote, setVideoQuote] = (0, import_react.useState)(null);
	const [quoting, setQuoting] = (0, import_react.useState)(false);
	const [running, setRunning] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("Connect a Venice API key to load the live image and video model catalog.");
	const [error, setError] = (0, import_react.useState)("");
	const [gallery, setGallery] = (0, import_react.useState)([]);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [selectedIds, setSelectedIds] = (0, import_react.useState)([]);
	const abortRef = (0, import_react.useRef)(null);
	const galleryRef = (0, import_react.useRef)([]);
	const imageModels = (0, import_react.useMemo)(() => catalog.filter((m) => m.type === "image" || m.type === "upscale"), [catalog]);
	const editModels = (0, import_react.useMemo)(() => catalog.filter((m) => m.type === "inpaint"), [catalog]);
	const videoModels = (0, import_react.useMemo)(() => catalog.filter((m) => m.type === "video" || m.type === "video-upscale"), [catalog]);
	const videoTextModels = (0, import_react.useMemo)(() => videoModels.filter((m) => videoFamily(m) === "text"), [videoModels]);
	const videoImageModels = (0, import_react.useMemo)(() => videoModels.filter((m) => videoFamily(m) === "image"), [videoModels]);
	const videoReferenceModels = (0, import_react.useMemo)(() => videoModels.filter((m) => [
		"reference",
		"remix",
		"other"
	].includes(videoFamily(m))), [videoModels]);
	const videoUpscaleModels = (0, import_react.useMemo)(() => videoModels.filter((m) => m.id === "topaz-video-upscale" || m.type === "video-upscale" || videoFamily(m) === "upscale"), [videoModels]);
	const imageModel = (0, import_react.useMemo)(() => imageModels.find((m) => m.id === imageModelId) || imageModels[0], [imageModels, imageModelId]);
	const editModel = (0, import_react.useMemo)(() => editModels.find((m) => m.id === editModelId) || editModels[0], [editModels, editModelId]);
	const currentVideoFamily = mode === "video-text" ? "text" : mode === "video-image" ? "image" : mode === "video-reference" ? "reference" : "upscale";
	const currentVideoModels = mode === "video-text" ? videoTextModels : mode === "video-image" ? videoImageModels : mode === "video-reference" ? videoReferenceModels : videoUpscaleModels;
	const videoModel = (0, import_react.useMemo)(() => currentVideoModels.find((m) => m.id === videoModelIds[currentVideoFamily]) || currentVideoModels[0], [
		currentVideoModels,
		videoModelIds,
		currentVideoFamily
	]);
	videoRequestProfile(videoModel);
	const activeModel = mode === "generate" ? imageModel : ["edit", "multi-edit"].includes(mode) ? editModel : VIDEO_MODES.includes(mode) ? videoModel : null;
	const activeConstraints = constraints(activeModel);
	const sizingMode = sizingModeFor(imageModel);
	const genAspects = arr(constraints(imageModel).aspectRatios, COMMON_ASPECTS);
	const genResolutions = arr(constraints(imageModel).resolutions, [
		"1K",
		"2K",
		"4K"
	]);
	const genQualities = arr(constraints(imageModel).qualities);
	const editAspects = arr(constraints(editModel).aspectRatios, ["auto"]);
	const editResolutions = arr(constraints(editModel).resolutions);
	const editQualities = arr(constraints(editModel).qualities);
	const imagePromptLimit = mode === "generate" ? promptLimitFor(imageModel, 7500) : promptLimitFor(editModel, 32768);
	const selectedResult = gallery.find((item) => item.id === selectedId) || null;
	const isVideoMode = VIDEO_MODES.includes(mode);
	const isEditMode = ["edit", "multi-edit"].includes(mode);
	const localReferenceVideoDuration = referenceVideos.reduce((sum, item) => sum + (Number(item.duration) || 0), 0);
	(0, import_react.useEffect)(() => {
		const handler = (event) => setError(event.detail || "Unable to load local media.");
		window.addEventListener("venice-local-error", handler);
		return () => window.removeEventListener("venice-local-error", handler);
	}, []);
	(0, import_react.useEffect)(() => {
		galleryRef.current = gallery;
	}, [gallery]);
	(0, import_react.useEffect)(() => () => {
		abortRef.current?.abort();
		galleryRef.current.forEach((item) => item.revoke && item.src && URL.revokeObjectURL(item.src));
	}, []);
	(0, import_react.useEffect)(() => {
		if (imageModels.length && !imageModels.some((m) => m.id === imageModelId)) setImageModelId(imageModels[0].id);
	}, [imageModels, imageModelId]);
	(0, import_react.useEffect)(() => {
		if (editModels.length && !editModels.some((m) => m.id === editModelId)) setEditModelId((editModels.find((m) => m.id === "qwen-edit") || editModels[0]).id);
	}, [editModels, editModelId]);
	(0, import_react.useEffect)(() => {
		if (!currentVideoModels.length) return;
		if (!currentVideoModels.some((m) => m.id === videoModelIds[currentVideoFamily])) {
			const preferred = (currentVideoFamily === "image" ? [
				"wan-2-7-image-to-video",
				"kling-v3-pro-image-to-video",
				"wan-2.6-image-to-video",
				"wan-2.5-preview-image-to-video"
			] : currentVideoFamily === "text" ? [
				"wan-2-7-text-to-video",
				"wan-2.6-text-to-video",
				"wan-2.5-preview-text-to-video"
			] : currentVideoFamily === "reference" ? ["seedance-2-5-reference-to-video-basic", "seedance-2-0-reference-to-video-basic"] : ["topaz-video-upscale"]).map((id) => currentVideoModels.find((m) => m.id === id)).find(Boolean) || currentVideoModels[0];
			setVideoModelIds((current) => ({
				...current,
				[currentVideoFamily]: preferred.id
			}));
		}
	}, [
		currentVideoModels,
		currentVideoFamily,
		videoModelIds
	]);
	(0, import_react.useEffect)(() => {
		const c = constraints(imageModel);
		const aspects = arr(c.aspectRatios);
		const resolutions = arr(c.resolutions);
		const qualities = arr(c.qualities);
		if (aspects.length && !aspects.includes(aspectRatio)) setAspectRatio(String(c.defaultAspectRatio || aspects[0]));
		if (resolutions.length && !resolutions.includes(resolution)) setResolution(String(c.defaultResolution || resolutions[0]));
		if (qualities.length && !qualities.includes(quality)) setQuality(String(c.defaultQuality || qualities.at(-1)));
	}, [imageModelId]);
	(0, import_react.useEffect)(() => {
		if (!isEditMode) return;
		const c = constraints(editModel);
		const aspects = arr(c.aspectRatios);
		const resolutions = arr(c.resolutions);
		const qualities = arr(c.qualities);
		if (aspects.length && !aspects.includes(aspectRatio)) setAspectRatio(aspects.includes("auto") ? "auto" : aspects[0]);
		if (resolutions.length && !resolutions.includes(resolution)) setResolution(String(c.defaultResolution || resolutions[0]));
		if (qualities.length && !qualities.includes(quality)) setQuality(String(c.defaultQuality || qualities.at(-1)));
	}, [editModelId, mode]);
	(0, import_react.useEffect)(() => {
		setVideoQuote(null);
	}, [
		mode,
		videoModel?.id,
		videoDuration,
		videoResolution,
		videoAspect,
		videoAudio,
		referenceVideoTotalDuration,
		videoUpscaleFactor,
		videoInputHeight,
		videoInputDuration
	]);
	(0, import_react.useEffect)(() => {
		if (mode === "video-image") {
			setVideoAspect("");
			setVideoResolution("");
			setVideoAudio("omit");
		}
		if (mode === "video-reference" && videoModel?.id?.includes("seedance")) setVideoAspect(seedanceWorkflow === "reference" ? "16:9" : "adaptive");
	}, [
		mode,
		seedanceWorkflow,
		videoModel?.id
	]);
	async function apiFetch(path, options = {}) {
		const key = apiKey.trim();
		if (!key) throw new Error("Enter a Venice API key first.");
		const selected = normalizeApiBase(apiBase);
		const base = selected === LOCAL_PROXY_BASE ? resolveProxyBase() : selected;
		try {
			return await fetch(`${base}${path}`, {
				...options,
				headers: {
					Authorization: `Bearer ${key}`,
					...options.headers || {}
				}
			});
		} catch (caught) {
			if (caught?.name === "AbortError") throw caught;
			throw new Error(`Network request to ${path} failed before Venice returned an HTTP response. The in-app proxy is ${LOCAL_PROXY_BASE}. ${caught?.message || ""}`.trim());
		}
	}
	async function loadCatalog() {
		setError("");
		setLoadingCatalog(true);
		setStatus("Loading Venice image, edit, upscale, and video model catalogs…");
		try {
			const responses = await Promise.all([
				"image",
				"inpaint",
				"upscale",
				"video"
			].map((type) => apiFetch(`/models?type=${type}`)));
			for (const response of responses) if (!response.ok) throw new Error(await parseApiError(response));
			const useful = (await Promise.all(responses.map((response) => response.json()))).flatMap((payload) => Array.isArray(payload?.data) ? payload.data : []);
			const byId = new Map(useful.map((model) => [model.id, model]));
			FALLBACK_MODELS.forEach((model) => {
				if (!byId.has(model.id) && !useful.some((candidate) => candidate.type === model.type)) byId.set(model.id, model);
			});
			const next = [...byId.values()];
			setCatalog(next);
			try {
				const styleResponse = await apiFetch("/image/styles");
				if (styleResponse.ok) {
					const styleJson = await styleResponse.json();
					if (Array.isArray(styleJson?.data) && styleJson.data.length) setStyles(styleJson.data);
				}
			} catch {}
			const counts = {
				image: next.filter((m) => m.type === "image").length,
				inpaint: next.filter((m) => m.type === "inpaint").length,
				video: next.filter((m) => m.type === "video").length
			};
			setConnected(true);
			setSettingsOpen(false);
			setStatus(`Connected · ${counts.image} image · ${counts.inpaint} edit · ${counts.video} video models`);
		} catch (caught) {
			setConnected(false);
			setStatus("Connection failed.");
			setError(caught?.message || "Unable to load Venice catalog.");
		} finally {
			setLoadingCatalog(false);
		}
	}
	function generationRequest() {
		const c = constraints(imageModel);
		const request = {
			model: imageModel?.id,
			prompt: prompt.trim(),
			format,
			variants: Number(variants),
			return_binary: Number(variants) === 1,
			safe_mode: safeMode,
			hide_watermark: hideWatermark,
			embed_exif_metadata: embedExif
		};
		if (negativePrompt.trim()) request.negative_prompt = negativePrompt.trim();
		if (stylePreset) request.style_preset = stylePreset;
		if (enhancePrompt) request.enhance_prompt = true;
		if (disableOptimizationThinking) request.disable_prompt_optimization_thinking = true;
		if (enableWebSearch) request.enable_web_search = true;
		if (seed !== "" && Number.isFinite(Number(seed))) request.seed = Math.max(0, Math.min(999999999, Math.trunc(Number(seed))));
		if (cfgScale !== "" && Number.isFinite(Number(cfgScale))) request.cfg_scale = Number(cfgScale);
		if (sizingMode === "resolution") {
			request.aspect_ratio = aspectRatio;
			request.resolution = resolution;
		} else if (sizingMode === "aspect") request.aspect_ratio = aspectRatio;
		else {
			request.width = clampDimension(width, c.widthHeightDivisor || 1);
			request.height = clampDimension(height, c.widthHeightDivisor || 1);
		}
		if (genQualities.length) request.quality = quality;
		return request;
	}
	function editRequest(multi = false) {
		const c = constraints(editModel);
		const request = {
			prompt: prompt.trim(),
			safe_mode: safeMode,
			enhance_prompt: enhancePrompt,
			output_format: editOutputFormat
		};
		if (multi) {
			request.modelId = editModel?.id;
			request.images = multiInputs.map((asset) => asset.base64);
		} else {
			request.model = editModel?.id;
			request.image = singleInput?.base64;
		}
		if ((multi || c.singleImageAspectRatio !== false) && editAspects.length && aspectRatio) request.aspect_ratio = aspectRatio;
		if (editResolutions.length && resolution) request.resolution = resolution;
		if (editQualities.length && quality) request.quality = quality;
		if (disableOptimizationThinking) request.disable_prompt_optimization_thinking = true;
		return request;
	}
	async function videoQueueRequest() {
		if (!videoModel) throw new Error("No compatible video model is available. Connect to refresh the live catalog.");
		if (mode === "video-upscale") {
			const videoUrl = videoUpscaleInput?.dataUrl || videoUpscaleUrl.trim();
			if (!videoUrl) throw new Error("Choose a local video or provide an HTTPS video URL.");
			return {
				model: videoModel.id,
				video_url: videoUrl,
				upscale_factor: Number(videoUpscaleFactor)
			};
		}
		if (!videoPrompt.trim()) throw new Error("Video prompt cannot be empty.");
		const profile = videoRequestProfile(videoModel);
		const duration = normalizeVideoDuration(videoDuration);
		const request = {
			model: videoModel.id,
			prompt: videoPrompt.trim(),
			duration
		};
		if (profile.durations.length && !profile.durations.includes(duration)) throw new Error(`${videoModel.id} does not advertise ${duration}. Supported durations: ${profile.durations.join(", ")}.`);
		if (mode === "video-image") {
			const remoteImage = videoImageUrl.trim();
			if (!videoImageInput && !remoteImage) throw new Error("Image-to-video requires an input image or public image URL.");
			if (!videoImageInput && !/^https?:\/\//i.test(remoteImage)) throw new Error("Remote image-to-video input must be an http(s) URL.");
			if (profile.seedanceImage && videoImageInput) {
				const ratio = videoImageInput.width / videoImageInput.height;
				if (Math.min(videoImageInput.width, videoImageInput.height) < 300 || ratio <= .4 || ratio >= 2.5) throw new Error(`${videoImageInput.name} does not meet Seedance image-to-video constraints (minimum side 300px; aspect ratio strictly between 0.4 and 2.5).`);
			}
			if (videoImageInput) {
				setStatus(`Preparing ${videoImageInput.name} for ${videoModel.id}…`);
				const normalized = await normalizeImageForVideo(videoImageInput);
				request.image_url = normalized.dataUrl;
				request.__local_image_debug = {
					original_type: videoImageInput.type,
					original_bytes: videoImageInput.size,
					normalized_type: normalized.type,
					normalized_bytes: normalized.size,
					normalized_width: normalized.width,
					normalized_height: normalized.height
				};
			} else request.image_url = remoteImage;
			if (supportsListedValue(profile.resolutions, videoResolution)) request.resolution = videoResolution;
			if (!profile.seedanceImage && supportsListedValue(profile.aspects, videoAspect)) request.aspect_ratio = videoAspect;
			if (profile.supportsAudio === true && videoAudio !== "omit") request.audio = videoAudio === "true";
			if (profile.supportsNegativePrompt === true && videoNegativePrompt.trim()) request.negative_prompt = videoNegativePrompt.trim();
		} else {
			if (videoNegativePrompt.trim() && profile.supportsNegativePrompt !== false) request.negative_prompt = videoNegativePrompt.trim();
			if (videoResolution && (!profile.resolutions.length || profile.resolutions.includes(videoResolution))) request.resolution = videoResolution;
			if (videoAspect && (!profile.aspects.length || profile.aspects.includes(videoAspect))) request.aspect_ratio = videoAspect;
			if (videoAudio !== "omit" && profile.supportsAudio !== false) request.audio = videoAudio === "true";
		}
		if (mode === "video-reference") {
			const imageRefs = [...referenceImages.map((item) => item.dataUrl), ...splitLines(referenceImageUrls)];
			const videoRefs = [...referenceVideos.map((item) => item.dataUrl), ...splitLines(referenceVideoUrls)];
			const audioRefs = [...referenceAudio.map((item) => item.dataUrl), ...splitLines(referenceAudioUrls)];
			if (!imageRefs.length && !videoRefs.length) throw new Error("Reference-to-video requires at least one image or video reference. Audio alone is not sufficient.");
			if (videoModel.id.includes("seedance-2-0")) {
				if (imageRefs.length > 9 || videoRefs.length > 3 || audioRefs.length > 3) throw new Error("Seedance 2.0 supports at most 9 image, 3 video, and 3 audio references.");
				if ((Number(referenceVideoTotalDuration) > 0 ? Number(referenceVideoTotalDuration) : localReferenceVideoDuration) > 15) throw new Error("Seedance 2.0 combined reference-video duration cannot exceed 15 seconds.");
			}
			if (videoModel.id.includes("seedance-2-5")) {
				if (imageRefs.length > 30 || videoRefs.length > 10 || audioRefs.length > 10) throw new Error("Seedance 2.5 supports at most 30 image, 10 video, and 10 audio references.");
				if ((Number(referenceVideoTotalDuration) > 0 ? Number(referenceVideoTotalDuration) : localReferenceVideoDuration) > 30) throw new Error("Seedance 2.5 combined reference-video duration cannot exceed 30 seconds.");
			}
			if (videoModel.id.includes("seedance")) referenceImages.forEach((item) => {
				const ratio = item.width / item.height;
				if (Math.min(item.width, item.height) < 300 || ratio <= .4 || ratio >= 2.5) throw new Error(`${item.name} does not meet Seedance reference-image constraints (minimum side 300px; aspect ratio strictly between 0.4 and 2.5).`);
			});
			if (imageRefs.length) request.reference_image_urls = imageRefs;
			if (videoRefs.length) request.reference_video_urls = videoRefs;
			if (audioRefs.length) request.reference_audio_urls = audioRefs;
		}
		const localDebug = request.__local_image_debug || null;
		delete request.__local_image_debug;
		const size = jsonBodyBytes(request);
		if (size > MAX_VIDEO_JSON_BYTES) throw new Error(`Video queue request is ${formatBytes(size)}; Venice accepts at most 35 MB JSON. Use HTTPS reference URLs instead of inline local media.`);
		if (localDebug) Object.defineProperty(request, "__localImageDebug", {
			value: localDebug,
			enumerable: false,
			configurable: true
		});
		return request;
	}
	function quoteRequest() {
		if (!videoModel) throw new Error("No compatible video model selected.");
		if (mode === "video-upscale") {
			const duration = Number(videoUpscaleInput?.duration || videoInputDuration);
			const inputHeight = Number(videoUpscaleInput?.height || videoInputHeight);
			const request = { model: videoModel.id };
			if (Number.isFinite(duration) && duration > 0) request.duration = String(duration);
			if (Number.isFinite(inputHeight) && inputHeight > 0) request.input_height = inputHeight;
			return request;
		}
		const profile = videoRequestProfile(videoModel);
		const request = {
			model: videoModel.id,
			duration: normalizeVideoDuration(videoDuration)
		};
		if (mode === "video-image") {
			if (supportsListedValue(profile.resolutions, videoResolution)) request.resolution = videoResolution;
			if (!profile.seedanceImage && supportsListedValue(profile.aspects, videoAspect)) request.aspect_ratio = videoAspect;
			if (profile.supportsAudio === true && videoAudio !== "omit") request.audio = videoAudio === "true";
		} else {
			if (videoResolution && (!profile.resolutions.length || profile.resolutions.includes(videoResolution))) request.resolution = videoResolution;
			if (videoAspect && (!profile.aspects.length || profile.aspects.includes(videoAspect))) request.aspect_ratio = videoAspect;
			if (videoAudio !== "omit" && profile.supportsAudio !== false) request.audio = videoAudio === "true";
		}
		if (mode === "video-reference") {
			const explicit = Number(referenceVideoTotalDuration);
			const total = Number.isFinite(explicit) && explicit > 0 ? explicit : localReferenceVideoDuration;
			if (total > 0) request.reference_video_total_duration = total;
		}
		return request;
	}
	function addResults(items, select = true) {
		setGallery((current) => [...items, ...current]);
		if (select && items[0]) setSelectedId(items[0].id);
	}
	function patchResult(id, patch) {
		setGallery((current) => current.map((item) => item.id === id ? {
			...item,
			...patch
		} : item));
	}
	async function runGenerate(signal) {
		const request = generationRequest();
		const response = await apiFetch("/image/generate", {
			method: "POST",
			signal,
			headers: {
				"Content-Type": "application/json",
				Accept: request.return_binary ? "image/*" : "application/json"
			},
			body: JSON.stringify(request)
		});
		if (!response.ok) throw new Error(await parseApiError(response));
		if (request.return_binary) {
			const blob = await response.blob();
			if (!blob.size) throw new Error("Venice returned an empty image body.");
			const mime = blob.type || `image/${format === "jpeg" ? "jpeg" : format}`;
			const src = URL.createObjectURL(blob);
			addResults([{
				id: crypto.randomUUID?.() || `${Date.now()}-0`,
				mediaType: "image",
				src,
				revoke: true,
				operation: "Image generation",
				model: imageModel?.id,
				modelName: modelName(imageModel),
				prompt: prompt.trim(),
				enhancedPrompt: enhancedPrompt(response),
				request: sanitizedRequest(request),
				requestId: response.headers.get("x-request-id"),
				timing: null,
				createdAt: (/* @__PURE__ */ new Date()).toISOString(),
				extension: mime.includes("jpeg") ? "jpg" : mime.includes("webp") ? "webp" : mime.includes("png") ? "png" : format === "jpeg" ? "jpg" : format
			}]);
			setStatus("Generated 1 image.");
			return;
		}
		const data = await response.json();
		if (!Array.isArray(data?.images) || !data.images.length) throw new Error("Venice returned no images.");
		const mime = format === "jpeg" ? "image/jpeg" : `image/${format}`;
		const createdAt = (/* @__PURE__ */ new Date()).toISOString();
		const enhanced = enhancedPrompt(response);
		addResults(data.images.map((base64, index) => ({
			id: crypto.randomUUID?.() || `${Date.now()}-${index}`,
			mediaType: "image",
			src: `data:${mime};base64,${base64}`,
			revoke: false,
			operation: "Image generation",
			model: imageModel?.id,
			modelName: modelName(imageModel),
			prompt: prompt.trim(),
			enhancedPrompt: enhanced,
			request: sanitizedRequest(request),
			requestId: data?.id || response.headers.get("x-request-id"),
			timing: data?.timing || null,
			createdAt,
			extension: format === "jpeg" ? "jpg" : format
		})));
		setStatus(`Generated ${data.images.length} image${data.images.length === 1 ? "" : "s"}.`);
	}
	async function runBinary(path, request, operation, model, signal) {
		const response = await apiFetch(path, {
			method: "POST",
			signal,
			headers: {
				"Content-Type": "application/json",
				Accept: "image/*"
			},
			body: JSON.stringify(request)
		});
		if (!response.ok) throw new Error(await parseApiError(response));
		const blob = await response.blob();
		const src = URL.createObjectURL(blob);
		const mime = blob.type || "image/png";
		addResults([{
			id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`,
			mediaType: "image",
			src,
			revoke: true,
			operation,
			model: model?.id || null,
			modelName: model ? modelName(model) : "Venice fixed endpoint",
			prompt: request.prompt || "",
			enhancedPrompt: enhancedPrompt(response),
			request: sanitizedRequest(request),
			requestId: response.headers.get("x-request-id"),
			timing: null,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			extension: mime.includes("jpeg") ? "jpg" : mime.includes("webp") ? "webp" : "png"
		}]);
		setStatus(`${operation} completed.`);
	}
	async function runInspect(signal) {
		if (!singleInput && !/^https?:\/\//i.test(backgroundUrl.trim())) throw new Error("Choose a local image or provide an http(s) image URL to inspect.");
		const payload = singleInput ? { image: singleInput.base64 } : { image_url: backgroundUrl.trim() };
		const response = await apiFetch("/image/inspect", {
			method: "POST",
			signal,
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			body: JSON.stringify(payload)
		});
		if (!response.ok) throw new Error(await parseApiError(response));
		const data = await response.json();
		const promptText = data?.prompt || data?.description || (typeof data === "string" ? data : JSON.stringify(data, null, 2));
		addResults([{
			id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`,
			mediaType: "text",
			src: null,
			revoke: false,
			operation: "Image Inspection",
			model: null,
			modelName: "Venice inspection endpoint",
			prompt: String(promptText),
			enhancedPrompt: null,
			request: sanitizedRequest(payload),
			requestId: response.headers.get("x-request-id"),
			timing: null,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			extension: "txt",
			queueResponse: data
		}]);
		setStatus("Image inspection complete.");
	}
	async function getVideoQuote() {
		setError("");
		setQuoting(true);
		setVideoQuote(null);
		try {
			const request = quoteRequest();
			const response = await apiFetch("/video/quote", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json"
				},
				body: JSON.stringify(request)
			});
			if (!response.ok) throw new Error(await parseApiError(response));
			const data = await response.json();
			const quote = data?.quote ?? data?.price ?? data?.usd ?? data;
			setVideoQuote({
				value: quote,
				raw: data,
				request: sanitizedRequest(request)
			});
			setStatus(`Video quote loaded${formatPrice(quote) ? ` · ${formatPrice(quote)}` : ""}.`);
		} catch (caught) {
			setError(caught?.message || "Unable to retrieve video quote.");
			setStatus("Video quote failed.");
		} finally {
			setQuoting(false);
		}
	}
	async function videoControlFetch(path, queueId, modelId, signal, extra = {}) {
		if (!modelId) throw new Error(`Cannot call ${path} without the model returned by /video/queue.`);
		return apiFetch(path, {
			method: "POST",
			signal,
			headers: {
				"Content-Type": "application/json",
				Accept: path === "/video/retrieve" ? "video/mp4, application/json" : "application/json"
			},
			body: JSON.stringify({
				model: modelId,
				queue_id: queueId,
				...extra
			})
		});
	}
	async function finalizeVideo(queueId, modelId, signal) {
		try {
			const response = await videoControlFetch("/video/complete", queueId, modelId, signal);
			if (!response.ok) return null;
			return await response.json().catch(() => null);
		} catch {
			return null;
		}
	}
	async function fetchPrivateVideo(downloadUrl, signal) {
		let lastError = null;
		let proxiedUrl = null;
		try {
			const parsed = new URL(downloadUrl);
			if (normalizeApiBase(apiBase) === LOCAL_PROXY_BASE && parsed.hostname === "private-share.venice.ai") proxiedUrl = `${resolveShareBase()}${parsed.pathname}${parsed.search}`;
		} catch {}
		const candidates = proxiedUrl ? [proxiedUrl, downloadUrl] : [downloadUrl];
		for (const candidate of candidates) for (let attempt = 1; attempt <= 3; attempt += 1) {
			try {
				const response = await fetch(candidate, {
					method: "GET",
					signal,
					cache: "no-store"
				});
				if (response.ok) {
					const contentType = (response.headers.get("content-type") || "").toLowerCase();
					const buffer = await response.arrayBuffer();
					if (!buffer.byteLength) throw new Error("Private download returned an empty body.");
					if (!contentType.includes("video/") && !looksLikeMp4(buffer)) {
						const preview = new TextDecoder().decode(buffer.slice(0, 512)).trim();
						throw new Error(`Completed private download did not contain an MP4${preview ? `: ${preview.slice(0, 240)}` : "."}`);
					}
					const blob = new Blob([buffer], { type: contentType.includes("video/") ? contentType.split(";")[0] : "video/mp4" });
					return {
						src: URL.createObjectURL(blob),
						revoke: true,
						remote: false,
						blobSize: blob.size,
						fetched: true,
						viaProxy: candidate === proxiedUrl
					};
				}
				const message = `Private video download failed with HTTP ${response.status}.`;
				if ([404, 410].includes(response.status)) throw new Error(`${message} The pre-signed Venice URL is no longer available.`);
				lastError = new Error(message);
			} catch (caught) {
				if (caught?.name === "AbortError") throw caught;
				lastError = caught;
			}
			if (attempt < 3) await sleep(750 * attempt, signal);
		}
		if (!proxiedUrl && lastError instanceof TypeError) return {
			src: downloadUrl,
			revoke: false,
			remote: true,
			fetched: false,
			warning: "The browser blocked the completed private MP4 download. Keep the in-app proxy selected so playback can be fetched here."
		};
		throw lastError || /* @__PURE__ */ new Error("Unable to download completed private video.");
	}
	async function revokePrivateDownloadUrl(downloadUrl) {
		try {
			const parsed = new URL(downloadUrl);
			const target = parsed.hostname === "private-share.venice.ai" && normalizeApiBase(apiBase) === LOCAL_PROXY_BASE ? `${resolveShareBase()}${parsed.pathname}${parsed.search}` : downloadUrl;
			await fetch(target, { method: "DELETE" });
		} catch {}
	}
	async function pollVideoJob({ queueId, modelId, itemId, signal, privateDownloadUrl }) {
		for (let poll = 1; poll <= VIDEO_MAX_POLLS; poll += 1) {
			await sleep(poll === 1 ? 1e3 : VIDEO_POLL_MS, signal);
			setStatus(`Video queued · polling ${poll}/${VIDEO_MAX_POLLS} · ${queueId.slice(0, 8)}…`);
			const extra = deleteMediaOnCompletion && !privateDownloadUrl ? { delete_media_on_completion: true } : {};
			let response;
			try {
				response = await videoControlFetch("/video/retrieve", queueId, modelId, signal, extra);
			} catch (caught) {
				if (caught?.name === "AbortError") throw caught;
				const retryDelay = Math.min(3e4, 1500 * Math.max(1, poll));
				patchResult(itemId, {
					status: "RETRYING",
					lastPollError: caught?.message || "Network error while polling"
				});
				setStatus(`Video retrieve network error · retrying in ${Math.round(retryDelay / 1e3)}s · ${queueId.slice(0, 8)}…`);
				await sleep(retryDelay, signal);
				continue;
			}
			if (!response.ok) {
				const statusCode = response.status;
				const detail = await parseApiError(response);
				if (VIDEO_TRANSIENT_RETRY_STATUSES.has(statusCode) || statusCode === 404 && poll <= 3) {
					const retryDelay = Math.min(3e4, 1500 * Math.max(1, poll));
					patchResult(itemId, {
						status: "RETRYING",
						lastPollHttpStatus: statusCode,
						lastPollError: detail
					});
					setStatus(`Video retrieve HTTP ${statusCode} · retrying in ${Math.round(retryDelay / 1e3)}s · ${queueId.slice(0, 8)}…`);
					await sleep(retryDelay, signal);
					continue;
				}
				patchResult(itemId, {
					status: statusCode === 422 ? "REJECTED" : "FAILED",
					lastPollHttpStatus: statusCode,
					lastPollError: detail
				});
				throw new Error(`Video retrieve failed (HTTP ${statusCode}) for ${modelId}: ${detail}`);
			}
			const contentType = (response.headers.get("content-type") || "").toLowerCase();
			const buffer = await response.arrayBuffer();
			if (!buffer.byteLength) throw new Error("Venice returned an empty /video/retrieve body.");
			if (looksLikeMp4(buffer)) {
				const blob = new Blob([buffer], { type: "video/mp4" });
				const src = URL.createObjectURL(blob);
				const sizeWarning = blob.size < 1e5 ? `Venice returned a very small MP4 (${formatBytes(blob.size)}). It may be a provider placeholder rather than a generated clip.` : null;
				patchResult(itemId, {
					src,
					revoke: true,
					remote: false,
					status: "COMPLETED",
					extension: "mp4",
					downloadedBytes: blob.size,
					playbackError: null,
					downloadWarning: sizeWarning,
					timing: { executionDuration: response.headers.get("x-execution-duration") },
					completedAt: (/* @__PURE__ */ new Date()).toISOString()
				});
				setSelectedId(itemId);
				setStatus(`Video completed · ${formatBytes(blob.size)} MP4 ready.`);
				return;
			}
			const text = new TextDecoder().decode(buffer).trim();
			let data = null;
			try {
				data = text ? JSON.parse(text) : {};
			} catch {
				throw new Error(`Unexpected /video/retrieve response (${contentType || "no content-type"}, ${formatBytes(buffer.byteLength)}): ${text.slice(0, 300) || "[binary body]"}`);
			}
			const state = normalizeVideoStatus(data);
			const progress = data?.progress ?? data?.data?.progress ?? data?.result?.progress ?? null;
			const executionDuration = data?.execution_duration ?? data?.data?.execution_duration ?? data?.result?.execution_duration;
			const averageExecutionTime = data?.average_execution_time ?? data?.data?.average_execution_time ?? data?.result?.average_execution_time;
			patchResult(itemId, {
				status: state,
				progress,
				timing: executionDuration ? {
					execution_duration: executionDuration,
					average_execution_time: averageExecutionTime
				} : null,
				rawStatus: data
			});
			if ([
				"FAILED",
				"ERROR",
				"CANCELLED",
				"CANCELED",
				"REJECTED"
			].includes(state)) {
				const detail = data?.error?.message || data?.error || data?.message || data?.data?.error?.message || data?.data?.error || data?.result?.error?.message || data?.result?.error;
				throw new Error(detail || `Video job ${state.toLowerCase()}.`);
			}
			if ([
				"COMPLETED",
				"COMPLETE",
				"SUCCEEDED",
				"SUCCESS"
			].includes(state)) {
				const remote = extractVideoUrl(data, privateDownloadUrl);
				if (!remote) {
					if (poll < VIDEO_MAX_POLLS) {
						patchResult(itemId, {
							status: "FINALIZING",
							rawStatus: data
						});
						setStatus(`Video completed server-side · waiting for MP4 delivery · ${queueId.slice(0, 8)}…`);
						continue;
					}
					throw new Error("Video job completed, but Venice returned neither an MP4 body nor a download URL.");
				}
				const downloaded = await fetchPrivateVideo(remote, signal);
				let completion = null;
				if (deleteMediaOnCompletion && downloaded.fetched) {
					await revokePrivateDownloadUrl(remote);
					completion = await finalizeVideo(queueId, modelId, signal);
				}
				patchResult(itemId, {
					src: downloaded.src,
					remote: downloaded.remote,
					revoke: downloaded.revoke,
					status: "COMPLETED",
					extension: "mp4",
					downloadUrl: downloaded.fetched ? null : remote,
					completion,
					downloadWarning: downloaded.warning || (downloaded.blobSize && downloaded.blobSize < 1e5 ? `Venice returned a very small MP4 (${formatBytes(downloaded.blobSize)}).` : null),
					downloadedBytes: downloaded.blobSize || null,
					playbackError: null,
					completedAt: (/* @__PURE__ */ new Date()).toISOString()
				});
				setSelectedId(itemId);
				setStatus(downloaded.warning ? `Video completed · ${downloaded.warning}` : `Video completed · ${formatBytes(downloaded.blobSize || 0)} MP4 ready.`);
				return;
			}
		}
		throw new Error("Video job exceeded the polling limit. The queue ID remains in the result so you can retrieve it later.");
	}
	async function runVideo(signal) {
		const request = await videoQueueRequest();
		const localImageDebug = request.__localImageDebug || null;
		const response = await apiFetch("/video/queue", {
			method: "POST",
			signal,
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			body: JSON.stringify(request)
		});
		if (!response.ok) throw new Error(await parseApiError(response));
		const data = await response.json();
		const queueId = data?.queue_id || data?.queueId || data?.id;
		if (!queueId) throw new Error(`Venice queued the request but returned no queue_id: ${JSON.stringify(data)}`);
		const queuedModelId = String(data?.model || data?.model_id || data?.modelId || videoModel.id).trim();
		if (!queuedModelId) throw new Error(`Venice returned queue_id ${queueId} without a usable model identifier.`);
		const queuedModel = catalog.find((candidate) => candidate.id === queuedModelId) || videoModel;
		const itemId = crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`;
		const operation = mode === "video-text" ? "Text → Video" : mode === "video-image" ? "Image → Video" : mode === "video-reference" ? `Video Remix · ${seedanceWorkflow}` : "Video Upscale";
		addResults([{
			id: itemId,
			mediaType: "video",
			src: null,
			remote: false,
			revoke: false,
			status: String(data?.status || "QUEUED").toUpperCase(),
			operation,
			model: queuedModelId,
			requestedModel: videoModel.id,
			modelName: modelName(queuedModel),
			prompt: request.prompt || "",
			request: sanitizedRequest(request),
			localImageDebug,
			queueId,
			requestId: response.headers.get("x-request-id"),
			quote: videoQuote?.raw || null,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			extension: "mp4",
			downloadUrl: data?.download_url || data?.downloadUrl || null,
			queueResponse: data
		}]);
		setStatus(`Video queued · ${queueId.slice(0, 8)}… · ${queuedModelId}`);
		await pollVideoJob({
			queueId,
			modelId: queuedModelId,
			itemId,
			signal,
			privateDownloadUrl: data?.download_url || data?.downloadUrl || null
		});
	}
	async function runCurrent() {
		setError("");
		if (!apiKey.trim()) {
			setSettingsOpen(true);
			setError("Enter a Venice API key first.");
			return;
		}
		if ([
			"generate",
			"edit",
			"multi-edit"
		].includes(mode) && !prompt.trim()) {
			setError("Prompt cannot be empty.");
			return;
		}
		const controller = new AbortController();
		abortRef.current?.abort();
		abortRef.current = controller;
		setRunning(true);
		setStatus(`${MODES.find(([id]) => id === mode)?.[1] || "Request"} running…`);
		try {
			if (mode === "generate") await runGenerate(controller.signal);
			else if (mode === "edit") {
				validateEditAsset(singleInput);
				await runBinary("/image/edit", editRequest(false), "Image Edit", editModel, controller.signal);
			} else if (mode === "multi-edit") {
				if (!multiInputs.length || multiInputs.length > 3) throw new Error("Multi-edit requires 1–3 input images.");
				multiInputs.forEach(validateEditAsset);
				await runBinary("/image/multi-edit", editRequest(true), "Multi-image Edit", editModel, controller.signal);
			} else if (mode === "upscale") {
				if (!singleInput) throw new Error("Choose an image to upscale.");
				if (singleInput.pixels < EDIT_MIN_PIXELS) throw new Error("Upscale input must contain at least 65,536 pixels.");
				if (singleInput.pixels * Number(upscaleScale) ** 2 > UPSCALE_MAX_OUTPUT_PIXELS) setStatus("Upscale running · Venice may reduce scale to stay within output limits…");
				await runBinary("/image/upscale", {
					image: singleInput.base64,
					scale: Number(upscaleScale),
					creativity: Number(upscaleCreativity)
				}, "Image Upscale", null, controller.signal);
			} else if (mode === "inspect") await runInspect(controller.signal);
			else if (mode === "background-remove") {
				if (!singleInput && !backgroundUrl.trim()) throw new Error("Choose a local image or provide an image URL.");
				await runBinary("/image/background-remove", singleInput ? { image: singleInput.base64 } : { image_url: backgroundUrl.trim() }, "Background Removal", null, controller.signal);
			} else if (isVideoMode) await runVideo(controller.signal);
		} catch (caught) {
			if (caught?.name === "AbortError") setStatus("Request cancelled. A video job already queued at Venice may continue there.");
			else {
				setStatus("Request failed.");
				setError(caught?.message || "Venice request failed.");
			}
		} finally {
			if (abortRef.current === controller) abortRef.current = null;
			setRunning(false);
		}
	}
	async function resumeVideoPolling(item) {
		if (!item?.queueId || !item?.model) return;
		setError("");
		const controller = new AbortController();
		abortRef.current?.abort();
		abortRef.current = controller;
		setRunning(true);
		setStatus(`Resuming video polling · ${item.queueId.slice(0, 8)}…`);
		try {
			await pollVideoJob({
				queueId: item.queueId,
				modelId: item.model,
				itemId: item.id,
				signal: controller.signal,
				privateDownloadUrl: item.downloadUrl
			});
		} catch (caught) {
			if (caught?.name === "AbortError") setStatus("Polling cancelled. The Venice job may still be running.");
			else {
				setStatus("Video polling failed.");
				setError(caught?.message || "Unable to retrieve queued video.");
			}
		} finally {
			if (abortRef.current === controller) abortRef.current = null;
			setRunning(false);
		}
	}
	function removeResult(id) {
		setGallery((current) => {
			const target = current.find((item) => item.id === id);
			if (target?.revoke && target.src) URL.revokeObjectURL(target.src);
			return current.filter((item) => item.id !== id);
		});
		if (selectedId === id) setSelectedId(null);
		setSelectedIds((current) => current.filter((item) => item !== id));
	}
	function clearGallery() {
		gallery.forEach((item) => item.revoke && item.src && URL.revokeObjectURL(item.src));
		setGallery([]);
		setSelectedId(null);
		setSelectedIds([]);
	}
	function toggleSelect(id, checked) {
		setSelectedIds((current) => checked ? current.includes(id) ? current : [...current, id] : current.filter((item) => item !== id));
	}
	function selectAll(checked) {
		setSelectedIds(checked ? gallery.map((item) => item.id) : []);
	}
	function downloadSelected() {
		gallery.filter((item) => selectedIds.includes(item.id) && item.src).forEach((item, index) => setTimeout(() => download(item), index * 350));
	}
	function removeSelected() {
		[...selectedIds].forEach(removeResult);
		setSelectedIds([]);
	}
	function download(item) {
		if (!item?.src) return;
		const a = document.createElement("a");
		a.href = item.src;
		a.download = `venice-${item.operation.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${new Date(item.createdAt).toISOString().replace(/[:.]/g, "-")}.${item.extension || (item.mediaType === "video" ? "mp4" : "png")}`;
		if (item.remote) a.target = "_blank";
		document.body.appendChild(a);
		a.click();
		a.remove();
	}
	const setCurrentVideoModel = (id) => setVideoModelIds((current) => ({
		...current,
		[currentVideoFamily]: id
	}));
	const showImageInput = [
		"edit",
		"multi-edit",
		"upscale",
		"background-remove",
		"inspect"
	].includes(mode);
	const videoStatusCount = gallery.filter((item) => item.mediaType === "video" && item.status && item.status !== "COMPLETED").length;
	const h = import_react.createElement;
	return h("div", { className: "app" }, h("header", { className: "topbar" }, h("div", { className: "brand" }, h("div", { className: "mark" }, "V"), h("div", null, h("strong", null, "Venice Media Studio"), h("small", null, "Images · Video · Remix · Upscale"))), h("div", { className: "top-actions" }, h("a", {
		className: "ghost",
		href: "/"
	}, "Forge"), h("button", {
		className: `chip ${connected ? "connected" : ""}`,
		onClick: () => setSettingsOpen(true)
	}, h("i", null), connected ? "Venice connected" : "Connect Venice"), h("button", {
		className: "ghost",
		onClick: () => setSettingsOpen(true)
	}, "Settings"))), h("main", { className: "layout" }, h("aside", { className: "controls" }, h("div", { className: "mode-groups" }, h("div", { className: "mode-group-label" }, "Image"), h("div", { className: "modes image-modes" }, MODES.filter(([id]) => IMAGE_MODES.includes(id)).map(([id, label]) => h("button", {
		key: id,
		className: `mode ${mode === id ? "active" : ""}`,
		onClick: () => {
			setMode(id);
			setError("");
		}
	}, label))), h("div", { className: "mode-group-label video-label" }, "Video"), h("div", { className: "modes video-modes" }, MODES.filter(([id]) => VIDEO_MODES.includes(id)).map(([id, label]) => h("button", {
		key: id,
		className: `mode ${mode === id ? "active" : ""}`,
		onClick: () => {
			setMode(id);
			setError("");
		}
	}, label)))), showImageInput ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Input media"), mode === "multi-edit" ? h(ImageInput, {
		multiple: true,
		max: 3,
		value: multiInputs,
		onChange: setMultiInputs,
		title: "Choose 1–3 edit layers"
	}) : h(ImageInput, {
		value: singleInput,
		onChange: setSingleInput,
		title: mode === "background-remove" ? "Choose foreground image" : "Choose source image"
	}), ["background-remove", "inspect"].includes(mode) && !singleInput ? h("div", { className: "spaced" }, h(Field, { label: "Or use a public image URL" }, h("input", {
		value: backgroundUrl,
		placeholder: "https://example.com/image.jpg",
		onChange: (e) => setBackgroundUrl(e.target.value)
	}))) : null) : null, [
		"generate",
		"edit",
		"multi-edit"
	].includes(mode) ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Prompt ", h("em", null, `${prompt.length} / ${imagePromptLimit}`)), h("textarea", {
		value: prompt,
		maxLength: imagePromptLimit,
		placeholder: mode === "generate" ? "Describe the image…" : "Describe the edit…",
		onChange: (e) => setPrompt(e.target.value)
	}), mode === "generate" ? h("div", { className: "preset-row" }, IMAGE_PRESETS.map(([name, suffix]) => h("button", {
		key: name,
		className: "preset",
		onClick: () => setPrompt((current) => `${current.trim()}${current.trim() ? ", " : ""}${suffix}`)
	}, "+ ", name))) : null) : null, mode === "generate" ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Negative prompt"), h("textarea", {
		className: "short",
		value: negativePrompt,
		maxLength: imagePromptLimit,
		placeholder: "Elements to avoid…",
		onChange: (e) => setNegativePrompt(e.target.value)
	})) : null, isVideoMode && mode !== "video-upscale" ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Video prompt ", h("em", null, `${videoPrompt.length} / 2500`)), h("textarea", {
		value: videoPrompt,
		maxLength: 2500,
		placeholder: "Describe motion, camera, scene, and timing…",
		onChange: (e) => setVideoPrompt(e.target.value)
	}), h("div", { className: "preset-row" }, VIDEO_PRESETS.map(([name, suffix]) => h("button", {
		key: name,
		className: "preset",
		onClick: () => setVideoPrompt((current) => `${current.trim()}${current.trim() ? ", " : ""}${suffix}`)
	}, "+ ", name))), h("div", { className: "spaced" }, h(Field, { label: "Negative prompt" }, h("textarea", {
		className: "short",
		value: videoNegativePrompt,
		placeholder: "Artifacts or content to avoid…",
		onChange: (e) => setVideoNegativePrompt(e.target.value)
	})))) : null, activeModel ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Model ", h("em", null, activeModel.id)), h("select", {
		value: activeModel.id,
		onChange: (e) => mode === "generate" ? setImageModelId(e.target.value) : isEditMode ? setEditModelId(e.target.value) : setCurrentVideoModel(e.target.value)
	}, (mode === "generate" ? imageModels : isEditMode ? editModels : currentVideoModels).map((m) => h("option", {
		key: m.id,
		value: m.id,
		disabled: modelSpec(m).offline
	}, `${modelName(m)} — ${m.id}${modelSpec(m).offline ? " (offline)" : ""}`))), h(ModelCard, { model: activeModel }), isVideoMode && activeModel.id.includes("seedance") ? h("div", { className: "note compact" }, "Seedance public API media restrictions are enforced by Venice. Person-bearing reference media may require Venice Studio rather than the public API.") : null) : null, mode === "generate" ? h(import_react.Fragment, null, h("section", { className: "section" }, h("div", { className: "section-title" }, "Generation output"), h("div", { className: "row3" }, h(Field, { label: "Variants" }, h("select", {
		value: variants,
		onChange: (e) => setVariants(Number(e.target.value))
	}, [
		1,
		2,
		3,
		4
	].map((v) => h("option", { key: v }, v)))), h(Field, { label: "Format" }, h("select", {
		value: format,
		onChange: (e) => setFormat(e.target.value)
	}, h("option", { value: "webp" }, "WebP"), h("option", { value: "png" }, "PNG"), h("option", { value: "jpeg" }, "JPEG"))), h(Field, { label: "Style" }, h("select", {
		value: stylePreset,
		onChange: (e) => setStylePreset(e.target.value)
	}, h("option", { value: "" }, "None"), styles.map((s) => h("option", { key: s }, s)))))), h("section", { className: "section" }, h("div", { className: "section-title" }, "Sizing ", h("em", null, sizingMode)), sizingMode === "pixels" ? h("div", { className: "row2" }, h(Field, {
		label: "Width",
		hint: `÷${constraints(imageModel).widthHeightDivisor || 1}`
	}, h("input", {
		type: "number",
		min: "1",
		max: "1280",
		value: width,
		onChange: (e) => setWidth(e.target.value)
	})), h(Field, {
		label: "Height",
		hint: `÷${constraints(imageModel).widthHeightDivisor || 1}`
	}, h("input", {
		type: "number",
		min: "1",
		max: "1280",
		value: height,
		onChange: (e) => setHeight(e.target.value)
	}))) : h("div", { className: sizingMode === "resolution" ? "row2" : "" }, h(Field, { label: "Aspect ratio" }, h("select", {
		value: aspectRatio,
		onChange: (e) => setAspectRatio(e.target.value)
	}, genAspects.map((v) => h("option", { key: v }, v)))), sizingMode === "resolution" ? h(Field, { label: "Resolution" }, h("select", {
		value: resolution,
		onChange: (e) => setResolution(e.target.value)
	}, genResolutions.map((v) => h("option", { key: v }, v)))) : null), genQualities.length ? h("div", { className: "spaced" }, h(Field, { label: "Quality" }, h("select", {
		value: quality,
		onChange: (e) => setQuality(e.target.value)
	}, genQualities.map((v) => h("option", { key: v }, v))))) : null)) : null, isEditMode ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Edit output"), h("div", { className: "row2" }, h(Field, { label: "Output format" }, h("select", {
		value: editOutputFormat,
		onChange: (e) => setEditOutputFormat(e.target.value)
	}, h("option", { value: "png" }, "PNG"), h("option", { value: "jpeg" }, "JPEG"), h("option", { value: "webp" }, "WebP"))), editResolutions.length ? h(Field, { label: "Resolution" }, h("select", {
		value: resolution,
		onChange: (e) => setResolution(e.target.value)
	}, editResolutions.map((v) => h("option", { key: v }, v)))) : h("div", null)), editAspects.length && (mode === "multi-edit" || activeConstraints.singleImageAspectRatio !== false) ? h("div", { className: `spaced ${editQualities.length ? "row2" : ""}` }, h(Field, { label: "Aspect ratio" }, h("select", {
		value: aspectRatio,
		onChange: (e) => setAspectRatio(e.target.value)
	}, editAspects.map((v) => h("option", { key: v }, v)))), editQualities.length ? h(Field, { label: "Quality" }, h("select", {
		value: quality,
		onChange: (e) => setQuality(e.target.value)
	}, editQualities.map((v) => h("option", { key: v }, v)))) : null) : null) : null, mode === "upscale" ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Upscale options"), h("div", { className: "row2" }, h(Field, { label: "Scale" }, h("select", {
		value: upscaleScale,
		onChange: (e) => setUpscaleScale(Number(e.target.value))
	}, h("option", { value: 2 }, "2×"), h("option", { value: 4 }, "4×"))), h(Field, {
		label: "Creativity",
		hint: "0–0.02"
	}, h("input", {
		type: "number",
		min: "0",
		max: "0.02",
		step: "0.001",
		value: upscaleCreativity,
		onChange: (e) => setUpscaleCreativity(e.target.value)
	})))) : null, mode === "video-image" ? h("section", { className: "section" }, h("div", { className: "section-title" }, "First frame / source image"), h(ImageInput, {
		value: videoImageInput,
		onChange: setVideoImageInput,
		title: "Choose image to animate"
	}), !videoImageInput ? h("div", { className: "spaced" }, h(Field, { label: "Or HTTPS image URL" }, h("input", {
		value: videoImageUrl,
		placeholder: "https://example.com/frame.jpg",
		onChange: (e) => setVideoImageUrl(e.target.value)
	}))) : null) : null, mode === "video-reference" ? h(import_react.Fragment, null, h("section", { className: "section" }, h("div", { className: "section-title" }, "Seedance workflow ", h("em", null, "prompt-routed")), h("div", { className: "workflow-tabs" }, Object.keys(SEEDANCE_WORKFLOW_PRESETS).map((workflow) => h("button", {
		key: workflow,
		className: seedanceWorkflow === workflow ? "active" : "",
		onClick: () => {
			setSeedanceWorkflow(workflow);
			setVideoPrompt(SEEDANCE_WORKFLOW_PRESETS[workflow]);
		}
	}, workflow))), h("div", { className: "note compact" }, "Seedance routes Reference / Edit / Extend / Stitch from prompt tags such as <Video 1>, <Image 1>, and <Audio 1>.")), h("section", { className: "section" }, h("div", { className: "section-title" }, "Reference images"), h(ImageInput, {
		multiple: true,
		max: 6,
		value: referenceImages,
		onChange: setReferenceImages,
		title: "Add local image references"
	}), h("div", { className: "spaced" }, h(Field, {
		label: "Additional image URLs",
		hint: "one per line"
	}, h("textarea", {
		className: "url-list",
		value: referenceImageUrls,
		onChange: (e) => setReferenceImageUrls(e.target.value)
	})))), h("section", { className: "section" }, h("div", { className: "section-title" }, "Reference videos"), h(MediaInput, {
		multiple: true,
		max: 3,
		kind: "video",
		value: referenceVideos,
		onChange: setReferenceVideos,
		title: "Add local video references"
	}), h("div", { className: "spaced" }, h(Field, {
		label: "Additional video URLs",
		hint: "one per line"
	}, h("textarea", {
		className: "url-list",
		value: referenceVideoUrls,
		onChange: (e) => setReferenceVideoUrls(e.target.value)
	}))), h("div", { className: "spaced" }, h(Field, {
		label: "Combined URL-reference duration",
		hint: "seconds · quote only"
	}, h("input", {
		type: "number",
		min: "0",
		step: "0.1",
		value: referenceVideoTotalDuration,
		placeholder: localReferenceVideoDuration ? `Local refs: ${localReferenceVideoDuration.toFixed(1)}s` : "Needed for an accurate quote",
		onChange: (e) => setReferenceVideoTotalDuration(e.target.value)
	})))), h("section", { className: "section" }, h("div", { className: "section-title" }, "Reference audio ", h("em", null, "optional")), h(MediaInput, {
		multiple: true,
		max: 3,
		kind: "audio",
		value: referenceAudio,
		onChange: setReferenceAudio,
		title: "Add local audio references"
	}), h("div", { className: "spaced" }, h(Field, {
		label: "Additional audio URLs",
		hint: "one per line"
	}, h("textarea", {
		className: "url-list",
		value: referenceAudioUrls,
		onChange: (e) => setReferenceAudioUrls(e.target.value)
	}))), h("div", { className: "note compact" }, "Reference audio cannot be the only reference. Pair it with at least one image or video."))) : null, [
		"video-text",
		"video-image",
		"video-reference"
	].includes(mode) ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Video output ", h("em", null, "omit unsupported fields")), h("div", { className: "row3" }, h(Field, { label: "Duration" }, h("select", {
		value: videoDuration,
		onChange: (e) => setVideoDuration(e.target.value)
	}, VIDEO_DURATIONS.map((v) => h("option", { key: v }, v)))), h(Field, { label: "Resolution" }, h("select", {
		value: videoResolution,
		onChange: (e) => setVideoResolution(e.target.value)
	}, VIDEO_RESOLUTIONS.map((v) => h("option", {
		key: v || "omit",
		value: v
	}, v || "Omit")))), h(Field, { label: "Aspect ratio" }, h("select", {
		value: videoAspect,
		onChange: (e) => setVideoAspect(e.target.value)
	}, VIDEO_ASPECTS.map((v) => h("option", {
		key: v || "omit",
		value: v
	}, v || "Omit"))))), h("div", { className: "spaced" }, h(Field, { label: "Audio" }, h("select", {
		value: videoAudio,
		onChange: (e) => setVideoAudio(e.target.value)
	}, h("option", { value: "omit" }, "Omit / model default"), h("option", { value: "true" }, "Generate audio"), h("option", { value: "false" }, "No audio")))), h("div", { className: "note compact" }, mode === "video-image" ? "Image-to-video sends model, prompt, image, and duration. Extra fields are sent only when the live model advertises them." : "Omit a field when the selected model does not support it.")) : null, mode === "video-upscale" ? h(import_react.Fragment, null, h("section", { className: "section" }, h("div", { className: "section-title" }, "Source video"), h(MediaInput, {
		kind: "video",
		value: videoUpscaleInput,
		onChange: setVideoUpscaleInput,
		title: "Choose video to enhance"
	}), !videoUpscaleInput ? h("div", { className: "spaced" }, h(Field, { label: "Or HTTPS video URL" }, h("input", {
		value: videoUpscaleUrl,
		placeholder: "https://example.com/input.mp4",
		onChange: (e) => setVideoUpscaleUrl(e.target.value)
	}))) : null), h("section", { className: "section" }, h("div", { className: "section-title" }, "Topaz options"), h(Field, { label: "Upscale factor" }, h("select", {
		value: videoUpscaleFactor,
		onChange: (e) => setVideoUpscaleFactor(Number(e.target.value))
	}, h("option", { value: 1 }, "1× · enhance only"), h("option", { value: 2 }, "2× · standard"), h("option", { value: 4 }, "4× · maximum"))), !videoUpscaleInput ? h("div", { className: "row2 spaced" }, h(Field, {
		label: "Input height",
		hint: "quote only"
	}, h("input", {
		type: "number",
		min: "1",
		value: videoInputHeight,
		placeholder: "720",
		onChange: (e) => setVideoInputHeight(e.target.value)
	})), h(Field, {
		label: "Duration",
		hint: "seconds · quote only"
	}, h("input", {
		type: "number",
		min: "0",
		step: "0.1",
		value: videoInputDuration,
		placeholder: "10",
		onChange: (e) => setVideoInputDuration(e.target.value)
	}))) : h("div", { className: "note compact" }, "Detected locally: ", videoUpscaleInput.width || "?", "×", videoUpscaleInput.height || "?", " · ", videoUpscaleInput.duration ? formatDuration(videoUpscaleInput.duration) : "duration unavailable", "."))) : null, [
		"generate",
		"edit",
		"multi-edit"
	].includes(mode) ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Behavior"), h(Toggle, {
		checked: safeMode,
		onChange: setSafeMode,
		label: "Safe mode",
		description: "When enabled, Venice may blur output classified as adult content."
	}), h(Toggle, {
		checked: enhancePrompt,
		onChange: setEnhancePrompt,
		label: "Enhance prompt",
		description: "Ask Venice to rewrite the prompt before inference."
	}), mode === "generate" ? h(import_react.Fragment, null, h(Toggle, {
		checked: hideWatermark,
		onChange: setHideWatermark,
		label: "Request hidden watermark"
	}), h(Toggle, {
		checked: embedExif,
		onChange: setEmbedExif,
		label: "Embed EXIF metadata"
	}), h(Toggle, {
		checked: enableWebSearch,
		onChange: setEnableWebSearch,
		label: "Enable image web search",
		description: "Only supported by compatible image models."
	})) : null, h(Toggle, {
		checked: disableOptimizationThinking,
		onChange: setDisableOptimizationThinking,
		label: "Skip prompt-optimization thinking",
		description: "Applied only where supported."
	}), mode === "generate" ? h("div", { className: "row2 spaced" }, h(Field, { label: "Seed" }, h("input", {
		type: "number",
		min: "0",
		max: "999999999",
		step: "1",
		value: seed,
		placeholder: "Random",
		onChange: (e) => setSeed(e.target.value)
	})), h(Field, { label: "CFG scale" }, h("input", {
		type: "number",
		min: "0",
		max: "20",
		step: "0.1",
		value: cfgScale,
		placeholder: "Model default",
		onChange: (e) => setCfgScale(e.target.value)
	}))) : null) : null, isVideoMode ? h("section", { className: "section" }, h("div", { className: "section-title" }, "Queue behavior"), h(Toggle, {
		checked: deleteMediaOnCompletion,
		onChange: setDeleteMediaOnCompletion,
		label: "Delete Venice media after download",
		description: "The file is fetched first. Cleanup runs only after that download succeeds."
	}), h("div", { className: "quote-row" }, h("button", {
		className: "quote-button",
		disabled: quoting || running,
		onClick: getVideoQuote
	}, quoting ? "Getting quote…" : "Get quote"), h("div", { className: "quote-value" }, videoQuote ? formatPrice(videoQuote.value) || "Quote returned" : "Optional price check"))) : null, h("button", {
		className: "run",
		disabled: running,
		onClick: runCurrent
	}, running ? isVideoMode ? "Video job running / polling…" : "Request running…" : `${MODES.find(([id]) => id === mode)?.[1] || "Run"} with Venice`), running ? h("button", {
		className: "cancel",
		onClick: () => abortRef.current?.abort()
	}, "Cancel local request / polling") : null, error ? h("div", { className: "error" }, error) : null), h("section", { className: "results" }, h("div", { className: "status" }, h("i", { className: running ? "running-dot" : "" }), status), h("div", { className: "results-head" }, h("div", null, h("h1", null, "Media workspace"), h("p", null, gallery.length ? `${gallery.length} result${gallery.length === 1 ? "" : "s"} in this session${videoStatusCount ? ` · ${videoStatusCount} queued/processing` : ""}` : "Images and videos generated through the Venice API appear here.")), gallery.length ? h("div", { className: "head-actions" }, h("label", { className: "select-all" }, h("input", {
		type: "checkbox",
		checked: gallery.length > 0 && selectedIds.length === gallery.length,
		onChange: (e) => selectAll(e.target.checked)
	}), " Select all"), selectedIds.length ? h("button", {
		className: "ghost",
		onClick: downloadSelected
	}, `Download selected (${selectedIds.length})`) : null, selectedIds.length ? h("button", {
		className: "ghost danger",
		onClick: removeSelected
	}, `Delete selected (${selectedIds.length})`) : null, h("button", {
		className: "ghost",
		onClick: clearGallery
	}, "Clear session")) : null), gallery.length ? h("div", { className: "gallery" }, gallery.map((item) => h("article", {
		key: item.id,
		className: `card ${selectedId === item.id ? "selected" : ""}`,
		onClick: () => setSelectedId(item.id)
	}, h("div", { className: `card-media ${item.mediaType === "video" ? "video-card" : ""}` }, item.mediaType === "text" ? h("pre", {
		className: "inspect-pre",
		onClick: (e) => e.stopPropagation()
	}, item.prompt || "No output returned.") : item.mediaType === "video" ? item.src ? h("video", {
		src: item.src,
		controls: true,
		muted: true,
		playsInline: true,
		preload: "metadata",
		onClick: (e) => e.stopPropagation()
	}) : h("div", { className: "video-pending" }, h("span", null, "▶"), h("strong", null, item.status || "QUEUED"), h("small", null, item.queueId ? item.queueId.slice(0, 12) : "")) : h("img", {
		src: item.src,
		alt: item.prompt || item.operation
	}), h("div", { className: "card-actions" }, item.mediaType === "text" ? h("button", {
		title: "Copy text",
		onClick: (e) => {
			e.stopPropagation();
			navigator.clipboard?.writeText(item.prompt || "");
		}
	}, "⧉") : null, item.src ? h("button", {
		title: "Download",
		onClick: (e) => {
			e.stopPropagation();
			download(item);
		}
	}, "↓") : null, h("button", {
		title: "Delete from session",
		onClick: (e) => {
			e.stopPropagation();
			removeResult(item.id);
		}
	}, "×")), item.mediaType === "video" && item.status ? h("div", { className: `status-pill ${item.status.toLowerCase()}` }, item.status) : null), h("div", { className: "card-info" }, h("header", null, h("strong", null, item.operation), h("span", { className: "card-head-right" }, h("span", null, item.modelName), h("input", {
		type: "checkbox",
		className: "select-check",
		title: "Select for batch actions",
		checked: selectedIds.includes(item.id),
		onClick: (e) => e.stopPropagation(),
		onChange: (e) => toggleSelect(item.id, e.target.checked)
	}))), h("p", null, item.prompt || (item.mediaType === "video" ? `Queue ${item.queueId || ""}` : "No prompt required for this operation.")))))) : h("div", { className: "empty" }, h("div", null, h("strong", null, "No media results yet"), h("small", null, "Generate or edit images, create text, image, or reference videos, or upscale a clip. Nothing runs until you connect a key."))))), settingsOpen ? h(import_react.Fragment, null, h("div", {
		className: "drawer-backdrop",
		onClick: () => setSettingsOpen(false)
	}), h("aside", { className: "drawer" }, h("header", null, h("h2", null, "Venice connection"), h("button", {
		className: "ghost",
		onClick: () => setSettingsOpen(false)
	}, "Close")), h("p", null, "The API key stays in this tab’s memory. It is not written to browser storage. This site forwards the request to Venice and does not keep the key."), h(Field, { label: "API base" }, h("input", {
		value: apiBase,
		spellCheck: false,
		onChange: (e) => setApiBase(e.target.value)
	})), h("div", { className: "connection-presets" }, h("button", { onClick: () => setApiBase(VENICE_API_BASE) }, "Direct Venice"), h("button", { onClick: () => setApiBase(LOCAL_PROXY_BASE) }, "In-app proxy")), h("div", { className: "spaced" }, h(Field, { label: "Venice API key" }, h("div", { className: "key-row" }, h("input", {
		type: showKey ? "text" : "password",
		value: apiKey,
		autoComplete: "off",
		spellCheck: false,
		placeholder: "Enter API key",
		onChange: (e) => {
			setApiKey(e.target.value);
			setConnected(false);
		}
	}), h("button", {
		className: "ghost",
		onClick: () => setShowKey((v) => !v)
	}, showKey ? "Hide" : "Show")))), h("button", {
		className: "connect",
		disabled: loadingCatalog || !apiKey.trim(),
		onClick: loadCatalog
	}, loadingCatalog ? "Loading catalogs…" : connected ? "Refresh live catalogs" : "Connect and load models"), h("div", { className: "note" }, "Direct Venice calls often fail in a browser because of CORS. Use the in-app proxy. Use an inference key with a spend cap. Live jobs are billed by Venice, not by Forge."))) : null, selectedResult ? h("div", {
		className: "viewer-backdrop",
		onClick: () => setSelectedId(null)
	}, h("div", {
		className: "viewer",
		onClick: (e) => e.stopPropagation()
	}, h("div", { className: "viewer-image" }, selectedResult.mediaType === "text" ? h("pre", { className: "inspect-pre large" }, selectedResult.prompt || "No output returned.") : selectedResult.mediaType === "video" ? selectedResult.src ? h("video", {
		src: selectedResult.src,
		controls: true,
		autoPlay: true,
		playsInline: true,
		preload: "metadata"
	}) : h("div", { className: "video-pending large" }, h("span", null, "▶"), h("strong", null, selectedResult.status || "QUEUED")) : h("img", {
		src: selectedResult.src,
		alt: selectedResult.prompt || selectedResult.operation
	})), h("aside", { className: "viewer-side" }, h("div", { className: "viewer-actions" }, selectedResult.mediaType === "text" ? h("button", { onClick: () => navigator.clipboard?.writeText(selectedResult.prompt || "") }, "Copy text") : null, selectedResult.src ? h("button", { onClick: () => download(selectedResult) }, "Download") : null, selectedResult.mediaType === "video" && selectedResult.queueId && selectedResult.status !== "COMPLETED" ? h("button", {
		disabled: running,
		onClick: () => resumeVideoPolling(selectedResult)
	}, "Resume polling") : null, h("button", { onClick: () => setSelectedId(null) }, "Close")), h("div", { className: "meta-label" }, "Operation"), h("div", { className: "meta-value" }, selectedResult.operation), h("div", { className: "meta-label" }, "Model"), h("div", { className: "meta-value" }, selectedResult.modelName, selectedResult.model ? h(import_react.Fragment, null, h("br"), selectedResult.model) : null), selectedResult.queueId ? h(import_react.Fragment, null, h("div", { className: "meta-label" }, "Queue ID"), h("div", { className: "meta-value selectable" }, selectedResult.queueId)) : null, selectedResult.prompt ? h(import_react.Fragment, null, h("div", { className: "meta-label" }, "Prompt"), h("div", { className: "meta-value" }, selectedResult.prompt)) : null, selectedResult.downloadWarning ? h(import_react.Fragment, null, h("div", { className: "meta-label" }, "Download warning"), h("div", { className: "meta-value warning-text" }, selectedResult.downloadWarning)) : null, h("div", { className: "meta-label" }, "Request"), h("pre", null, JSON.stringify(selectedResult.request, null, 2))))) : null);
}
function StudioPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "vms",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaStudio, {})
	});
}
export { StudioPage as component };
