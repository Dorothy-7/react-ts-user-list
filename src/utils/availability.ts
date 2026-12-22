import type { Mentor, Student, User } from "../types/User_List";

// 生徒を渡すと、対応可能なメンターの名前の配列が返る
export const getAvailableMentors = (
	student: Student,
	users: User[],
): string[] => {
	return users
		.filter((user): user is Mentor => user.role === "mentor")
		.filter(
			(mentor) =>
				mentor.availableStartCode <= student.taskCode &&
				student.taskCode <= mentor.availableEndCode,
		)
		.map((mentor) => mentor.name);
};

// メンターを渡すと、対応可能な生徒の名前の配列が返る
export const getAvailableStudents = (
	mentor: Mentor,
	users: User[],
): string[] => {
	return users
		.filter((user): user is Student => user.role === "student")
		.filter(
			(student) =>
				mentor.availableStartCode <= student.taskCode &&
				student.taskCode <= mentor.availableEndCode,
		)
		.map((student) => student.name);
};
