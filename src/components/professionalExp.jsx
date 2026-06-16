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
		mainResponsibilities: "- Worked closely with the founder.",
	});
	if (!isEdit) {
		return (
			<>
				<div className="enclosingContainer4">
					<div className="mainContainer4">
						<div className="formContainer2">
							<div>
								<label htmlFor="companyName">
									Enter your company name:
								</label>
								<label htmlFor="positionTitle">
									Enter your position title:
								</label>
								<label htmlFor="dateOfJoining">
									Enter your date of joining:
								</label>
								<label htmlFor="dateOfLeaving">
									Enter your date of leaving:
								</label>
								<label htmlFor="mainResponsibilities">
									Mention your responsibilities:
								</label>
							</div>
							<div>
								<input
									type="text"
									defaultValue={valueObject.companyName}
									id="companyName"
								/>
								<input
									type="text"
									defaultValue={valueObject.positionTitle}
									id="positionTitle"
								/>
								<input
									type="text"
									defaultValue={valueObject.dateOfJoining}
									id="dateOfJoining"
								/>
								<input
									type="text"
									defaultValue={valueObject.dateOfLeaving}
									id="dateOfLeaving"
								/>
								<textarea
									defaultValue={
										valueObject.mainResponsibilities
									}
									id="mainResponsibilities"
								/>
							</div>
						</div>
						<ButtonSubmit perform={submitFunctionality} />
					</div>
				</div>
			</>
		);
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

	function submitFunctionality(e) {
		e.preventDefault();
		const newCompanyName = document.querySelector("#companyName").value;
		const newPositionTitle = document.querySelector("#positionTitle").value;
		const newDOJ = document.querySelector("#dateOfJoining").value;
		const newDOL = document.querySelector("#dateOfLeaving").value;
		const newResponsibilities = document.querySelector(
			"#mainResponsibilities",
		).value;

		const newValueObject = {
			companyName: newCompanyName,
			positionTitle: newPositionTitle,
			dateOfJoining: newDOJ,
			dateOfLeaving: newDOL,
			mainResponsibilities: newResponsibilities,
		};
		setValueObject(newValueObject);
		setIsEdit(true);
	}
}

export default ProfessionalExp;
