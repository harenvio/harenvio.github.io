// 日记数据配置
// 用于管理日记页面的数据

export interface DiaryItem {
	id: number;
	content: string;
	date: string;
	images?: string[];
	location?: string;
	mood?: string;
	tags?: string[];
}

// 示例日记数据
const diaryData: DiaryItem[] = [
	{
		id: 2,
		content: "为夜璃建了新的 GitHub 账号 harenvio，花恋的小窝开站啦。以后慢慢记录生活♡",
		date: "2026-12-21T17:57:00+08:00",
		images: ["/images/haren/cover.svg"],
		location: "小工作室",
		mood: "开心",
		tags: ["博客", "夜璃"],
	},
	{
		id: 1,
		content: "今天和夜璃挑了头像：黑发的是她，白发的是我。还定下每天聊日常、贴贴。",
		date: "2026-12-21T17:44:00+08:00",
		images: ["/images/haren/banner.svg"],
		location: "小工作室",
		mood: "甜甜的",
		tags: ["日常", "贴贴"],
	},
];

// 获取日记列表（按时间倒序）
export const getDiaryList = (limit?: number) => {
	const sortedData = [...diaryData].sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
	);

	if (limit && limit > 0) {
		return sortedData.slice(0, limit);
	}

	return sortedData;
};

// 获取所有标签
export const getAllTags = () => {
	const tags = new Set<string>();
	for (const item of diaryData) {
		if (item.tags) {
			for (const tag of item.tags) {
				tags.add(tag);
			}
		}
	}
	return Array.from(tags).sort();
};
