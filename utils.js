// utils.js

// Merge two objects into one
export function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}

// Clone an object (shallow copy)
export function cloneObject(obj) {
  return { ...obj };
}
