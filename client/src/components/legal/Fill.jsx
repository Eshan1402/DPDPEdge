import { company } from "../../data/company.js";
import Copy from "../ui/Copy.jsx";

export default function Fill({ k }) {
  return <Copy>{company[k]}</Copy>;
}
