import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from './App.jsx'
import { Basic } from "./components/basicInfo";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<Basic />
	</StrictMode>,
);
