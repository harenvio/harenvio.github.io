import type { CommentConfig } from "../types/config";
import { SITE_LANG } from "./siteConfig";

// 评论系统配置
export const commentConfig: CommentConfig = {
	enable: false, // White 决定先不用评论，Twikoo 旧后端已失效 // 启用评论功能。当设置为 false 时，评论组件将不会显示在文章区域。
	system: "twikoo", // 评论系统选择: "twikoo" | "giscus"
	twikoo: {
		envId: "https://twikoo-nine-psi-93.vercel.app/", // White 老早部署的 Twikoo 后端，待周日上线后验证
		lang: SITE_LANG,
	},
	giscus: {
		repo: "",
		repoId: "",
		category: "Announcements",
		categoryId: "",
		mapping: "pathname",
		strict: "0",
		reactionsEnabled: "1",
		emitMetadata: "0",
		inputPosition: "top",
		theme: "dark", // 电竞深色
		lang: SITE_LANG,
		loading: "lazy",
	},
};
