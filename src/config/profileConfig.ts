import type { ProfileConfig } from "../types/config";

// 个人资料配置
export const profileConfig: ProfileConfig = {
	avatar: "/images/haren/avatar-anime.svg",
	name: "花恋 Haren",
	bio: "白发主美 · 画画手账 / 游戏 / 草莓甜点",
	typewriter: {
		enable: true,
		speed: 80,
	},
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/harenvio",
		},
	],
};
