import { createRoot } from "react-dom/client";
import { Encabezado } from "./components/Encabezado";
import { Sections } from "./components/Sections";
import { Footer } from "./components/Footer";

import './app.css';

createRoot(document.getElementById("root")).render(
    <>
        <Encabezado />
        <Sections />
        <Footer nombre='Adrian Alvarez'/>
    </>
);