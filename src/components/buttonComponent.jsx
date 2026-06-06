import "../styles/buttonContainer.css";

function ButtonSubmit({ perform }) {
	return <button onClick={perform}>Submit</button>;
}

function ButtonEdit({ buttonName = "Edit", perform }) {
	return <button onClick={perform}>{buttonName}</button>;
}

export { ButtonSubmit, ButtonEdit };
