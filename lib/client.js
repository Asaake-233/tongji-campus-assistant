window.__ModuleLoader__.load({
	id: "tongji-online-sidebar",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

		const React = require("react");
		const h = React.createElement;

		const PANEL_ID = "tongji-online";
		const CSS_ID = "tongji-online-sidebar/panel.css";

		// 图标统一用 24×24 描边路径，颜色继承所在卡片，深浅色自动跟随主题。
		const ICONS = {
			clipboard: ["M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Z", "M8 6H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2", "M9 13l2 2 4-4"],
			layers: ["M12 3 3 8l9 5 9-5-9-5Z", "M3 13l9 5 9-5", "M3 17.5l9 5 9-5"],
			calendar: ["M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Z", "M4 10h16", "M8 3v4", "M16 3v4"],
			chart: ["M4 20V10", "M10 20V4", "M16 20v-6", "M22 20H2"],
			donut: ["M12 3a9 9 0 1 0 9 9", "M12 3v9h9"],
			layout: ["M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z", "M3 10h18", "M10 21V10"],
			book: ["M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 0 5 22V4.5Z", "M9 7h6"],
			card: ["M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z", "M3 10h18", "M7 15h4"],
			receipt: ["M6 3h12v18l-3-2-3 2-3-2-3 2V3Z", "M9 8h6", "M9 12h6"],
			file: ["M14 3v5h5", "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z", "M9 13h6", "M9 17h4"],
			mail: ["M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z", "M3.5 7.5 12 13l8.5-5.5"],
			cloud: ["M7 18a4 4 0 0 1-.4-7.98A5.5 5.5 0 0 1 17.4 9.5 3.5 3.5 0 0 1 17.5 18H7Z"],
			bolt: ["M13 2 4 14h6l-1 8 9-12h-6l1-8Z"],
			wrench: ["M15.5 4.5a4.5 4.5 0 0 0-5.9 5.7L4 15.8 8.2 20l5.6-5.6a4.5 4.5 0 0 0 5.7-5.9l-2.9 2.9-2.4-2.4 2.9-2.9Z"],
			ticket: ["M4 9V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6Z", "M12 8v8"],
			search: ["M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "M21 21l-4.3-4.3"],
			flask: ["M9 3h6", "M10 3v6L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9V3", "M7.5 14h9"],
			star: ["M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8L12 3.5Z"],
			video: ["M3 7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z", "M16 10l5-3v10l-5-3"],
			filter: ["M3 5h18", "M6 12h12", "M10 19h4"],
			idcard: ["M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z", "M8.2 10.6a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z", "M5.6 16c.6-1.7 1.9-2.6 3.4-2.6s2.8.9 3.4 2.6", "M15 10h4", "M15 14h4"],
			trophy: ["M8 4h8v4a4 4 0 0 1-8 0V4Z", "M8 6H5v2a3 3 0 0 0 3 3", "M16 6h3v2a3 3 0 0 1-3 3", "M12 12v4", "M10 20h4", "M10 20v-2h4v2"],
			bulb: ["M9 18h6", "M10 21h4", "M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"],
			sigma: ["M18 4H6l6 8-6 8h12"],
			chat: ["M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4V5Z", "M8 9h8", "M8 12.5h5"]
		};

		// 第一组：查询卡把指令填进新会话（走 tongji-campus 技能）；带 url 的改成外链卡，
		// 直接开浏览器。带 url 的那几张是因为技能里没有对应能力，填指令只会得到
		// 「没有这个功能」—— 与其让它落空，不如把用户送到 1 系统里能用的页面。
		const QUERIES = [
			{ icon: "clipboard", title: "近期作业", hint: "未来 7 天到期的作业与提交状态", prompt: "使用 tongji-campus 帮我看看未来七天截止的作业。" },
			{ icon: "layers", title: "课程列表", hint: "这学期在 Canvas 上的课程", prompt: "使用 tongji-campus 列出我这学期在 Canvas 上的课程。" },
			{ icon: "calendar", title: "本周课表", hint: "按教学周读取本科课表", prompt: "使用 tongji-campus 查一下我本周的课表。" },
			// 技能没有取成绩的接口（education.mjs 只有 notices/currentTerm/timetable），
			// 这两张直接给 1 系统的页面，别让指令落空。
			{ icon: "chart", title: "成绩查询", hint: "1系统 · 按学期看成绩与绩点", url: "https://1.tongji.edu.cn/myScoreQuery", keywords: "成绩 分数 绩点 gpa 排名 学期" },
			{ icon: "donut", title: "学分缺口", hint: "1系统 · 培养方案与学分完成情况", url: "https://1.tongji.edu.cn/myCultureScheme", keywords: "学分 培养方案 计划 缺口 必修 选修 完成情况" },
			// 校区和楼层是偏好，不是写死的配置：宿主会在 snapshot.prefs 里带，
			// Page 渲染时按当前配置重新生成提示词和说明。
			{ icon: "layout", id: "seats", title: "图书馆空位", hint: "图书馆当前空闲座位", prompt: "使用 tongji-campus 查一下图书馆现在有多少空位。" },
			{ icon: "book", title: "我的借阅", hint: "在借书目与应还日期", prompt: "使用 tongji-campus 查一下我现在的借阅和应还日期。" },
			{ icon: "card", title: "一卡通余额", hint: "校园卡账户当前余额", prompt: "使用 tongji-campus 查一下我的一卡通余额。" },
			{ icon: "receipt", title: "消费流水", hint: "按月汇总消费与充值", prompt: "使用 tongji-campus 看一下我这个月的一卡通消费流水。" },
			{ icon: "file", title: "电子成绩单", hint: "官方文件目录与获取入口", prompt: "使用 tongji-campus 帮我找一下官方电子成绩单的获取入口。" }
		];

		// 后面几组：外链入口卡，点击用系统浏览器打开。
		const SECTIONS = [
			{
				id: "teaching",
				title: "教务与校内课",
				note: "在浏览器中打开",
				items: [
					{ icon: "layout", title: "1系统", hint: "教学一体化：选课、成绩、培养计划", url: "https://1.tongji.edu.cn" },
					{ icon: "clipboard", title: "Canvas", hint: "课程作业、课件与提交状态", url: "https://canvas.tongji.edu.cn", keywords: "canvas lms 作业 课程 提交" },
					{ icon: "video", title: "智慧教学媒体", hint: "看录课与课件（look）", url: "https://look.tongji.edu.cn" },
					{ icon: "flask", title: "物理实验教学中心", hint: "大物实验选课、讲义与成绩", url: "https://mphylab.tongji.edu.cn/page/home/index" },
					{ icon: "file", title: "全自动大物实验", hint: "输入数据生成实验报告 PDF", url: "https://lab.tongji.sh", keywords: "lab 大物 大雾 物理实验 报告 typst 不确定度" },
					{ icon: "flask", title: "ilab 虚拟实验", hint: "虚拟实验平台", url: "https://www.ilab-x.com/" }
				]
			},
			{
				id: "exam",
				title: "考试与语言",
				note: "报名与成绩查询入口",
				items: [
					{ icon: "file", title: "四六级报名", hint: "CET 报名与准考证打印", url: "https://cet-bm.neea.edu.cn/", keywords: "cet 四六级 四级 六级 英语 报名 准考证" },
					{ icon: "chart", title: "四六级成绩查询", hint: "CET 成绩与成绩单", url: "https://cet.neea.edu.cn/", keywords: "cet 四六级 四级 六级 成绩 分数" },
					{ icon: "idcard", title: "国家普通话水平测试", hint: "报名与证书查询", url: "https://bm.cltt.org/", keywords: "普通话 二甲 证书 报名 测试" }
				]
			},
			{
				id: "mooc",
				title: "在线课程平台",
				note: "校外平台，账号多为学校统一导入",
				items: [
					{ icon: "book", title: "学习通", hint: "超星：课程资料、作业、签到", url: "https://i.chaoxing.com/base?ws=1" },
					{ icon: "video", title: "中国大学 MOOC", hint: "icourse163：慕课课程与测验", url: "https://www.icourse163.org/home.htm" },
					{ icon: "bulb", title: "智慧树", hint: "在线课程、见面课与作业", url: "https://hike-teaching-center.polymas.com/stu-hike/agent-course-hike/ai-course-center" },
					{ icon: "video", title: "NeoSchool", hint: "国际化课程：直播授课、作业提交与回放", url: "https://www.neoschool.com", keywords: "neoschool neoscholar 国际化 拔尖 科研训练 直播 回放 全英文 教授" },
					{ icon: "book", title: "FiF 智慧教学平台", hint: "外语课程：听说训练、作业与在线测试", url: "https://www.fifedu.com/", keywords: "fif fifedu 外研 外研社 外研讯飞 大学英语 听说 口语 听力 测试 视听说" }
				]
			},
			{
				id: "campus",
				title: "校园服务",
				note: "在浏览器中打开",
				items: [
					{ icon: "book", title: "图书馆", hint: "馆藏检索、数据库、座位预约", url: "https://www.lib.tongji.edu.cn" },
					{ icon: "calendar", title: "图书馆空间预约", hint: "研习室、讨论间预约", url: "https://space.tongji.edu.cn/h5/#/home" },
					{ icon: "ticket", title: "体育场馆预约", hint: "羽毛球、乒乓球等场地", url: "https://stadium.tongji.edu.cn" },
					{ icon: "layers", title: "一网通办", hint: "奖学金、助学金、勤工助学", url: "https://myportal.tongji.edu.cn" },
					{ icon: "bulb", title: "创新创业平台", hint: "SITP 项目申报与管理", url: "https://cxcy.tongji.edu.cn/pt/System/Home/Index" },
					{ icon: "chat", title: "人工智能服务平台", hint: "校级 AI 平台：对话与体验", url: "https://agi.tongji.edu.cn/experience/chat", keywords: "agi ai 人工智能 chat 对话 大模型" },
					{ icon: "mail", title: "同济邮箱", hint: "教育邮箱网页版", url: "https://mail.tongji.edu.cn/" },
					{ icon: "cloud", title: "同济云盘", hint: "云盘服务", url: "https://yunpan.tongji.edu.cn/" }
				]
			},
			{
				id: "life",
				title: "缴费与生活",
				note: "在浏览器中打开",
				items: [
					{ icon: "card", title: "财务处缴费", hint: "学费、住宿费及其他费用", url: "https://paycwc.tongji.edu.cn/payment/" },
					{ icon: "bolt", title: "宿舍购电", hint: "查电费余额、充值", url: "http://goudian.tongji.edu.cn/" },
					{ icon: "wrench", title: "后勤报修", hint: "报修、宽带、投诉", url: "https://tjhq.tongji.edu.cn" }
				]
			},
			{
				id: "academic",
				title: "学术资源",
				note: "在浏览器中打开",
				items: [
					{ icon: "search", title: "中国知网", hint: "中文期刊与学位论文", url: "https://www.cnki.net" },
					{ icon: "search", title: "Web of Science", hint: "英文引文数据库", url: "https://www.webofscience.com" },
					{ icon: "search", title: "万方数据", hint: "中文文献库", url: "https://www.wanfangdata.com.cn" },
					{ icon: "search", title: "Google Scholar", hint: "英文文献检索", url: "https://scholar.google.com" },
					{ icon: "search", title: "Semantic Scholar", hint: "AI 辅助论文检索", url: "https://www.semanticscholar.org" },
					{ icon: "sigma", title: "数学外卖", hint: "数院资料站：讲义、真题、经验", url: "https://tongjimath.github.io" }
				]
			},
			{
				id: "career",
				title: "升学与就业",
				note: "在浏览器中打开",
				items: [
					{ icon: "idcard", title: "学信网", hint: "学籍学历查询、在线验证报告", url: "https://www.chsi.com.cn" },
					{ icon: "trophy", title: "职业规划大赛", hint: "全国大学生职业规划大赛报名", url: "https://zgs.chsi.com.cn/center/enterprise/signup" }
				]
			},
			{
				id: "course",
				title: "选课与规划",
				note: "第三方站点，请勿在此输入统一认证密码",
				items: [
					{ icon: "star", title: "YOURTJ 选课社区", hint: "匿名选课评价", url: "https://xk.yourtj.de/" },
					{ icon: "chat", title: "YourTJ 论坛", hint: "选课、课程、校园话题讨论", url: "https://f.yourtj.de" },
					{ icon: "filter", title: "通济 选课系统", hint: "课程筛选工具", url: "https://course.f1justin.com/" },
					{ icon: "calendar", title: "同济排课助手", hint: "模拟选课流程", url: "https://xk.xialing.icu/" }
				]
			},
		];

		const GROUPS = [{ id: "query", title: "查询", note: "填指令的卡会把要求写进新会话；带 ↗ 的直接打开网页", items: QUERIES, kind: "query" }].concat(
			SECTIONS.map((section) => ({ id: section.id, title: section.title, note: section.note, items: section.items, kind: "link" }))
		);

		// short 是折叠条摘要里用的短名：条头只有一行，用 title 那种长名字会把一行挤爆。
		const DATA_SOURCES = [
			{ id: "canvas", icon: "clipboard", title: "Canvas 作业", short: "Canvas", hint: "近期截止与提交状态", url: "https://canvas.tongji.edu.cn" },
			{ id: "education", icon: "layers", title: "1系统公告", short: "1系统", hint: "通知与教学安排", url: "https://1.tongji.edu.cn" },
			{ id: "chaoxing", icon: "book", title: "学习通通知", short: "学习通", hint: "作业、考试、学习任务", url: "https://i.chaoxing.com/base?ws=1" },
			{ id: "mooc", icon: "video", title: "MOOC 课程", short: "MOOC", hint: "SPOC 进度与学期结束", url: "https://www.icourse163.org/home.htm" },
			{ id: "zhihuishu", icon: "bulb", title: "智慧树待办", short: "智慧树", hint: "待完成任务与截止时间", url: "https://hike-teaching-center.polymas.com/stu-hike/agent-course-hike/ai-course-center" }
		];

		// 尺寸全部由 DSH 主题变量推导，跟随字号设置与深浅色；毛玻璃用 backdrop-filter 叠在柔光背景上。
		const css = `
.to-tj-page{
  --tj-text:var(--dsh-content-font-size,14px);
  box-sizing:border-box;height:100%;overflow:auto;
  padding:0 clamp(20px,3.4vw,48px) 56px;
  font-family:var(--dsw-font-family,inherit);
  color:var(--dsw-alias-label-primary,#1a1a1a);
  background:
    radial-gradient(1100px 520px at 8% -8%, color-mix(in srgb, #4d93f8 14%, transparent), transparent 62%),
    radial-gradient(900px 460px at 96% -4%, color-mix(in srgb, #8f7bff 12%, transparent), transparent 58%),
    linear-gradient(180deg, #f2f5fa 0%, #f8fafc 46%, var(--dsw-alias-bg-base,#fff) 100%);
}
.to-tj-head{max-width:1000px;margin:0 auto;padding:clamp(24px,3.2vw,44px) 0 18px}
.to-tj-eyebrow{
  margin:0 0 10px;font-size:calc(var(--tj-text) - 1.5px);font-weight:600;letter-spacing:.09em;
  text-transform:uppercase;color:var(--dsw-alias-label-tertiary,#8a8a8a)
}
.to-tj-title{
  margin:0 0 10px;font-size:calc(var(--tj-text) + 14px);line-height:1.25;font-weight:650;letter-spacing:-.02em
}
.to-tj-sub{
  margin:0;max-width:64ch;font-size:calc(var(--tj-text) + 1.5px);line-height:1.75;
  color:var(--dsw-alias-label-secondary,#5f5f5f)
}
.to-tj-searchwrap{
  position:sticky;top:0;z-index:3;max-width:1000px;margin:0 auto 22px;padding:12px 0;
  /* 这里不能用不透明的 bg-base：页面顶部那层蓝紫柔光是 .to-tj-page 的背景，
     吸顶条一旦盖成实色，就会在柔光上切出一块"黑块"（上边缘是硬直线）。
     改成"上透明、下渐实"的毛玻璃：上边缘融进柔光，下沿仍能盖住滚动的内容。 */
  background:linear-gradient(180deg,
    transparent 0,
    color-mix(in srgb, var(--dsw-alias-bg-base,#fff) 62%, transparent) 26%,
    color-mix(in srgb, var(--dsw-alias-bg-base,#fff) 92%, transparent) 100%);
  backdrop-filter:blur(18px) saturate(150%);
  -webkit-backdrop-filter:blur(18px) saturate(150%);
  box-shadow:0 1px 0 color-mix(in srgb, var(--dsw-alias-border-l2,#0000001a) 100%, transparent)
}
.to-tj-search{position:relative}
.to-tj-search input{
  box-sizing:border-box;width:100%;height:46px;padding:0 96px 0 42px;
  border-radius:14px;font:inherit;font-size:calc(var(--tj-text) + 1px);
  color:var(--dsw-alias-label-primary,#1a1a1a);
  background:color-mix(in srgb, var(--dsw-alias-bg-layer-2,#fff) 88%, transparent);
  border:1px solid color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 85%, transparent);
  box-shadow:var(--dsw-shadow-lv1,0 2px 4px #0000000d), inset 0 1px 0 color-mix(in srgb, #fff 45%, transparent);
  outline:none;transition:border-color .16s ease,box-shadow .16s ease
}
.to-tj-search input::placeholder{color:var(--dsw-alias-label-tertiary,#8a8a8a)}
.to-tj-search input:focus{
  border-color:color-mix(in srgb, #4d93f8 55%, transparent);
  box-shadow:0 0 0 3px color-mix(in srgb, #4d93f8 18%, transparent)
}
.to-tj-search-icon{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--dsw-alias-label-tertiary,#8a8a8a);pointer-events:none}
.to-tj-search-meta{
  position:absolute;right:12px;top:50%;transform:translateY(-50%);
  display:flex;align-items:center;gap:8px;font-size:calc(var(--tj-text) - 1.5px);
  color:var(--dsw-alias-label-tertiary,#8a8a8a)
}
.to-tj-clear{
  display:grid;place-items:center;width:22px;height:22px;padding:0;border:none;cursor:pointer;
  border-radius:50%;color:var(--dsw-alias-label-secondary,#5f5f5f);
  background:color-mix(in srgb, var(--dsw-alias-label-primary,#111) 9%, transparent)
}
.to-tj-clear:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary,#111) 15%, transparent)}
.to-tj-empty{
  max-width:1000px;margin:30px auto;padding:36px 24px;text-align:center;
  border-radius:var(--dsw-radius-lg,16px);font-size:calc(var(--tj-text) + 1px);
  color:var(--dsw-alias-label-secondary,#5f5f5f);
  border:1px dashed color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 90%, transparent)
}
.to-tj-data-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.to-tj-data{
  box-sizing:border-box;display:flex;flex-direction:column;gap:10px;
  padding:16px 18px;border-radius:var(--dsw-radius-lg,16px);
  background:linear-gradient(158deg,
    color-mix(in srgb, var(--dsw-alias-bg-layer-2,#fff) 88%, transparent),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 58%, transparent));
  border:1px solid color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 85%, transparent);
  box-shadow:var(--dsw-shadow-lv1,0 2px 6px #0000000a), inset 0 1px 0 color-mix(in srgb, #fff 52%, transparent);
  -webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%)
}
.to-tj-data-head{display:flex;align-items:center;gap:10px}
.to-tj-data-title{min-width:0;flex:1}
.to-tj-data-title .to-tj-card-title{margin:0;font-size:calc(var(--tj-text) + 1.5px);font-weight:640}
.to-tj-data-title .to-tj-card-hint{margin:2px 0 0;font-size:calc(var(--tj-text) - 1px);line-height:1.5}
.to-tj-refresh{
  flex:none;cursor:pointer;border-radius:999px;padding:5px 12px;
  font:inherit;font-size:calc(var(--tj-text) - 1.5px);font-weight:560;
  color:var(--dsw-alias-label-secondary,#5f5f5f);
  background:color-mix(in srgb, var(--dsw-alias-label-primary,#111) 6%, transparent);
  border:1px solid color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 80%, transparent);
  transition:background .16s ease,color .16s ease
}
.to-tj-refresh:hover{background:color-mix(in srgb, var(--dsw-alias-label-primary,#111) 11%, transparent);color:var(--dsw-alias-label-primary,#1a1a1a)}
.to-tj-refresh:disabled{opacity:.55;cursor:default}
.to-tj-data-actions{flex:none;display:flex;align-items:center;gap:6px}
.to-tj-open{display:inline-flex;align-items:center;gap:3px;text-decoration:none}
.to-tj-open svg{width:10px;height:10px;opacity:.7}
.to-tj-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}
.to-tj-list-item{display:flex;align-items:flex-start;gap:8px}
.to-tj-list-dot{flex:none;width:5px;height:5px;margin-top:7px;border-radius:50%;background:color-mix(in srgb, var(--dsw-alias-brand-primary,#4d93f8) 70%, transparent)}
.to-tj-list-main{min-width:0;flex:1}
.to-tj-list-title{margin:0;font-size:calc(var(--tj-text) + .5px);line-height:1.5;overflow-wrap:anywhere}
.to-tj-list-meta{margin:1px 0 0;font-size:calc(var(--tj-text) - 1.5px);line-height:1.5;color:var(--dsw-alias-label-tertiary,#8a8a8a);overflow-wrap:anywhere}
.to-tj-list-open{flex:none;margin-top:2px;color:var(--dsw-alias-label-tertiary,#8a8a8a);text-decoration:none;opacity:.7}
.to-tj-list-open:hover{opacity:1;color:var(--dsw-alias-label-primary,#1a1a1a)}
.to-tj-data-note{margin:0;font-size:calc(var(--tj-text) - 1.5px);line-height:1.55;color:var(--dsw-alias-label-tertiary,#8a8a8a)}
.to-tj-more{align-self:flex-start;margin:0;padding:3px 0;border:0;background:none;cursor:pointer;font:inherit;font-size:calc(var(--tj-text) - 1.5px);line-height:1.5;color:var(--dsw-alias-label-secondary,#666);text-decoration:underline;text-decoration-color:color-mix(in srgb,currentColor 32%,transparent);text-underline-offset:2.5px;transition:color .16s ease}
.to-tj-more:hover{color:var(--dsw-alias-label-primary,#1a1a1a)}
.to-tj-data-error{margin:0;font-size:calc(var(--tj-text) - 1.5px);line-height:1.55;color:var(--dsw-alias-state-error-primary,#d33)}
.to-tj-data-empty{margin:0;font-size:calc(var(--tj-text) - 1.5px);line-height:1.6;color:var(--dsw-alias-label-tertiary,#8a8a8a)}
.to-tj-data-foot{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px}
/* 待办与查询合在一起的折叠条：收起时只有一行（标题 + 各来源数量 + 查询入口数 + 全部刷新），
   展开后条体里先铺五个来源的数据卡，虚线隔开再铺查询卡。 */
.to-tj-fold{
  box-sizing:border-box;
  /* 和普通节对齐：同样的 1000px 宽度、居中、同样的下边距，
     否则折叠条会顶到下一节标题上（之前的"粘连"就是这么来的）。 */
  max-width:1000px;margin:0 auto 30px;
  border-radius:var(--dsw-radius-lg,16px);
  border:1px solid color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 85%, transparent);
  background:linear-gradient(158deg,
    color-mix(in srgb, var(--dsw-alias-bg-layer-2,#fff) 78%, transparent),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 52%, transparent));
  -webkit-backdrop-filter:blur(30px) saturate(180%);backdrop-filter:blur(30px) saturate(180%)
}
.to-tj-fold-head{display:flex;align-items:center;gap:12px;padding:12px 16px;flex-wrap:wrap}
.to-tj-fold-toggle{
  display:flex;align-items:center;gap:8px;min-width:0;flex:1;
  margin:0;padding:0;border:0;background:none;cursor:pointer;
  font:inherit;color:inherit;text-align:left
}
.to-tj-fold-caret{flex:none;display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;color:var(--dsw-alias-label-tertiary,#8a8a8a);transition:transform .18s ease}
.to-tj-fold-caret[data-open="true"]{transform:rotate(180deg)}
.to-tj-fold-label{flex:none;font-size:calc(var(--tj-text) + .5px);font-weight:620;letter-spacing:-.01em}
.to-tj-fold-sum{
  flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  font-size:calc(var(--tj-text) - 1.5px);line-height:1.5;
  color:var(--dsw-alias-label-tertiary,#8a8a8a)
}
/* 标题和摘要之间加一道细竖线，避免两个字号不同的文本直接贴在一起显得糊。 */
.to-tj-fold-sum::before{
  content:"";display:inline-block;width:1px;height:11px;margin-right:10px;
  vertical-align:-1px;background:color-mix(in srgb, var(--dsw-alias-label-tertiary,#8a8a8a) 42%, transparent)
}
.to-tj-fold-toggle:hover .to-tj-fold-label{color:var(--dsw-alias-brand-primary,#4d93f8)}
.to-tj-fold-actions{display:flex;align-items:center;gap:12px;flex:none;margin-left:auto}
.to-tj-fold-note{margin:0 0 12px;font-size:calc(var(--tj-text) - 1.5px);line-height:1.55;color:var(--dsw-alias-label-tertiary,#8a8a8a)}
.to-tj-fold-body{padding:0 16px 16px;border-top:1px solid color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 70%, transparent);padding-top:16px}
.to-tj-fold-body .to-tj-data-error{margin:0 0 10px}
/* 折叠体里分两块：待办数据卡 + 快捷入口。中间用一条虚线分开，
   两块各自带一个小标题，避免卡片网格直接叠在一起看不出边界。 */
.to-tj-subblock + .to-tj-subblock{
  margin-top:20px;padding-top:18px;
  border-top:1px dashed color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 80%, transparent)
}
.to-tj-subblock-head{display:flex;align-items:baseline;gap:10px;margin:0 0 14px;flex-wrap:wrap}
.to-tj-subblock-title{margin:0;font-size:calc(var(--tj-text) - .5px);font-weight:600;letter-spacing:-.005em}
.to-tj-subblock-meta{margin:0;font-size:calc(var(--tj-text) - 1.5px);line-height:1.5;color:var(--dsw-alias-label-tertiary,#8a8a8a)}
@media (max-width:720px){
  .to-tj-fold-head{gap:8px}
  .to-tj-fold-sum{white-space:normal}
  .to-tj-fold-actions{width:100%;margin-left:0;justify-content:space-between}
}
/* 深色下这块的背景本来就很透，再叠半透明会糊成一片，压低一点亮度并加一条内描边。 */
body[data-ds-dark-theme] .to-tj-fold{
  background:linear-gradient(158deg,
    color-mix(in srgb, var(--dsw-alias-bg-layer-2,#1c1c1e) 72%, transparent),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1,#141416) 46%, transparent));
  box-shadow:inset 0 1px 0 color-mix(in srgb, #fff 6%, transparent)
}
body[data-ds-dark-theme] .to-tj-fold-body{border-top-color:color-mix(in srgb, #fff 10%, transparent)}
body[data-ds-dark-theme] .to-tj-subblock + .to-tj-subblock{border-top-color:color-mix(in srgb, #fff 9%, transparent)}
.to-tj-section{max-width:1000px;margin:0 auto 30px}
.to-tj-section-head{display:flex;align-items:baseline;gap:10px;margin:0 0 14px;flex-wrap:wrap}
.to-tj-section-title{margin:0;font-size:calc(var(--tj-text) + 2.5px);font-weight:640;letter-spacing:-.01em}
.to-tj-section-note{margin:0;font-size:calc(var(--tj-text) - 1.5px);color:var(--dsw-alias-label-tertiary,#8a8a8a)}
.to-tj-grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(272px,1fr))}
.to-tj-card{
  box-sizing:border-box;
  position:relative;display:flex;gap:14px;align-items:flex-start;width:100%;
  padding:20px 22px;border-radius:var(--dsw-radius-lg,16px);
  text-align:left;cursor:pointer;color:inherit;font:inherit;text-decoration:none;
  background:linear-gradient(158deg,
    color-mix(in srgb, var(--dsw-alias-bg-layer-2,#fff) 88%, transparent),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1,#fff) 58%, transparent));
  border:1px solid color-mix(in srgb, var(--dsw-alias-border-l3,#0000001f) 85%, transparent);
  box-shadow:var(--dsw-shadow-lv2,0 4px 12px #0000000a), inset 0 1px 0 color-mix(in srgb, #fff 52%, transparent);
  -webkit-backdrop-filter:blur(30px) saturate(180%);
  backdrop-filter:blur(30px) saturate(180%);
  transition:transform .2s cubic-bezier(.22,.61,.36,1),box-shadow .2s ease,border-color .2s ease,background .2s ease
}
.to-tj-card:hover{
  transform:translateY(-2px);
  border-color:color-mix(in srgb, var(--dsw-alias-brand-primary,#111) 26%, transparent);
  box-shadow:var(--dsw-shadow-lv3,0 12px 32px #00000014), inset 0 1px 0 color-mix(in srgb, #fff 62%, transparent)
}
.to-tj-card:active{transform:translateY(0) scale(.996)}
.to-tj-card:focus-visible{outline:2px solid color-mix(in srgb, #4d93f8 70%, transparent);outline-offset:2px}
.to-tj-glyph{
  flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;
  color:var(--dsw-alias-brand-primary,#111);
  background:color-mix(in srgb, var(--dsw-alias-brand-primary,#111) 8%, transparent);
  border:1px solid color-mix(in srgb, var(--dsw-alias-border-l4,#00000029) 70%, transparent)
}
.to-tj-body{min-width:0;flex:1}
.to-tj-card-title{
  margin:0 0 5px;font-size:calc(var(--tj-text) + 2.5px);font-weight:620;line-height:1.35;letter-spacing:-.01em
}
.to-tj-card-hint{
  margin:0;font-size:calc(var(--tj-text) + .5px);line-height:1.6;color:var(--dsw-alias-label-secondary,#5f5f5f)
}
.to-tj-arrow{
  flex:none;align-self:flex-start;margin-left:auto;margin-top:2px;
  opacity:0;transform:translateX(-3px);
  color:var(--dsw-alias-label-tertiary,#8a8a8a);transition:opacity .18s ease,transform .18s ease
}
.to-tj-card--query .to-tj-arrow{align-self:flex-end;margin-top:0}
.to-tj-card:hover .to-tj-arrow{opacity:1;transform:translateX(0)}
.to-tj-card--link .to-tj-arrow{opacity:.45;transform:none}
.to-tj-card--link:hover .to-tj-arrow{opacity:1}
.to-tj-foot{
  max-width:1000px;margin:8px auto 0;font-size:calc(var(--tj-text) - 1.5px);line-height:1.7;
  color:var(--dsw-alias-label-tertiary,#8a8a8a)
}
body[data-ds-dark-theme] .to-tj-page{
  background:
    radial-gradient(1100px 520px at 8% -8%, color-mix(in srgb, #4d93f8 18%, transparent), transparent 62%),
    radial-gradient(900px 460px at 96% -4%, color-mix(in srgb, #8f7bff 14%, transparent), transparent 58%),
    var(--dsw-alias-bg-base,#111)
}
body[data-ds-dark-theme] .to-tj-card{
  background:linear-gradient(158deg,
    color-mix(in srgb, var(--dsw-alias-bg-layer-2,#1c1c1e) 78%, transparent),
    color-mix(in srgb, var(--dsw-alias-bg-layer-1,#161618) 46%, transparent));
  box-shadow:var(--dsw-shadow-lv2,0 4px 12px #00000040), inset 0 1px 0 color-mix(in srgb, #fff 9%, transparent)
}
body[data-ds-dark-theme] .to-tj-card:hover{
  box-shadow:var(--dsw-shadow-lv3,0 12px 32px #00000060), inset 0 1px 0 color-mix(in srgb, #fff 14%, transparent)
}
body[data-ds-dark-theme] .to-tj-searchwrap{
  /* 深色下柔光更弱、实色块更扎眼：上沿更透，模糊拉大 */
  background:linear-gradient(180deg,
    transparent 0,
    color-mix(in srgb, var(--dsw-alias-bg-base,#111) 46%, transparent) 30%,
    color-mix(in srgb, var(--dsw-alias-bg-base,#111) 88%, transparent) 100%);
  backdrop-filter:blur(22px) saturate(160%);
  -webkit-backdrop-filter:blur(22px) saturate(160%)
}
body[data-ds-dark-theme] .to-tj-search input{
  box-shadow:var(--dsw-shadow-lv1,0 2px 4px #00000040), inset 0 1px 0 color-mix(in srgb, #fff 8%, transparent)
}
@media (prefers-reduced-motion:reduce){
  .to-tj-card,.to-tj-arrow,.to-tj-search input{transition:none}
}
`;

		// 样式表只插一份，所以插 CSS 的逻辑不能绑在 React 生命周期上。
		function ensureCss() {
			if (typeof document === "undefined") return;
			if (document.querySelector(`style[data-plugin-css="${CSS_ID}"]`)) return;
			const tag = document.createElement("style");
			tag.dataset.plugin = "tongji-online-sidebar";
			tag.dataset.pluginCss = CSS_ID;
			tag.textContent = css;
			document.head.appendChild(tag);
		}

		function useCss() {
			React.useEffect(() => {
				ensureCss();
			}, []);
		}

		function Glyph({ name, size }) {
			const px = size ?? 20;
			return h(
				"svg",
				{ width: px, height: px, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
				(ICONS[name] ?? ICONS.file).map((d, index) => h("path", { key: index, d }))
			);
		}

		function Chevron() {
			return h(
				"svg",
				{ width: 14, height: 14, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
				h("path", { d: "M9 6l6 6-6 6" })
			);
		}

		function ExternalArrow() {
			return h(
				"svg",
				{ width: 13, height: 13, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
				h("path", { d: "M14 4h6v6" }),
				h("path", { d: "M20 4l-9 9" }),
				h("path", { d: "M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" })
			);
		}

		function PanelIcon({ size }) {
			return h(
				"svg",
				{ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
				h("path", { d: "M12 3 2 8l10 5 10-5-10-5Z" }),
				h("path", { d: "M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" })
			);
		}

		function apply(ctx) {
			// 所有查询卡共用同一个专属会话：第一次点击时建一个，把 id 记在 localStorage，
			// 之后每次都切回这个会话，只替换它的输入框内容。
			//
			// 不用 startSession：它每次都会 connectBlank 开一个新会话（还会 reuse 掉一个空白会话），
			// 而且内部 beginNavigation 之后如果外部再调 selectPanel 会把整条流程 abort 掉。
			// 这里改用 openSession（同步 retain + selectPanel(null)，不经过 navigation）
			// 再直接往该会话的输入 shell 里 setDraft。
			const SESSION_KEY = "tongji-online-sidebar/session-id";
			const SESSION_TITLE = "同济校园助手";

			const readStoredSession = () => {
				try {
					return localStorage.getItem(SESSION_KEY) ?? "";
				} catch {
					return "";
				}
			};
			const storeSession = (id) => {
				try {
					localStorage.setItem(SESSION_KEY, id);
				} catch {
					/* 隐私模式下写不进去就退化成每次重建，不影响功能 */
				}
			};

			// 新会话必须落在某个 workspace 里，否则侧栏列表里看不见。
			// 按"该 workspace 内最新会话的 updatedAt"挑最近用过的那个（无会话时退回 createdAt）。
			const pickWorkspace = () => {
				const workspaces = ctx.get?.("workspaces") ?? ctx.workspaces;
				const items = workspaces?.list?.getSnapshot()?.items ?? [];
				if (items.length === 0) return undefined;
				const sessions = ctx.sessions?.list?.getSnapshot() ?? { byId: {} };
				let best;
				let bestAt = Number.NEGATIVE_INFINITY;
				for (const workspace of items) {
					let latest = Number.NEGATIVE_INFINITY;
					for (const id of workspace.sessionIds ?? []) {
						const summary = sessions.byId?.[id];
						if (summary) latest = Math.max(latest, summary.updatedAt ?? 0);
					}
					// 没有会话的 workspace 用最近变动时间兜底（updatedAt 比 createdAt 更贴近"刚用过"）
					if (latest === Number.NEGATIVE_INFINITY) latest = Date.parse(workspace.updatedAt ?? workspace.createdAt ?? "") || 0;
					if (best === undefined || latest > bestAt) {
						best = workspace;
						bestAt = latest;
					}
				}
				return best;
			};

			const createSession = async () => {
				const workspace = pickWorkspace();
				const id = await ctx.sessions.create(workspace ? { workspaceId: workspace.workspaceId } : {});
				storeSession(id);
				ctx.sessions.rename(id, SESSION_TITLE).catch(() => {
					/* 改名失败不影响使用，标题先空着 */
				});
				return id;
			};

			let pending;
			const ensureSession = async () => {
				const stored = readStoredSession();
				if (stored !== "") {
					const ids = ctx.sessions?.list?.getSnapshot()?.ids ?? [];
					if (ids.includes(stored)) {
						try {
							ctx.uiWorkspace.openSession(stored);
							return stored;
						} catch (error) {
							console.warn("tongji-online-sidebar: 打开既有会话失败，重建", error);
						}
					}
					// 会话被删掉或归档了，下面重建一个
				}
				if (pending !== undefined) return pending;
				pending = createSession().finally(() => {
					pending = undefined;
				});
				const id = await pending;
				ctx.uiWorkspace.openSession(id);
				return id;
			};

			const openPrompt = (prompt) => {
				void (async () => {
					try {
						const id = await ensureSession();
						const shell = ctx.conversation?.input?.shell?.(id);
						if (shell === undefined) throw new Error(`没有拿到会话 ${id} 的输入框`);
						shell.setDraft(prompt);
						try {
							// 会话可能还没挂载输入框，把草稿落盘，这样下次打开也还在
							shell.persistCurrentDraft();
						} catch {
							/* 持久化失败不影响本次填入 */
						}
						try {
							// 面板刚关掉时输入框可能还没挂载，拿不到编辑器就跳过聚焦
							shell.focus();
						} catch {
							/* 聚焦失败不影响草稿已经写入 */
						}
					} catch (error) {
						console.warn("tongji-online-sidebar:", error);
					}
				})();
			};

			function QueryCard({ item }) {
				return h(
					"button",
					{ type: "button", className: "to-tj-card to-tj-card--query", onClick: () => openPrompt(item.prompt) },
					h("span", { className: "to-tj-glyph" }, h(Glyph, { name: item.icon })),
					h(
						"span",
						{ className: "to-tj-body" },
						h("p", { className: "to-tj-card-title" }, item.title),
						h("p", { className: "to-tj-card-hint" }, item.hint)
					),
					h("span", { className: "to-tj-arrow" }, h(Chevron))
				);
			}

			function LinkCard({ item }) {
				return h(
					"a",
					{
						className: "to-tj-card to-tj-card--link",
						href: item.url,
						target: "_blank",
						rel: "noreferrer noopener",
						title: item.url
					},
					h("span", { className: "to-tj-glyph" }, h(Glyph, { name: item.icon })),
					h(
						"span",
						{ className: "to-tj-body" },
						h("p", { className: "to-tj-card-title" }, item.title),
						h("p", { className: "to-tj-card-hint" }, item.hint)
					),
					h("span", { className: "to-tj-arrow" }, h(ExternalArrow))
				);
			}

			// 普通一节：标题 + 说明 + 卡片网格。查询组已经并进折叠条了，这里不再有折叠分支。
			function Section({ title, note, items, kind }) {
				const CardFor = (item) => (kind === "link" || item.url ? LinkCard : QueryCard);
				const grid = h("div", { className: "to-tj-grid" }, items.map((item) => h(CardFor(item), { key: item.title, item })));
				return h(
					"section",
					{ className: "to-tj-section" },
					h(
						"div",
						{ className: "to-tj-section-head" },
						h("h2", { className: "to-tj-section-title" }, title),
						note ? h("p", { className: "to-tj-section-note" }, note) : null
					),
					grid
				);
			}

			function CloseIcon() {
				return h(
					"svg",
					{ width: 11, height: 11, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", "aria-hidden": "true" },
					h("path", { d: "M6 6l12 12" }),
					h("path", { d: "M18 6L6 18" })
				);
			}

			// 时间戳统一显示成「MM-DD HH:MM」（本地时区）。数据卡的更新时间、
			// 待办条目的截止时间都用它，别各写一份。
			function formatClock(iso) {
				const at = Date.parse(iso ?? "");
				if (!Number.isFinite(at)) return "";
				const d = new Date(at);
				const pad = (n) => String(n).padStart(2, "0");
				return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
			}

			const LIST_PREVIEW = 5;

			function DataCard({ source, state, busy, onRefresh }) {
				const entry = state?.sources?.[source.id];
				const items = Array.isArray(entry?.items) ? entry.items : [];
				const updated = state?.updatedAt?.[source.id];
				// Canvas 一次能扫出十几项作业，只露 5 项会让人以为就这么多，给个展开。
				const [expanded, setExpanded] = React.useState(false);
				const shown = expanded ? items : items.slice(0, LIST_PREVIEW);
				const hidden = items.length - shown.length;
				return h(
					"article",
					{ className: "to-tj-data" },
					h(
						"div",
						{ className: "to-tj-data-head" },
						h("span", { className: "to-tj-glyph" }, h(Glyph, { name: source.icon })),
						h(
							"div",
							{ className: "to-tj-data-title" },
							h("p", { className: "to-tj-card-title" }, source.title),
							h("p", { className: "to-tj-card-hint" }, entry ? `${items.length} 项 · ${formatClock(updated) || "未更新"}` : source.hint)
						),
						h(
							"div",
							{ className: "to-tj-data-actions" },
							// 数据卡只列待办，本身没有入口。给它配一个"去网页看"的按钮，
							// 不然像学习通这种待办指向站内的，只能自己去开浏览器。
							source.url
								? h(
										"a",
										{
											className: "to-tj-refresh to-tj-open",
											href: source.url,
											target: "_blank",
											rel: "noreferrer noopener",
											title: source.url
										},
										"网页",
										h(ExternalArrow)
									)
								: null,
							h(
								"button",
								{
									type: "button",
									className: "to-tj-refresh",
									disabled: busy !== null,
									onClick: () => onRefresh(source.id)
								},
								busy === source.id ? "刷新中…" : "刷新"
							)
						)
					),
					entry?.error ? h("p", { className: "to-tj-data-error" }, entry.error) : null,
					shown.length
						? h(
								"ul",
								{ className: "to-tj-list" },
								shown.map((row, index) =>
									h(
										"li",
										{ className: "to-tj-list-item", key: `${source.id}-${index}` },
										h("span", { className: "to-tj-list-dot" }),
										h(
											"div",
											{ className: "to-tj-list-main" },
											h("p", { className: "to-tj-list-title" }, row.title),
											h(
												"p",
												{ className: "to-tj-list-meta" },
												[row.meta, formatClock(row.due), row.extra].filter(Boolean).join(" · ")
											)
										),
										row.url
											? h(
													"a",
													{ className: "to-tj-list-open", href: row.url, target: "_blank", rel: "noreferrer noopener", title: "打开" },
													h(ExternalArrow)
												)
											: null
									)
								)
							)
						: null,
					entry && !entry.error && items.length === 0 ? h("p", { className: "to-tj-data-empty" }, "没有待办，干净。") : null,
					!entry ? h("p", { className: "to-tj-data-empty" }, "还没拉过数据，点右上角刷新。") : null,
					hidden > 0 || (expanded && items.length > LIST_PREVIEW)
						? h(
								"button",
								{
									type: "button",
									className: "to-tj-more",
									onClick: () => setExpanded((value) => !value)
								},
								expanded ? "收起" : `展开全部 ${items.length} 项`
							)
						: null,
					entry?.note ? h("p", { className: "to-tj-data-note" }, entry.note) : null
				);
			}

			// 可折叠区块：收起时只留一行（标题 + 摘要 + 右侧动作），展开后才铺开内容。
			// 展开状态按 key 存在 localStorage，下次进面板保持上次的选择。
			// 「待办与公告」和「查询」两块都用它，保证两处样式与交互完全一致。
			function Fold({ foldKey, label, summary, actions, children, defaultOpen = false }) {
				const [open, setOpen] = React.useState(() => {
					try {
						const raw = window.localStorage.getItem(`tongji-online-sidebar/fold/${foldKey}`);
						return raw === null ? defaultOpen : raw === "1";
					} catch {
						return defaultOpen;
					}
				});
				const toggle = React.useCallback(() => {
					setOpen((value) => {
						const next = !value;
						try {
							window.localStorage.setItem(`tongji-online-sidebar/fold/${foldKey}`, next ? "1" : "0");
						} catch {}
						return next;
					});
				}, [foldKey]);

				return h(
					"div",
					{ className: "to-tj-fold", "data-open": open ? "true" : "false" },
					h(
						"div",
						{ className: "to-tj-fold-head" },
						h(
							"button",
							{
								type: "button",
								className: "to-tj-fold-toggle",
								"aria-expanded": open ? "true" : "false",
								onClick: toggle,
								title: open ? `收起${label}` : `展开${label}`
							},
							h("span", { className: "to-tj-fold-caret", "data-open": open ? "true" : "false" }, h(CaretIcon)),
							h("span", { className: "to-tj-fold-label" }, label),
							summary ? h("span", { className: "to-tj-fold-sum" }, summary) : null
						),
						actions ? h("div", { className: "to-tj-fold-actions" }, actions) : null
					),
					open ? h("div", { className: "to-tj-fold-body" }, children) : null
				);
			}

			// 折叠体里的第一块：五个来源的数据卡 + 全部刷新。
			function DigestCards({ data, busy, onRefresh, loadError }) {
				const errorCount = DATA_SOURCES.filter((source) => data?.sources?.[source.id]?.error).length;
				return h(
					"div",
					{ className: "to-tj-subblock" },
					h(
						"div",
						{ className: "to-tj-subblock-head" },
						h("h3", { className: "to-tj-subblock-title" }, "待办与公告"),
						errorCount ? h("p", { className: "to-tj-subblock-meta" }, `${errorCount} 个来源出错`) : null
					),
					loadError ? h("p", { className: "to-tj-data-error" }, loadError) : null,
					h(
						"div",
						{ className: "to-tj-data-grid" },
						DATA_SOURCES.map((source) => h(DataCard, { key: source.id, source, state: data, busy, onRefresh }))
					)
				);
			}

			// 折叠体里的第二块：查询卡。原来它自己是一节，现在并进同一个折叠条，
			// 中间用虚线隔开，两块各带小标题，不会糊成一片。
			function QueryCards({ items, note }) {
				const CardFor = (item) => (item.url ? LinkCard : QueryCard);
				return h(
					"div",
					{ className: "to-tj-subblock" },
					h(
						"div",
						{ className: "to-tj-subblock-head" },
						h("h3", { className: "to-tj-subblock-title" }, "查询"),
						note ? h("p", { className: "to-tj-subblock-meta" }, note) : null
					),
					h("div", { className: "to-tj-grid" }, items.map((item) => h(CardFor(item), { key: item.title, item })))
				);
			}

			function CaretIcon() {
				return h(
					"svg",
					{ width: 12, height: 12, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" },
					h("path", { d: "M6 9l6 6 6-6" })
				);
			}

			function Page() {
				useCss();
				const [query, setQuery] = React.useState("");
				const inputRef = React.useRef(null);

				React.useEffect(() => {
					const onKeyDown = (event) => {
						const target = event.target;
						const tag = target && target.tagName;
						if (tag === "INPUT" || tag === "TEXTAREA" || (target && target.isContentEditable)) return;
						if (event.key === "/" && !event.metaKey && !event.ctrlKey) {
							event.preventDefault();
							if (inputRef.current) inputRef.current.focus();
						}
					};
					window.addEventListener("keydown", onKeyDown);
					return () => window.removeEventListener("keydown", onKeyDown);
				}, []);

				const [data, setData] = React.useState(null);
				const [busy, setBusy] = React.useState(null);
				const [loadError, setLoadError] = React.useState("");

				const loadData = React.useCallback(async () => {
					try {
						const response = await fetch("/tongji/data", { headers: { accept: "application/json" } });
						if (!response.ok) throw new Error(`HTTP ${response.status}`);
						const snapshot = await response.json();
						setData(snapshot);
						setLoadError("");
					} catch (error) {
						setLoadError(`读取缓存失败：${error?.message ?? error}`);
					}
				}, []);

				React.useEffect(() => {
					loadData();
				}, [loadData]);

				const refresh = React.useCallback(async (source) => {
					setBusy(source);
					try {
						const response = await fetch("/tongji/refresh", {
							method: "POST",
							headers: { "content-type": "application/json" },
							body: JSON.stringify({ source })
						});
						if (!response.ok) throw new Error(`HTTP ${response.status}`);
						const snapshot = await response.json();
						setData(snapshot);
						setLoadError("");
					} catch (error) {
						setLoadError(`刷新失败：${error?.message ?? error}`);
					} finally {
						setBusy(null);
					}
				}, []);

				const keyword = query.trim().toLowerCase();
				const resolveItem = (item) => {
					if (item.id !== "seats") return item;
					const campus = data?.prefs?.seatCampus ?? "";
					const floor = data?.prefs?.seatFloor ?? "";
					if (!campus) return item;
					const place = `${campus}图书馆${floor}`;
					return {
						...item,
						hint: `${place}当前空闲座位`,
						prompt: `使用 tongji-campus 查一下${place}现在有多少空位${floor ? "" : "，各楼层都看一下"}。`
					};
				};
				const allGroups = GROUPS.map((group) => ({ ...group, items: group.items.map(resolveItem) }));
				const groups = allGroups.map((group) => ({
					id: group.id,
					title: group.title,
					note: group.note,
					kind: group.kind,
					items: keyword
						? group.items.filter((item) => `${item.title} ${item.hint} ${group.title} ${item.keywords ?? ""}`.toLowerCase().includes(keyword))
						: group.items
				})).filter((group) => group.items.length > 0);
				const total = groups.reduce((sum, group) => sum + group.items.length, 0);
				const allCount = allGroups.reduce((sum, group) => sum + group.items.length, 0);

				// 查询组单独拎出来并进折叠条，其余组照旧一节一节铺。
				const queryGroup = groups.find((group) => group.kind === "query") ?? null;
				const otherGroups = groups.filter((group) => group.kind !== "query");

				// 条头摘要只放「有多少事要做」，不放每张卡的细节：
				// 没拉过的来源不占字（否则五个「未拉取」就占满一行），出错的单独点名，
				// 有数据的按数量排。查询入口数放最后。
				const ready = DATA_SOURCES.filter((source) => data?.sources?.[source.id] && !data.sources[source.id].error);
				const errorSources = DATA_SOURCES.filter((source) => data?.sources?.[source.id]?.error);
				const totalItems = ready.reduce((sum, source) => {
					const items = data.sources[source.id].items;
					return sum + (Array.isArray(items) ? items.length : 0);
				}, 0);
				const parts = [];
				if (!data) parts.push("还没拉取");
				else if (totalItems) parts.push(`${totalItems} 条待办`);
				else if (ready.length === DATA_SOURCES.length) parts.push("没有待办");
				if (errorSources.length) parts.push(`${errorSources.map((source) => source.short).join("、")} 出错`);
				const queryCount = queryGroup?.items.length ?? 0;
				if (queryCount) parts.push(`${queryCount} 个入口`);
				const foldSummary = parts.join(" · ");

				return h(
					"div",
					{ className: "to-tj-page" },
					h(
						"header",
						{ className: "to-tj-head" },
						h("p", { className: "to-tj-eyebrow" }, "Tongji Online"),
						h("h1", { className: "to-tj-title" }, "同济校园助手"),
						h("p", { className: "to-tj-sub" }, "查询卡会把指令填进「同济校园助手」这个会话的输入框，回车执行；入口卡会用系统浏览器打开对应网站。")
					),
					h(
						"div",
						{ className: "to-tj-searchwrap" },
						h(
							"div",
							{ className: "to-tj-search" },
							h("span", { className: "to-tj-search-icon" }, h(Glyph, { name: "search", size: 17 })),
							h("input", {
								ref: inputRef,
								type: "text",
								value: query,
								placeholder: "搜索功能或站点，例如：成绩、图书馆、邮箱",
								"aria-label": "搜索功能或站点",
								onChange: (event) => setQuery(event.target.value),
								onKeyDown: (event) => {
									if (event.key === "Escape") setQuery("");
								}
							}),
							h(
								"div",
								{ className: "to-tj-search-meta" },
								h("span", null, keyword ? `${total} / ${allCount}` : `${allCount} 项`),
								keyword
									? h(
											"button",
											{ type: "button", className: "to-tj-clear", onClick: () => setQuery(""), title: "清除", "aria-label": "清除搜索" },
											h(CloseIcon)
										)
									: null
							)
						)
					),
					// 待办与查询合成一个折叠条：条头一行（标题 + 摘要 + 全部刷新），
					// 条体里先是五个来源的数据卡，虚线隔开后再是查询卡。
					keyword
						? null
						: h(
								Fold,
								{
									foldKey: "digest",
									label: "待办与查询",
									summary: foldSummary,
									actions: h(
										"button",
										{
											type: "button",
											className: "to-tj-refresh",
											disabled: busy !== null,
											onClick: () => refresh("all"),
											title: "刷新全部来源"
										},
										busy === "all" ? "刷新中…" : "全部刷新"
									),
									defaultOpen: true
								},
								h(DigestCards, { data, busy, onRefresh: refresh, loadError }),
								queryGroup ? h(QueryCards, { items: queryGroup.items, note: queryGroup.note }) : null
							),
					// 搜索时折叠条整块不渲染，命中的查询卡直接铺出来，别把结果藏进折叠里。
					keyword && queryGroup ? h(QueryCards, { items: queryGroup.items, note: queryGroup.note }) : null,
					otherGroups.map((group) =>
						h(Section, { key: group.id, title: group.title, note: group.note, items: group.items, kind: group.kind })
					),
					groups.length === 0
						? h("p", { className: "to-tj-empty" }, `没有匹配「${query.trim()}」的条目，换个关键词试试。`)
						: null,
					h("p", { className: "to-tj-foot" }, "查询数据来自同济官网，登录态只保存在本机。入口链接整理自 tongji.icu 导航站，第三方站点请勿输入统一认证密码。按 / 可聚焦搜索框。")
				);
			}

			ctx.effect(
				() =>
					ctx.slots.inject("main", () =>
						ctx.slots.register({ name: "main", key: PANEL_ID, label: "同济校园助手" }, Page)
					),
				"tongji-online-sidebar: panel page"
			);
			ctx.effect(
				() =>
					ctx.slots.inject("sidebar.panellist", () =>
						ctx.slots.register({ name: "sidebar.panellist", id: PANEL_ID, order: 5, label: "同济校园助手" }, PanelIcon)
					),
				"tongji-online-sidebar: panel icon"
			);
		}

		exports.apply = apply;
		// sessions 用来建并定位那个专属会话，conversation 用来往它的输入框写草稿。
		// workspaces 只是用来挑一个落脚的目录，拿不到就退回不带 workspace 建会话，
		// 所以走 ctx.get 而不是 inject —— inject 缺一个服务整个面板都挂不上。
		exports.inject = ["slots", "uiWorkspace", "layout", "sessions", "conversation"];
		return module.exports;
	}
});
