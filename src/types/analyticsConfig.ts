export type AnalyticsConfig = {
	googleAnalyticsId?: string; // Google Analytics ID
	microsoftClarityId?: string; // Microsoft Clarity ID
	umamiAnalytics?: {
		websiteId?: string; // Umami Website ID
		scriptUrl?: string; // Umami JS地址，支持使用自建
		replaysScriptUrl?: string; // Umami 会话回放脚本地址
		trackOutboundLinks?: boolean; // 是否追踪出站链接点击事件，默认 true
		collectWebVitals?: boolean; // 是否自动收集访客浏览器核心网页指标，默认 false
		replays?: {
			enabled?: boolean; // 是否启用会话回放，默认 false
			sampleRate?: number; // 录制会话采样率，范围 0-1，默认 0.15
			maskLevel?: "moderate" | "strict"; // 隐私遮罩级别，默认 moderate
			maxDuration?: number; // 单次录制最大时长（毫秒），默认 300000
			blockSelector?: string; // 需要完全排除录制的元素 CSS 选择器
		};
	};
	la51Analytics?: {
		Id?: string; // 51la 统计 ID
		sdkUrl?: string; // 自定义 SDK 地址，防止 DNS 污染，默认为 "//sdk.51.la/js-sdk-pro.min.js"
		ck?: string; // 多个统计 ID 的数据分离标识，默认与 id 相同
		autoTrack?: boolean; // 开启事件分析功能，默认 true
		hashMode?: boolean; // 单页面应用统计（Vue/React 等），默认 false
		screenRecord?: boolean; // 开启网站录屏功能，默认 true
	};
	/**
	 * 自建访客统计（visitor-analytics 服务）。
	 * 记录访客 IP、访问路径、来源、设备、停留时长、滚动/复制/外链点击等操作，
	 * 并在看板里按天统计访客数（UV）与浏览量（PV）。
	 */
	visitorStats?: {
		enable?: boolean; // 总开关，默认 false
		endpoint?: string; // 统计服务地址，如 "https://stats.example.com"（不要带结尾斜杠）
		siteId?: string; // 站点标识，多站点共用一个服务时用来区分，默认 "default"
		showCounter?: boolean; // 页脚是否展示访客数，默认 true
		trackOutbound?: boolean; // 是否记录外链点击，默认 true
		trackCopy?: boolean; // 是否记录复制操作，默认 true
		trackScroll?: boolean; // 是否记录滚动深度，默认 true
		respectDnt?: boolean; // 是否尊重 Do Not Track，默认 true
		excludePaths?: string[]; // 不统计的路径前缀，如 ["/admin"]
	};
};
