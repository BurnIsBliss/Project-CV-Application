// Section should include fields to add school name, title of study and date of study for both high school and college.

// Need an edit and submit button, for all sections or for whole CV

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
		dateCollege: "01-03-22",
		schoolName: "ABC School",
		schoolTitle: "School Title",
		dateSchool: "03-01-2019",
	});

	if (!isEdit) {
		return;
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
						buttonName="Edit Sect"
						perform={editFunctionality}
					/>
				</div>
			</div>
		</>
	);

	function editFunctionality() {
		setIsEdit(false);
	}
}

export default EducationalExp;
