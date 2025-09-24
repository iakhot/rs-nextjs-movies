import { ThemeContext } from "@/context/ThemeContext";
import { use } from "react";

export function useTheme() {
    return use(ThemeContext);
}
