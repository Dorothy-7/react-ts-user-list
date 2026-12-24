import { useState } from "react";
import { UserTable } from "./components/UserTable";
import { User_List } from "./data/users";
import type { Sort, Tab } from "./types/User_List";
import { sortUsers } from "./utils/sort";

const TABS: { value: Tab; label: string }[] = [
	{ value: "all", label: "全員" },
	{ value: "student", label: "生徒のみ" },
	{ value: "mentor", label: "メンターのみ" },
];

function App() {
	const [tab, setTab] = useState<Tab>("all");
	const [sort, setSort] = useState<Sort | null>(null);

	const filteredUsers =
		tab === "all" ? User_List : User_List.filter((user) => user.role === tab);

	const sortedUsers = sortUsers(filteredUsers, sort);

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">ユーザー一覧</h1>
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
						onClick={() => setTab(tabItem.value)}
					>
						{tabItem.label}
					</button>
				))}
			</div>
			<button
				type="button"
				className="mb-4 rounded-md bg-gray-200 px-4 py-2"
				onClick={() => setSort({ key: "studyMinutes", order: "asc" })}
			>
				勉強時間 昇順
			</button>
			<UserTable users={sortedUsers} allUsers={User_List} tab={tab} />
		</div>
	);
}
export default App;
