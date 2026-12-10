const settings = Object.seal({ theme: "dark" }); // Prevents properties from being added or removed.

console.log(Object.isSealed(settings));
//* true
