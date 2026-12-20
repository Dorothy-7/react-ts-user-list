import { UserTable } from "./components/UserTable";
import { User_List } from "./data/users";

function App() {
	return (
		<div>
			<h1>ユーザー一覧</h1>
			<UserTable users={User_List} />
		</div>
	);
}

export default App;
