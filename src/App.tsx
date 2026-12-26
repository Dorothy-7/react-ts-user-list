import { useState } from "react";
import { UserForm } from "./components/UserForm";
import { UserTable } from "./components/UserTable";
import { User_List } from "./data/users";
import type { Sort, SortKey, SortOrder, Tab, User } from "./types/User_List";
import { sortUsers } from "./utils/sort";

const TABS: { value: Tab; label: string }[] = [
	{ value: "all", label: "全員" },
	{ value: "student", label: "生徒のみ" },
	{ value: "mentor", label: "メンターのみ" },
];

const SORT_BUTTONS: {
	tab: Tab;
	sortKey: SortKey;
	sortOrder: SortOrder;
	label: string;
}[] = [
	{
		tab: "student",
		sortKey: "studyMinutes",
		sortOrder: "asc",
		label: "勉強時間 昇順",
	},
	{
		tab: "student",
		sortKey: "studyMinutes",
		sortOrder: "desc",
		label: "勉強時間 降順",
	},
	{ tab: "student", sortKey: "score", sortOrder: "asc", label: "スコア 昇順" },
	{ tab: "student", sortKey: "score", sortOrder: "desc", label: "スコア 降順" },
	{
		tab: "mentor",
		sortKey: "experienceDays",
		sortOrder: "asc",
		label: "実務経験 昇順",
	},
	{
		tab: "mentor",
		sortKey: "experienceDays",
		sortOrder: "desc",
		label: "実務経験 降順",
	},
];

const getLangs = (user: User): string[] => {
	return user.role === "student" ? user.studyLangs : user.useLangs;
};

function App() {
	const [tab, setTab] = useState<Tab>("all");
	const [sort, setSort] = useState<Sort | null>(null);
	const [users, setUsers] = useState<User[]>(User_List);
	const [hobbyFilter, setHobbyFilter] = useState<string>("");
	const [langFilter, setLangFilter] = useState<string>("");

	const hobbyOptions = [...new Set(users.flatMap((user) => user.hobbies))];
	const langOptions = [...new Set(users.flatMap((user) => getLangs(user)))];

	const filteredUsers = users
		.filter((user) => tab === "all" || user.role === tab)
		.filter((user) => hobbyFilter === "" || user.hobbies.includes(hobbyFilter))
		.filter((user) => langFilter === "" || getLangs(user).includes(langFilter));

	const sortedUsers = sortUsers(filteredUsers, sort);

	const handleAddUser = (user: User) => {
		setUsers([...users, user]);
	};

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">ユーザー一覧</h1>
			<UserForm nextId={users.length + 1} onAdd={handleAddUser} />
			<div className="mb-4 flex gap-2">
				{TABS.map((tabItem) => (
					<button
						key={tabItem.value}
						type="button"
						className={`rounded-md px-4 py-2 ${
							tab === tabItem.value
								? "bg-blue-500 text-white"
								: "bg-gray-200 text-gray-700"
						}`}
						onClick={() => {
							setTab(tabItem.value);
							setSort(null);
						}}
					>
						{tabItem.label}
					</button>
				))}
			</div>
			<div className="mb-4 flex gap-4">
				<label className="text-sm">
					趣味：
					<select
						className="ml-1 rounded-md border border-gray-300 px-2 py-1"
						value={hobbyFilter}
						onChange={(event) => setHobbyFilter(event.target.value)}
					>
						<option value="">すべて</option>
						{hobbyOptions.map((hobby) => (
							<option key={hobby} value={hobby}>
								{hobby}
							</option>
						))}
					</select>
				</label>
				<label className="text-sm">
					言語：
					<select
						className="ml-1 rounded-md border border-gray-300 px-2 py-1"
						value={langFilter}
						onChange={(event) => setLangFilter(event.target.value)}
					>
						<option value="">すべて</option>
						{langOptions.map((lang) => (
							<option key={lang} value={lang}>
								{lang}
							</option>
						))}
					</select>
				</label>
			</div>
			<div className="mb-4 flex gap-2">
				{SORT_BUTTONS.filter((sortButton) => sortButton.tab === tab).map(
					(sortButton) => (
						<button
							key={sortButton.label}
							type="button"
							className={`rounded-md px-4 py-2 ${
								sort?.key === sortButton.sortKey &&
								sort?.order === sortButton.sortOrder
									? "bg-green-600 text-white"
									: "bg-gray-200 text-gray-700"
							}`}
							onClick={() =>
								setSort({
									key: sortButton.sortKey,
									order: sortButton.sortOrder,
								})
							}
						>
							{sortButton.label}
						</button>
					),
				)}
			</div>
			{sortedUsers.length === 0 ? (
				<p className="text-sm text-gray-500">該当するユーザーがいません。</p>
			) : (
				<UserTable users={sortedUsers} allUsers={users} tab={tab} />
			)}
		</div>
	);
}
export default App;
