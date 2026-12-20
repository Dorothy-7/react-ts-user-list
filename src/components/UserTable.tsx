import type { User } from "../types/User_List";

type Props = {
	users: User[];
};

export const UserTable = ({ users }: Props) => {
	return (
		<table>
			<thead>
				<tr>
					<th>名前</th>
					<th>ロール</th>
					<th>メールアドレス</th>
					<th>年齢</th>
					<th>郵便番号</th>
					<th>電話番号</th>
					<th>趣味</th>
					<th>URL</th>
					<th>勉強時間</th>
					<th>課題番号</th>
					<th>勉強中の言語</th>
					<th>ハピネススコア</th>
					<th>対応可能なメンター</th>
				</tr>
			</thead>

			<tbody>
				{users.map((user) => (
					<tr key={user.id}>
						<td>{user.name}</td>
						<td>{user.role}</td>
						<td>{user.email}</td>
						<td>{user.age}</td>
						<td>{user.postCode}</td>
						<td>{user.phone}</td>
						<td>{user.hobbies.join("、")}</td>
						<td>
							<a href={user.url}>{user.url}</a>
						</td>
						<td>{user.role === "student" ? user.studyMinutes : ""}</td>
						<td>{user.role === "student" ? user.taskCode : ""}</td>
						<td>{user.role === "student" ? user.studyLangs.join("、") : ""}</td>
						<td>{user.role === "student" ? user.score : ""}</td>
					</tr>
				))}
			</tbody>
		</table>
	);
};
