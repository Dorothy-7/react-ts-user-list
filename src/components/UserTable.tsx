import type { Tab, User } from "../types/User_List";
import {
	getAvailableMentors,
	getAvailableStudents,
} from "../utils/availability";

type Props = {
	users: User[];
	allUsers: User[];
	tab: Tab;
};

const toMonths = (days: number): number => {
	return Math.floor(days / 30);
};

const thClass =
	"border border-gray-300 bg-gray-100 px-3 py-2 whitespace-nowrap";
const tdClass = "border border-gray-300 px-3 py-2 whitespace-nowrap";

export const UserTable = ({ users, allUsers, tab }: Props) => {
	const showStudent = tab !== "mentor";
	const showMentor = tab !== "student";

	return (
		<div className="overflow-x-auto">
			<table className="border-collapse text-sm">
				<thead>
					<tr>
						<th className={thClass}>名前</th>
						<th className={thClass}>ロール</th>
						<th className={thClass}>メールアドレス</th>
						<th className={thClass}>年齢</th>
						<th className={thClass}>郵便番号</th>
						<th className={thClass}>電話番号</th>
						<th className={thClass}>趣味</th>
						<th className={thClass}>URL</th>
						{showStudent && (
							<>
								<th className={thClass}>勉強時間</th>
								<th className={thClass}>課題番号</th>
								<th className={thClass}>勉強中の言語</th>
								<th className={thClass}>ハピネススコア</th>
								<th className={thClass}>対応可能なメンター</th>
							</>
						)}
						{showMentor && (
							<>
								<th className={thClass}>実務経験月数</th>
								<th className={thClass}>現場で使っている言語</th>
								<th className={thClass}>担当できる課題番号初め</th>
								<th className={thClass}>担当できる課題番号終わり</th>
								<th className={thClass}>対応可能な生徒</th>
							</>
						)}
					</tr>
				</thead>
				<tbody>
					{users.map((user) => (
						<tr key={user.id}>
							<td className={tdClass}>{user.name}</td>
							<td className={tdClass}>{user.role}</td>
							<td className={tdClass}>{user.email}</td>
							<td className={tdClass}>{user.age}</td>
							<td className={tdClass}>{user.postCode}</td>
							<td className={tdClass}>{user.phone}</td>
							<td className={tdClass}>{user.hobbies.join("、")}</td>
							<td className={tdClass}>
								<a href={user.url} className="text-blue-600 underline">
									{user.url}
								</a>
							</td>
							{showStudent && (
								<>
									<td className={tdClass}>
										{user.role === "student" ? user.studyMinutes : ""}
									</td>
									<td className={tdClass}>
										{user.role === "student" ? user.taskCode : ""}
									</td>
									<td className={tdClass}>
										{user.role === "student" ? user.studyLangs.join("、") : ""}
									</td>
									<td className={tdClass}>
										{user.role === "student" ? user.score : ""}
									</td>
									<td className={tdClass}>
										{user.role === "student"
											? getAvailableMentors(user, allUsers).join("、")
											: ""}
									</td>
								</>
							)}
							{showMentor && (
								<>
									<td className={tdClass}>
										{user.role === "mentor"
											? toMonths(user.experienceDays)
											: ""}
									</td>
									<td className={tdClass}>
										{user.role === "mentor" ? user.useLangs.join("、") : ""}
									</td>
									<td className={tdClass}>
										{user.role === "mentor" ? user.availableStartCode : ""}
									</td>
									<td className={tdClass}>
										{user.role === "mentor" ? user.availableEndCode : ""}
									</td>
									<td className={tdClass}>
										{user.role === "mentor"
											? getAvailableStudents(user, allUsers).join("、")
											: ""}
									</td>
								</>
							)}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
