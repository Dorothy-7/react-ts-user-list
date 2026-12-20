import { UserTable } from "./components/UserTable";
import { User_List } from "./data/users";

function App() {
	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">ユーザー一覧</h1>
			<UserTable users={User_List} />
		</div>
	);
}

export default App;
