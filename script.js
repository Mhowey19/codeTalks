const myForm = document.getElementById('myForm');
const nameInput = document.getElementById('nameId');
const ageInput = document.getElementById('ageId');
const gradesInput = document.getElementById('gradesId');
const inputGradeDisplay = document.getElementById('inputGrade');
const averageGradeDisplay = document.getElementById('averageGrade');
const inputGradesBtn = document.getElementById('inputGradesBtn');
const inputValue = [];
const arr = [];

//_______Code Talk stuff________
class Student {
	constructor(name, age, grades) {
		this.name = name;
		this.age = age;
		this.grades = grades;
	}

	calculateAverageGrade() {
		const sum = this.grades.reduce((total, grade) => total + grade, 0);
		return Math.round(sum / this.grades.length);
	}

	// calculateAverageGrade() {
	// 	let sum = 0;
	// 	for (let i = 0; i < this.grades.length; i++) {
	// 		sum += this.grades[i];
	// 		console.log(`Sum: ${sum} Grade: ${this.grades[i]}`);
	// 	}
	// 	return sum / this.grades.length;
	// }
}

//__________To Display to the dom________
const student = new Student('Alice', 20, [85, 90, 92, 88]);
console.log(`Average Grade: ${student.calculateAverageGrade()}`);

inputGradesBtn.addEventListener('click', (e) => {
	e.preventDefault();
	console.log('Grades entered:', gradesInput.value);
	arr.push(Number(gradesInput.value));
	inputGradeDisplay.textContent = arr;
});

// Handle form submission
myForm.addEventListener('submit', (e) => {
	e.preventDefault();

	console.log(arr);
	// Get values from form
	const name = nameInput.value.trim();
	const age = ageInput;
	const grades = arr;
	// Create a new instance of Student each time
	const student = new Student(name, age, grades);

	// Calculate and display average
	const average = student.calculateAverageGrade();
	console.log(`Student: ${student.name}, Average: ${average}`);
	averageGradeDisplay.textContent = `${student.name}'s average grade: ${average}`;
});
