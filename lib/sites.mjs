// 三个浏览器站点的登录判定，login-cdp.mjs（登录窗口）和 scrape.mjs（抓取）共用这一份。
//
// 为什么要抽出来：这两个文件以前各写一份 check，而且已经漂移了 ——
// login-cdp 判智慧树用 /SESSION|token|uid/ 匹配 cookie 名，JSESSIONID 就满足；
// 而 scrape 要求「停在 polymas 上 + 有 polymas-token 或 hike-polymas-identity」。
// 结果 login-cdp 会在用户还没真正登录时就判定成功、写下一个假登录态，
// scrape 再判未登录、弹窗，来回循环。这是 scrape.mjs 注释里早就警告过的坑，
// 只是警告写在注释里、代码没共享，所以还是发生了。
//
// check 的签名统一成 check(context, page)：page 可能为 null（登录窗口刚起来时），
// 判定必须自己处理这种情况。

// 智慧树的真实令牌。user.zhihuishu.com 的 JSESSIONID 是登录前的临时会话，带着它照样被踢回登录页。
const ZHIHUISHU_TOKENS = /^polymas-token$|^hike-polymas-identity$/i;

// 网易只在真正登录后才下发 NTES_YD_SESS，用它判断比看页面靠谱。
// 老文档里的 NTES_SESS 早就不用了。
const MOOC_TOKENS = /^NTES_YD_SESS$|^STUDY_INFO$/;

function hostnameOf(page) {
	try {
		return new URL(page.url()).hostname;
	} catch {
		return "";
	}
}

function hrefOf(page) {
	try {
		return page.url();
	} catch {
		return "";
	}
}

export const SITES = {
	chaoxing: {
		label: "学习通",
		url: "https://i.chaoxing.com/base?ws=1",
		// 未登录时会 302 到 passport2，所以「停在 chaoxing 且不在 passport/login 页」就是登录成功。
		check: async (_context, page) => {
			if (!page) return false;
			const href = hrefOf(page);
			return /(^|\.)chaoxing\.com$/.test(hostnameOf(page)) && !/passport|login/i.test(href);
		}
	},
	mooc: {
		label: "中国大学 MOOC",
		url: "https://www.icourse163.org/home.htm",
		check: async (context) => (await context.cookies()).some((cookie) => MOOC_TOKENS.test(cookie.name) && cookie.value)
	},
	zhihuishu: {
		label: "智慧树",
		url: "https://hike-teaching-center.polymas.com/stu-hike/agent-course-hike/ai-course-center",
		// 只看 cookie 会误判：必须同时满足「停在 polymas 上」和「有 polymas 自己的令牌」。
		check: async (context, page) => {
			if (!page) return false;
			if (!/(^|\.)polymas\.com$/.test(hostnameOf(page))) return false;
			try {
				if (/login|passport/i.test(new URL(page.url()).pathname)) return false;
			} catch {
				return false;
			}
			const cookies = await context.cookies();
			return cookies.some((cookie) => ZHIHUISHU_TOKENS.test(cookie.name) && cookie.value);
		}
	}
};

// 需要浏览器登录窗口的站点（Canvas 与 1系统走 tongji-campus 技能的扫码登录，不在这里）。
export const BROWSER_SITES = Object.keys(SITES);

// 抓取入口页：登录后真正有数据的那一页，和登录用的 url 不一定是同一个。
export const START_URLS = {
	chaoxing: SITES.chaoxing.url,
	mooc: SITES.mooc.url,
	zhihuishu: SITES.zhihuishu.url
};
