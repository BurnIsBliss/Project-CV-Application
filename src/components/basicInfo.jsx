// Submit button should submit the form and display those values within the input field in {HTML elements}

// The edit button should add back (display) the input fields, with the previously displayed information as values. In those input fields, you should be able to edit and resubmit the content.

// Heavy use of state and props.

import "../styles/basicInfo.css";
import { ButtonSubmit, ButtonEdit } from "./buttonComponent";

function Basic() {
	return (
		<>
			<div className="enclosingContainer">
				<div className="mainContainer valueDisplay">
					<div>Name</div>
					<div>Email</div>
					<div>Phone</div>
					<ButtonEdit buttonName="Edit Section" />
				</div>
			</div>
		</>
	);
}

function AddBasic() {
	return (
		<>
			<div className="mainContainer">
				<div className="formContainer">
					<div>
						<label htmlFor="name">Enter you name: </label>
						<label htmlFor="email">Enter your email ID: </label>
						<label htmlFor="phone">Enter your phone number: </label>
					</div>
					<div>
						<input type="text" placeholder="John Doe" id="name" />
						<input
							type="email"
							id="email"
							placeholder="john.doe@xyz.com"
						/>
						<input
							type="text"
							id="phone"
							placeholder="+1-123-123-1234"
						/>
					</div>
				</div>
				<ButtonSubmit />
			</div>
		</>
	);
}

export { Basic, AddBasic };
