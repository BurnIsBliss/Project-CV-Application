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
	if (!isEdit) {
		const a = 1;
	}

	return <></>;
}

export default ProfessionalExp;
