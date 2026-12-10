const defaults = { theme: "light", notifications: true };
const preferences = { theme: "dark" };

const settings = Object.assign({}, defaults, preferences); // Copies properties into a target object.

console.log(settings);
//* { theme: 'dark', notifications: true }
