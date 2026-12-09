function smallestCommons (array) {
  let firstNum;
  let lastNum;

  if (array[0] < array[1]) {
    firstNum = array[0];
    lastNum = array[1];
  }
  if (array[0] > array[1]) {
    firstNum = array[1];
    lastNum = array[0];
  } 

  let newArray = [];

  let counter = firstNum;
  for (let i = counter; i <= lastNum; i++) {
    newArray.push(counter);
    counter++;
  }

  let lcm = lastNum;

  while (newArray.every((num) => lcm % num === 0) === false) {
    lcm += lastNum;
  }

  return lcm;
}
