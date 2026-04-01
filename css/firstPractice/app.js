const buttonTheme = document.querySelector("button");
const currentTheme = localStorage.getItem("theme");
const currentThemeButton = localStorage.getItem("themeButton");

buttonTheme.addEventListener("click", ()=>{
    document.body.classList.toggle("themeDark");
    const theme = document.body.classList.contains("themeDark")? "dark" : "ligth";
    buttonTheme.classList.toggle("NewButton");
    const themeButton = document.body.classList.contains("NewButton")? "dark" : "ligth";
    if(theme === "ligth"){
        document.body.classList.toggle("themeLigth");
    }
    if(themeButton === "dark"){
        buttonTheme.classList.toggle("NewButton");
    }
    localStorage.setItem("themeButton", themeButton);
    localStorage.setItem("theme", theme);
});

if(currentTheme === "dark"){
    document.body.classList.add("themeDark");
}
if(themeButton === "dark"){
    buttonTheme.classList.add("NewButton");
}