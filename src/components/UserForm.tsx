import { useState } from "react";
import type { Mentor, Student, User } from "../types/User_List";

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
	experienceDays: string;
	useLangs: string;
	availableStartCode: string;
	availableEndCode: string;
};

type Props = {
	nextId: number;
	onAdd: (user: User) => void;
};

type Role = "student" | "mentor";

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
	experienceDays: "",
	useLangs: "",
	availableStartCode: "",
	availableEndCode: "",
};

const FIELDS: {
	name: keyof FormValues;
	label: string;
	target: Role | "common";
}[] = [
	{ name: "name", label: "名前", target: "common" },
	{ name: "email", label: "メールアドレス", target: "common" },
	{ name: "age", label: "年齢", target: "common" },
	{ name: "postCode", label: "郵便番号", target: "common" },
	{ name: "phone", label: "電話番号", target: "common" },
	{ name: "hobbies", label: "趣味（「、」で区切る）", target: "common" },
	{ name: "url", label: "URL", target: "common" },
	{ name: "studyMinutes", label: "勉強時間", target: "student" },
	{ name: "taskCode", label: "課題番号", target: "student" },
	{
		name: "studyLangs",
		label: "勉強中の言語（「、」で区切る）",
		target: "student",
	},
	{ name: "score", label: "ハピネススコア", target: "student" },
	{ name: "experienceDays", label: "実務経験日数", target: "mentor" },
	{
		name: "useLangs",
		label: "現場で使っている言語（「、」で区切る）",
		target: "mentor",
	},
	{
		name: "availableStartCode",
		label: "担当できる課題番号初め",
		target: "mentor",
	},
	{
		name: "availableEndCode",
		label: "担当できる課題番号終わり",
		target: "mentor",
	},
];

const NUMBER_FIELDS: (keyof FormValues)[] = [
	"age",
	"studyMinutes",
	"taskCode",
	"score",
	"experienceDays",
	"availableStartCode",
	"availableEndCode",
];

const ROLES: { value: Role; label: string }[] = [
	{ value: "student", label: "生徒" },
	{ value: "mentor", label: "メンター" },
];

const toList = (text: string): string[] => {
	return text
		.split("、")
		.map((item) => item.trim())
		.filter((item) => item !== "");
};

export const UserForm = ({ nextId, onAdd }: Props) => {
	const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
	const [role, setRole] = useState<Role>("student");
	const [errorMessage, setErrorMessage] = useState<string>("");

	const visibleFields = FIELDS.filter(
		(field) => field.target === "common" || field.target === role,
	);

	const handleSubmit = () => {
		const emptyFields = visibleFields.filter(
			(field) => values[field.name].trim() === "",
		);
		if (emptyFields.length > 0) {
			const labels = emptyFields.map((field) => field.label).join("、");
			setErrorMessage(`未入力の項目があります：${labels}`);
			return;
		}
		const invalidFields = visibleFields.filter(
			(field) =>
				NUMBER_FIELDS.includes(field.name) &&
				Number.isNaN(Number(values[field.name])),
		);
		if (invalidFields.length > 0) {
			const labels = invalidFields.map((field) => field.label).join("、");
			setErrorMessage(`半角の数字で入力してください：${labels}`);
			return;
		}
		setErrorMessage("");

		const common = {
			id: nextId,
			name: values.name,
			email: values.email,
			age: Number(values.age),
			postCode: values.postCode,
			phone: values.phone,
			hobbies: toList(values.hobbies),
			url: values.url,
		};
		if (role === "student") {
			const newStudent: Student = {
				...common,
				role: "student",
				studyMinutes: Number(values.studyMinutes),
				taskCode: Number(values.taskCode),
				studyLangs: toList(values.studyLangs),
				score: Number(values.score),
			};
			onAdd(newStudent);
		} else {
			const newMentor: Mentor = {
				...common,
				role: "mentor",
				experienceDays: Number(values.experienceDays),
				useLangs: toList(values.useLangs),
				availableStartCode: Number(values.availableStartCode),
				availableEndCode: Number(values.availableEndCode),
			};
			onAdd(newMentor);
		}
		setValues(INITIAL_VALUES);
	};

	return (
		<div className="mb-6 rounded-md border border-gray-300 p-4">
			<h2 className="mb-3 text-lg font-bold">新規作成</h2>
			<div className="mb-3 flex gap-2">
				{ROLES.map((roleItem) => (
					<button
						key={roleItem.value}
						type="button"
						className={`rounded-md px-3 py-1 text-sm ${
							role === roleItem.value
								? "bg-gray-700 text-white"
								: "bg-gray-200 text-gray-700"
						}`}
						onClick={() => setRole(roleItem.value)}
					>
						{roleItem.label}
					</button>
				))}
			</div>
			<div className="grid grid-cols-2 gap-3">
				{visibleFields.map((field) => (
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
			{errorMessage !== "" && (
				<p className="mt-3 text-sm text-red-600">{errorMessage}</p>
			)}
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
