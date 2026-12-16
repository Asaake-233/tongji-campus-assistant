// 用一个"真·Chrome 窗口"做 MOOC / 智慧树的登录：
// 直接 spawn Chrome 可执行文件（不是 `open`，`open -na --args` 会把参数丢掉、
// CDP 端口起不来），带独立 user-data-dir 和调试端口，再用 CDP 连上去等登录、
// 保存 storageState。窗口是普通 Chrome 窗口，能正常出现在 Dock 和前台。
//
// 用法：node login-cdp.mjs [mooc|zhihuishu|both]
import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CHROME, COOKIE_DIR, PLAYWRIGHT, STATE_DIR } from "./config.mjs";
// 登录判定与 scrape.mjs 共用同一份（见 sites.mjs 顶部注释：以前各写一份，已经漂移过）。
import { SITES as TARGETS } from "./sites.mjs";

const PROFILE = join(STATE_DIR, "chrome-login-profile");
const PORT = Number(process.env.TONGJI_ONLINE_CDP_PORT || 9333);

const which = process.argv[2] ?? "both";
const order = which === "both" ? ["mooc", "zhihuishu"] : [which];
const unknown = order.filter((key) => !TARGETS[key]);
if (unknown.length) {
	// 以前这里会静默往下走，然后在 target.url 上抛 TypeError，窗口看着"什么都没发生"。
	process.stdout.write(JSON.stringify({ ok: false, error: `不支持的登录目标：${unknown.join(", ")}` }));
	process.exit(2);
}

mkdirSync(COOKIE_DIR, { recursive: true });
mkdirSync(PROFILE, { recursive: true });

// --no-sandbox：某些沙箱环境下 Chrome 的渲染进程会直接崩掉（Trace/BPT trap: 5）。
const child = spawn(
	CHROME,
	[
		"--no-sandbox",
		`--user-data-dir=${PROFILE}`,
		`--remote-debugging-port=${PORT}`,
		"--no-first-run",
		"--no-default-browser-check",
		"--disable-features=Translate",
		"--new-window"
	],
	{ stdio: "ignore", detached: true }
);
child.unref();

async function waitForCdp(timeoutMs = 30000) {
	const deadline = Date.now() + timeoutMs;
	while (Date.now() < deadline) {
		try {
			const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
			if (response.ok) return true;
		} catch {}
		await new Promise((r) => setTimeout(r, 500));
	}
	return false;
}

// 临时 profile 是几百 MB 的垃圾，不管成功失败都清掉。
// 先杀掉那个独立 Chrome，否则文件还开着，删不干净。
function cleanup() {
	if (process.platform === "win32" && child.pid) {
		try {
			spawn("taskkill", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" })
				.on("error", () => {})
				.unref();
		} catch {}
	} else {
		try {
			process.kill(-child.pid, "SIGTERM");
		} catch {
			try {
				child.kill("SIGTERM");
			} catch {}
		}
	}
	try {
		// Windows 上浏览器进程退出后文件句柄可能还没释放，先等几百毫秒再删。
		rmSync(PROFILE, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
	} catch {}
}

function emit(payload, code = 0) {
	cleanup();
	process.stdout.write(JSON.stringify(payload));
	process.exit(code);
}

if (!(await waitForCdp())) emit({ ok: false, error: "Chrome 没起来（CDP 端口没响应）" }, 1);
// 尽量把它抬到前台，避免窗口被全屏应用挡在别的桌面。
if (process.platform === "darwin") {
	const appName = CHROME.match(/\/([^/]+)\.app\//)?.[1] ?? "Google Chrome";
	spawn("osascript", ["-e", `tell application ${JSON.stringify(appName)} to activate`], {
		stdio: "ignore",
		detached: true
	})
		.on("error", () => {})
		.unref();
}

const { chromium } = await import(PLAYWRIGHT);
const browser = await chromium.connectOverCDP(`http://127.0.0.1:${PORT}`);
const context = browser.contexts()[0] ?? (await browser.newContext());
const results = {};

for (const key of order) {
	const target = TARGETS[key];
	const pages = context.pages();
	const page = pages[0] ?? (await context.newPage());
	await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 45000 }).catch(() => {});
	await page.bringToFront().catch(() => {});

	const deadline = Date.now() + 10 * 60 * 1000;
	let ok = false;
	while (Date.now() < deadline) {
		if (await target.check(context, page).catch(() => false)) {
			ok = true;
			break;
		}
		await new Promise((r) => setTimeout(r, 2000));
	}
	results[key] = ok;
	if (!ok) {
		await browser.close().catch(() => {});
		emit({ ok: false, results, error: `${target.label} 登录超时` }, 3);
	}
	const state = await context.storageState();
	writeFileSync(join(COOKIE_DIR, `${key}.json`), JSON.stringify(state), { mode: 0o600 });
}

await browser.close().catch(() => {});
emit({ ok: true, results });
