// Ответ: С

//2
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

//3
function getOldestPersonName(people) {
  let oldestName = null;
  let oldestAge = -Infinity;

  for (let name in people) {
    if (people[name] > oldestAge) {
      oldestAge = people[name];
      oldestName = name;
    }
  }
  return oldestName;
}
const people = {
  "Чичиваня": 25,
  "Джаст": 32,
  "Бэбэй": 29
};
console.log(getOldestPersonName(people));

//4
const strings = ["cat", "dog", "lion", "tiger", "ox", "cow", "bee", "ant"];

function groupByLength(arr) {
  const result = {};

  for (const str of arr) {
    const len = str.length;
    if (!result[len]) {
      result[len] = [];
    }
    result[len].push(str);
  }
  return result;
}
const groupedStrings = groupByLength(strings);
console.log(groupedStrings);