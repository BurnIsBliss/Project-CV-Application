import "../styles/buttonContainer.css";

function ButtonSubmit() {
	return <button>Submit</button>;
}

function ButtonEdit({ buttonName = "Edit" }) {
	return <button>{buttonName}</button>;
}

export { ButtonSubmit, ButtonEdit };
