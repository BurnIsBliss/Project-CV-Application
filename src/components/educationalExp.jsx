// Submit button should submit the form and display those values within the input field in {HTML elements}

// The edit button should add back (display) the input fields, with the previously displayed information as values. In those input fields, you should be able to edit and resubmit the content.

// Heavy use of state and props.
import "../styles/educationalExp.css";
import { useState } from "react";
import { ButtonEdit, ButtonSubmit } from "./buttonComponent";

function EducationalExp() {
	const [isEdit, setIsEdit] = useState(true);
	const [valueObject, setValueObject] = useState({
		collegeName: "XYZ College",
		collegeTitle: "College Title",
		dateCollege: "01-03-2022",
		schoolName: "ABC School",
		schoolTitle: "School Title",
		dateSchool: "03-01-2019",
	});

	if (!isEdit) {
		return (
			<>
				<div className="mainContainer2">
					<div className="formContainer1">
						<div>
							<label htmlFor="collegeName">
								Enter your college name:
							</label>
							<label htmlFor="collegeTitle">
								Enter your graduation degree:
							</label>
							<label htmlFor="dateCollege">
								Enter your college graduation date:
							</label>
							<label htmlFor="schoolName">
								Enter you school name:
							</label>
							<label htmlFor="schoolTitle">
								Enter your school title:
							</label>
							<label htmlFor="dateSchool">
								Enter your school graduation date:
							</label>
						</div>
						<div>
							<input
								type="text"
								defaultValue={valueObject.collegeName}
								id="collegeName"
							/>
							<input
								type="text"
								defaultValue={valueObject.collegeTitle}
								id="collegeTitle"
							/>
							<input
								type="text"
								defaultValue={valueObject.dateCollege}
								id="dateCollege"
							/>
							<input
								type="text"
								defaultValue={valueObject.schoolName}
								id="schoolName"
							/>
							<input
								type="text"
								defaultValue={valueObject.schoolTitle}
								id="schoolTitle"
							/>
							<input
								type="text"
								defaultValue={valueObject.dateSchool}
								id="dateSchool"
							/>
						</div>
					</div>
					<ButtonSubmit perform={submitFunctionality} />
				</div>
			</>
		);
	}
	return (
		<>
			<div className="enclosingContainer1">
				<div className="mainContainer1">
					<div className="College">
						<div>{valueObject.collegeName}</div>
						<div>{valueObject.collegeTitle}</div>
						<div>{valueObject.dateCollege}</div>
					</div>
					<div className="School">
						<div>{valueObject.schoolName}</div>
						<div>{valueObject.schoolTitle}</div>
						<div>{valueObject.dateSchool}</div>
					</div>
					<ButtonEdit
						buttonName="Edit Section"
						perform={editFunctionality}
					/>
				</div>
			</div>
		</>
	);

	function editFunctionality() {
		setIsEdit(false);
	}

	function submitFunctionality(e) {
		e.preventDefault();
		const newCollegeName = document.querySelector("#collegeName").value;
		const newCollegeTitle = document.querySelector("#collegeTitle").value;
		const newDateCollege = document.querySelector("#dateCollege").value;
		const newSchoolName = document.querySelector("#schoolName").value;
		const newSchoolTitle = document.querySelector("#schoolTitle").value;
		const newDateSchool = document.querySelector("#dateSchool").value;
		const newValueObject = {
			collegeName: newCollegeName,
			collegeTitle: newCollegeTitle,
			dateCollege: newDateCollege,
			schoolName: newSchoolName,
			schoolTitle: newSchoolTitle,
			dateSchool: newDateSchool,
		};
		setValueObject(newValueObject);
		setIsEdit(true);
	}
}

export default EducationalExp;
