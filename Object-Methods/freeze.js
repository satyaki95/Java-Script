const settings = Object.freeze({ theme: "dark" }); // Prevents properties from being added, removed, or changed.

console.log(Object.isFrozen(settings));
//* true
