import { useState } from "react";
import { UserTable } from "./components/UserTable";
import { User_List } from "./data/users";
import type { Tab } from "./types/User_List";

function App() {
	const [tab, setTab] = useState<Tab>("all");

	const filteredUsers =
		tab === "all" ? User_List : User_List.filter((user) => user.role === tab);

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">ユーザー一覧</h1>
			<div className="mb-4 flex gap-2">
				<button
					type="button"
					className="px-4 py-2 rounded-md bg-blue-500 text-white"
					onClick={() => setTab("all")}
				>
					全員
				</button>

				<button
					type="button"
					className="px-4 py-2 rounded-md bg-green-500 text-white"
					onClick={() => setTab("student")}
				>
					生徒のみ
				</button>

				<button
					type="button"
					className="px-4 py-2 rounded-md bg-red-500 text-white"
					onClick={() => setTab("mentor")}
				>
					メンターのみ
				</button>
			</div>
			<p>現在のタブ：{tab}</p>
			<UserTable users={filteredUsers} tab={tab} />
		</div>
	);
}

export default App;
