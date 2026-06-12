import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Basic from "./components/basicInfo";
import EducationalExp from "./components/educationalExp";
import ProfessionalExp from "./components/professionalExp";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<Basic />
		<EducationalExp />
		<ProfessionalExp />
	</StrictMode>,
);
