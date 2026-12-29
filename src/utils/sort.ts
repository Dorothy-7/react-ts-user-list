import type { Sort, SortKey, User } from "../types/User_List";

//並び替えに使う数値を取り出す
const getSortValue = (user: User, key: SortKey): number => {
	if (user.role === "student") {
		if (key === "studyMinutes") return user.studyMinutes;
		if (key === "score") return user.score;
	}
	if (user.role === "mentor" && key === "experienceDays") {
		return user.experienceDays;
	}
	return 0;
};

//ユーザーの配列を並び替えて返す
export const sortUsers = (users: User[], sort: Sort | null): User[] => {
	if (sort === null) return users;

	return [...users].sort((first, second) => {
		const diff = getSortValue(first, sort.key) - getSortValue(second, sort.key);
		return sort.order === "asc" ? diff : -diff;
	});
};
