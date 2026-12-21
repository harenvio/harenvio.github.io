// 友情链接数据配置
// 用于管理友情链接页面的数据

export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "Mizuki 主题",
		imgurl: "/images/haren/avatar.svg",
		desc: "这个博客使用的 Astro 主题",
		siteurl: "https://github.com/matsuzaka-yuki/Mizuki",
		tags: ["Blog", "Astro"],
	},
	{
		id: 2,
		title: "GitHub · harenvio",
		imgurl: "/images/haren/avatar.svg",
		desc: "花恋和夜璃的新账号",
		siteurl: "https://github.com/harenvio",
		tags: ["GitHub"],
	},
];

// 获取所有友情链接数据
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
