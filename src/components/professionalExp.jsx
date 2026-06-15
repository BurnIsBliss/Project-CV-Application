// Section should input and edit fields related to professional experiences like company name, position title, main responsibilities, date of joining and end date.

// Need an edit and submit button, for all sections or for whole CV

// Submit button should submit the form and display those values within the input field in {HTML elements}

// The edit button should add back (display) the input fields, with the previously displayed information as values. In those input fields, you should be able to edit and resubmit the content.

// Heavy use of state and props.

import { useState } from "react";
import "../styles/professionalExp.css";
import { ButtonEdit, ButtonSubmit } from "./buttonComponent";

function ProfessionalExp() {
	const [isEdit, setIsEdit] = useState(true);
	const [valueObject, setValueObject] = useState({
		companyName: "Reputation Inc. Pvt. Ltd.",
		positionTitle: "Chief Economist",
		dateOfJoining: "18-08-2024",
		dateOfLeaving: "20-09-2025",
		mainResponsibilities: "- Worked closely with the founder",
	});
	if (!isEdit) {
		console.log("h1");
	}

	return (
		<>
			<div className="enclosingContainer3">
				<div className="mainContainer3 valueDisplay3">
					<div>{valueObject.companyName}</div>
					<div>{valueObject.positionTitle}</div>
					<div>
						{valueObject.dateOfJoining} -{" "}
						{valueObject.dateOfLeaving}
					</div>
					<div>{valueObject.mainResponsibilities}</div>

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
}

export default ProfessionalExp;
