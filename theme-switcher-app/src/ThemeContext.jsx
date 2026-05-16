import { createContext, useState } from "react";

export const ThemeContext = createContext();

const light = {
    backgroundColor: "white",
    font: "black",
}

const dark = {
    backgroundColor: "black",
    fontColor: "white",
}

export const ThemeProvider = ({children}) => {
    
    const [theme, setTheme] = useState("light")

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const currentTheme = theme === "light" ? light : dark;

    return (
        <ThemeContext.Provider value={{theme, currentTheme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );

}