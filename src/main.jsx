import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Basic from "./components/basicInfo";
import EducationalExp from "./components/educationalExp";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<Basic />
		<EducationalExp />
	</StrictMode>,
);
