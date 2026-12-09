function whatIsInAName (array, object) {

  let keys = Object.keys(object);
  
  let newArray = array.filter((element) => keys.every((key) => element.hasOwnProperty(key) && element[key] === object[key]));

  return newArray;
}
