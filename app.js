// 1-MASALA
const students1 = [
  { name: "Quincy", percent: 96 },
  { name: "Jason", percent: 84 },
  { name: "Alexis", percent: 100 },
  { name: "Sam", percent: 65 },
  { name: "Katie", percent: 90 },
  { name: "Anna", percent: 75 },
];

function getNamesByGrade(students, searchGrade) {
  return students
    .map(student => {
      let grade;
      if (student.percent >= 85 && student.percent <= 100) grade = 5;
      else if (student.percent >= 70 && student.percent < 85) grade = 4;
      else if (student.percent >= 60 && student.percent < 70) grade = 3;
      else grade = 2;
      return { ...student, grade: grade };
    })
    .filter(student => student.grade === searchGrade)
    .map(student => student.name);
}
console.log(getNamesByGrade(students1, 5));

// 2-MASALA
const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit'];
const countAnimals = animals.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;
  return acc;
}, {});
console.log(countAnimals);

// 3-MASALA
const numbers3 = [1, 2, 3, 4, 5];
const squaredNumbers = numbers3.map(num => num ** 2);
console.log(squaredNumbers);

// 4-MASALA
const numbers4 = [1, -4, 12, 0, -3, 29, -150];
const positiveSum = numbers4
  .filter(num => num > 0)
  .reduce((sum, num) => sum + num, 0);
console.log(positiveSum);

// 5-MASALA
const nameStr = 'George Raymond Richard Martin';
const initials = nameStr.split(' ').map(word => word[0]).join('');
console.log(initials);

// 6-MASALA
const people = [
  {name: 'John', age: 13},
  {name: 'Mark', age: 56},
  {name: 'Rachel', age: 45},
  {name: 'Nate', age: 67},
  {name: 'Jeniffer', age: 65}
];
people.sort((a, b) => a.age - b.age);
const ageDifference = people[people.length - 1].age - people[0].age;
console.log(ageDifference);

// 7-MASALA
const numbers7 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evens = numbers7.filter(num => num % 2 === 0);
const odds = numbers7.filter(num => num % 2 !== 0);
console.log(evens, odds);

// 8-MASALA
const duplicatesArray = [1, 2, 3, 2, 4, 1, 5, 3];
const uniqueArray = duplicatesArray.reduce((acc, curr) => {
  if (!acc.includes(curr)) {
    acc.push(curr);
  }
  return acc;
}, []);
console.log(uniqueArray);

// 9 - 15 MASALALAR UCHUN
let products = [
  { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 },
  { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 },
  { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 },
  { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 },
  { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 },
];

// 9-MASALA
const sortById = products.slice().sort((a, b) => a.id - b.id);
const sortByName = products.slice().sort((a, b) => a.name.localeCompare(b.name));
const sortByPrice = products.slice().sort((a, b) => a.price - b.price);
const sortByRating = products.slice().sort((a, b) => a.rating - b.rating);
const sortByDiscount = products.slice().sort((a, b) => a.discount - b.discount);

// 10-MASALA
const topRatedProduct = products.slice().sort((a, b) => b.rating - a.rating)[0];
console.log(topRatedProduct);

// 11-MASALA
const cheapestProduct = products.slice().sort((a, b) => a.price - b.price)[0];
console.log(cheapestProduct);

// 12-MASALA
const totalProductPrice = products.reduce((sum, item) => sum + item.price, 0);
console.log(totalProductPrice);

// 13-MASALA
const productNames = products.map(item => item.name);
console.log(productNames);

// 14-MASALA
const productWithId5 = products.find(item => item.id === 5);
console.log(productWithId5 ? productWithId5.name : "Topilmadi");

// 15-MASALA
const remainingProducts = products.filter(item => item.id !== 4);
console.log(remainingProducts);

// 16-MASALA
const testStr1 = "JavaScript";
const isOnlyLetters = testStr1.split("").every(char => /[a-zA-Z]/.test(char));
console.log(isOnlyLetters);

// 17-MASALA
const mixArray = [false, 1, 10, "", null, "abdulaziz", 1.13, 0];
function getTruthyFalsy(arr) {
  return {
    truthy: arr.filter(item => item),
    falsy: arr.filter(item => !item)
  };
}
console.log(getTruthyFalsy(mixArray));

// 18-MASALA
const text18 = "Men Abdulaziz Programmerman";
const wordLengths = text18.split(" ").map(word => word.length);
console.log(wordLengths);

// 19-MASALA
const text19 = "Men Abdulaziz Programmerman";
const hasSpace = text19.split("").some(char => char === " ");
console.log(hasSpace);

// 20-MASALA
const obj20 = {a: 2, b: 5, c: 7};
const objToStringArray = Object.entries(obj20).map(pair => pair.join(""));
console.log(objToStringArray);

// 21-MASALA
function digitSum(num) {
  if (num === 0) return 0;
  return (num % 10) + digitSum(Math.floor(num / 10));
}
console.log(digitSum(1234));

// 22 - 25 MASALALAR UCHUN
const pupils = [
  { name: "Elbek", protcent: 95 },
  { name: "Zafar", protcent: 78 },
  { name: "Aziz", protcent: 83 },
  { name: "Jasur", protcent: 88 },
  { name: "Bobur", protcent: 66 },
  { name: "Kamron", protcent: 75 },
];

// 22-MASALA
const totalPercent = pupils.reduce((sum, pupil) => sum + pupil.protcent, 0);
const averagePercent = totalPercent / pupils.length;
console.log(averagePercent);

// 23 va 24-MASALA
const updatedPupils = pupils.map(pupil => {
  let grade;
  if (pupil.protcent >= 90 && pupil.protcent <= 100) grade = 5;
  else if (pupil.protcent >= 80 && pupil.protcent < 90) grade = 4;
  else if (pupil.protcent >= 70 && pupil.protcent < 80) grade = 3;
  else grade = 2;

  const isPassed = pupil.protcent >= 70;

  return {
    ...pupil,
    grade: grade,
    isPassed: isPassed
  };
});
console.log(updatedPupils);

// 25-MASALA
const examResult = updatedPupils.reduce((acc, pupil) => {
  if (pupil.isPassed) {
    acc.passed += 1;
  } else {
    acc.failed += 1;
  }
  return acc;
}, { passed: 0, failed: 0 });
console.log(examResult);