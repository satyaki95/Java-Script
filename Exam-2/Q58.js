/*
Q58. IIFE Function: Create an IIFE that initializes application settings and displays a welcome message.
*/
(function () {
  const appSettings = {
    theme: "light",
    language: "English",
  };

  console.log("Welcome to the application!");
  console.log(appSettings);
})();
