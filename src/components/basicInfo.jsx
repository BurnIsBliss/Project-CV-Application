// Submit button should submit the form and display those values within the input field in {HTML elements}

// The edit button should add back (display) the input fields, with the previously displayed information as values. In those input fields, you should be able to edit and resubmit the content.

// Heavy use of state and props.

import "../styles/basicInfo.css";
import { useState } from "react";
import { ButtonSubmit, ButtonEdit } from "./buttonComponent";

function Basic() {
	const [isEdit, setIsEdit] = useState(true);

	const [valueObject, setValueObject] = useState({
		nameValue: "Full Name",
		emailValue: "abc@domain.com",
		phoneValue: "1234-1234-1234",
	});

	if (!isEdit) {
		return (
			<>
				<div className="mainContainer">
					<div className="formContainer">
						<div>
							<label htmlFor="name">Enter you name: </label>
							<label htmlFor="email">Enter your email ID: </label>
							<label htmlFor="phone">
								Enter your phone number:{" "}
							</label>
						</div>
						<div>
							<input
								type="text"
								placeholder="John Doe"
								defaultValue={valueObject.nameValue}
								id="name"
							/>
							<input
								type="text"
								id="email"
								defaultValue={valueObject.emailValue}
								placeholder="john.doe@xyz.com"
							/>
							<input
								type="text"
								id="phone"
								defaultValue={valueObject.phoneValue}
								placeholder="+1-123-123-1234"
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
			<div className="enclosingContainer">
				<div className="mainContainer valueDisplay">
					<div>{valueObject.nameValue}</div>
					<div>{valueObject.emailValue}</div>
					<div>{valueObject.phoneValue}</div>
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
		const nameValue = document.querySelector("#name").value;
		const emailValue = document.querySelector("#email").value;
		const phoneValue = document.querySelector("#phone").value;
		const newValueObject = { nameValue, emailValue, phoneValue };
		setValueObject(newValueObject);
		setIsEdit(true);
	}
}

export default Basic;
