// 本地番剧数据配置
export interface AnimeItem {
	title: string;
	status: "watching" | "completed" | "planned";
	rating: number;
	cover: string;
	description: string;
	episodes: string;
	year: string;
	genre: string[];
	studio: string;
	link: string;
	progress: number;
	totalEpisodes: number;
	startDate: string;
	endDate: string;
}

// 追番清单：status = watching（在看）/ planned（想看）/ completed（看过）
// progress = 已看集数，totalEpisodes = 总集数，rating = 评分（0-10）
// 下面 3 条是【示例】，等 White 给番单后替换/增删，不要当作她真实看过的记录。
const localAnimeList: AnimeItem[] = [
	{
		title: "【示例】在看的番",
		status: "watching",
		rating: 8.5,
		cover: "/images/haren/gaming.svg",
		description: "示例条目：换成花恋正在追的番，封面可换自己的图。",
		episodes: "12",
		year: "2026",
		genre: ["示例"],
		studio: "示例",
		link: "#",
		progress: 5,
		totalEpisodes: 12,
		startDate: "",
		endDate: "",
	},
	{
		title: "【示例】想看的番",
		status: "planned",
		rating: 0,
		cover: "/images/haren/duo.svg",
		description: "示例条目：想看清单放这里。",
		episodes: "12",
		year: "2026",
		genre: ["示例"],
		studio: "示例",
		link: "#",
		progress: 0,
		totalEpisodes: 12,
		startDate: "",
		endDate: "",
	},
	{
		title: "【示例】看过的番",
		status: "completed",
		rating: 9.0,
		cover: "/images/haren/dessert.svg",
		description: "示例条目：看完的放这里，写评分和感想。",
		episodes: "24",
		year: "2025",
		genre: ["示例"],
		studio: "示例",
		link: "#",
		progress: 24,
		totalEpisodes: 24,
		startDate: "",
		endDate: "",
	},
];


export default localAnimeList;
