import { useState } from "react";
import type { Student, User } from "../types/User_List";

type FormValues = {
	name: string;
	email: string;
	age: string;
	postCode: string;
	phone: string;
	hobbies: string;
	url: string;
	studyMinutes: string;
	taskCode: string;
	studyLangs: string;
	score: string;
};

type Props = {
	nextId: number;
	onAdd: (user: User) => void;
};

const INITIAL_VALUES: FormValues = {
	name: "",
	email: "",
	age: "",
	postCode: "",
	phone: "",
	hobbies: "",
	url: "",
	studyMinutes: "",
	taskCode: "",
	studyLangs: "",
	score: "",
};

const FIELDS: { name: keyof FormValues; label: string }[] = [
	{ name: "name", label: "名前" },
	{ name: "email", label: "メールアドレス" },
	{ name: "age", label: "年齢" },
	{ name: "postCode", label: "郵便番号" },
	{ name: "phone", label: "電話番号" },
	{ name: "hobbies", label: "趣味（「、」で区切る）" },
	{ name: "url", label: "URL" },
	{ name: "studyMinutes", label: "勉強時間" },
	{ name: "taskCode", label: "課題番号" },
	{ name: "studyLangs", label: "勉強中の言語（「、」で区切る）" },
	{ name: "score", label: "ハピネススコア" },
];

const toList = (text: string): string[] => {
	return text
		.split("、")
		.map((item) => item.trim())
		.filter((item) => item !== "");
};

export const UserForm = ({ nextId, onAdd }: Props) => {
	const [values, setValues] = useState<FormValues>(INITIAL_VALUES);

	const handleSubmit = () => {
		const newStudent: Student = {
			id: nextId,
			name: values.name,
			role: "student",
			email: values.email,
			age: Number(values.age),
			postCode: values.postCode,
			phone: values.phone,
			hobbies: toList(values.hobbies),
			url: values.url,
			studyMinutes: Number(values.studyMinutes),
			taskCode: Number(values.taskCode),
			studyLangs: toList(values.studyLangs),
			score: Number(values.score),
		};
		onAdd(newStudent);
		setValues(INITIAL_VALUES);
	};

	return (
		<div className="mb-6 rounded-md border border-gray-300 p-4">
			<h2 className="mb-3 text-lg font-bold">新規作成</h2>
			<div className="grid grid-cols-2 gap-3">
				{FIELDS.map((field) => (
					<label key={field.name} className="flex flex-col text-sm">
						{field.label}
						<input
							type="text"
							className="rounded-md border border-gray-300 px-2 py-1"
							value={values[field.name]}
							onChange={(event) =>
								setValues({ ...values, [field.name]: event.target.value })
							}
						/>
					</label>
				))}
			</div>

			<button
				type="button"
				className="mt-4 rounded-md bg-blue-500 px-4 py-2 text-white"
				onClick={handleSubmit}
			>
				登録
			</button>
		</div>
	);
};
