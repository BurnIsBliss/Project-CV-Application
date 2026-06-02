// Section should include a way to add and edit Name, email and phone number

// Submit button should submit the form and display those values within the input field in {HTML elements}

// The edit button should add back (display) the input fields, with the previously displayed information as values. In those input fields, you should be able to edit and resubmit the content.

// Heavy use of state and props.

import "../styles/basicInfo.css";
import ButtonContainer from "./buttonComponent";

function Basic() {
	return (
		<>
			<div className="formContainer">
				<div>
					<label htmlFor="name">Enter you name: </label>
					<input type="text" placeholder="John Doe" id="name" />
				</div>
				<div>
					<label htmlFor="email">Enter your email ID: </label>
					<input
						type="email"
						id="email"
						placeholder="john.doe@xyz.com"
					/>
				</div>
				<div>
					<label htmlFor="phone">Enter your phone number: </label>
					<input
						type="text"
						id="phone"
						placeholder="+1-123-123-1234"
					/>
				</div>
				<ButtonContainer />
			</div>
		</>
	);
}

export default Basic;
