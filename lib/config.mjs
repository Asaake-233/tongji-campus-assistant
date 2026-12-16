// 路径解析：所有外部依赖（技能脚本、状态目录、Playwright、Chrome）都在这里定，
// 别处不要再自己拼路径。每一项都能用环境变量覆盖，装到别人的机器上不用改代码。
//
// 默认值按 ~/.dsh 的安装布局解析；装到别的位置时用环境变量覆盖。
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const DSH_HOME = process.env.DSH_HOME || join(homedir(), ".dsh");

function absolute(value) {
	return typeof value === "string" && value && isAbsolute(value) ? value : "";
}

// 插件自己的根目录（lib 的上一级），用于写日志之类的自带文件。
export const PACKAGE_ROOT = resolve(HERE, "..");

// 工作区根，默认用户主目录；需要别的目录时用 DSH_WORKSPACE 指定。
export const WORKSPACE = absolute(process.env.DSH_WORKSPACE) || homedir();

// 技能脚本入口。tongji-campus 技能负责登录、Canvas、图书馆这些查询，
// 面板只是把它的输出读出来。
export const SKILL =
	absolute(process.env.TONGJI_ONLINE_SKILL) || join(DSH_HOME, "skills", "tongji-campus", "scripts", "run.mjs");

// 状态目录：登录态、缓存、定时摘要设置都放这里。
export const STATE_DIR = absolute(process.env.TONGJI_ONLINE_HOME) || join(DSH_HOME, "state", "tongji-online");

export const CACHE_FILE = join(STATE_DIR, "panel-cache.json");
export const SETTINGS_FILE = join(STATE_DIR, "settings.json");
export const COOKIE_DIR = join(STATE_DIR, "panel-cookies");

// Playwright 用技能里装的那一份，避免插件自己再带一个几十 MB 的依赖。
// 找不到就返回空串，调用方会给出可读的报错。
export const PLAYWRIGHT = (() => {
	const configured = absolute(process.env.TONGJI_ONLINE_PLAYWRIGHT);
	if (configured) return configured;
	const candidates = [
		resolve(dirname(SKILL), "..", "node_modules", "playwright-core", "index.mjs"),
		join(DSH_HOME, "skills", "tongji-campus", "node_modules", "playwright-core", "index.mjs"),
		join(PACKAGE_ROOT, "node_modules", "playwright-core", "index.mjs")
	];
	return candidates.find((path) => existsSync(path)) ?? candidates[0];
})();

// 用系统装的 Chrome 而不是 Playwright 自带的那份：登录窗口要能被看见，
// 而且用户的统一认证 cookie 本来就在 Chrome 里。另一台电脑不一定把浏览器装在
// 默认位置，所以按平台列候选路径，优先用环境变量指定的那个；都没找到时保留
// 一个可读的默认路径，让 smoke 和报错信息能指出该改哪里。
function chromeCandidates() {
	if (process.platform === "darwin") {
		return [
			"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
			join(homedir(), "Applications", "Google Chrome.app", "Contents", "MacOS", "Google Chrome"),
			"/Applications/Chromium.app/Contents/MacOS/Chromium",
			"/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
			"/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
		];
	}
	if (process.platform === "win32") {
		const roots = [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA].filter(Boolean);
		return [
			...roots.map((root) => join(root, "Google", "Chrome", "Application", "chrome.exe")),
			...roots.map((root) => join(root, "Microsoft", "Edge", "Application", "msedge.exe")),
			...roots.map((root) => join(root, "Chromium", "Application", "chrome.exe")),
			"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
			"C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"
		];
	}
	return [
		"/usr/bin/google-chrome",
		"/usr/bin/google-chrome-stable",
		"/usr/bin/chromium",
		"/usr/bin/chromium-browser",
		"/snap/bin/chromium",
		"/usr/bin/microsoft-edge",
		"/usr/bin/microsoft-edge-stable",
		"/usr/bin/brave-browser"
	];
}

export const CHROME = (() => {
	const configured = absolute(process.env.TONGJI_ONLINE_CHROME);
	if (configured) return configured;
	const candidates = chromeCandidates();
	return candidates.find((path) => existsSync(path)) ?? candidates[0];
})();

// 「图书馆空位」查询卡里的校区和楼层偏好。默认保持作者原来的设置，换电脑或
// 换校区时用环境变量替换即可，面板会跟着重新生成提示词。
export const SEAT_CAMPUS = process.env.TONGJI_ONLINE_SEAT_CAMPUS ?? "嘉定";
export const SEAT_FLOOR = process.env.TONGJI_ONLINE_SEAT_FLOOR ?? "六楼";

// 技能自己的登录态文件，1系统公告要读里面的 sessionId 和 cookie。
export const SESSION_FILE = join(STATE_DIR, "session.json");

export { HERE, homedir };
