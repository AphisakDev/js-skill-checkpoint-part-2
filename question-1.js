const techupPeople = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 16 },
];

const techcoolPeople = [
  { name: "David", age: 25 },
  { name: "Eve", age: 19 },
];

// เริ่มเขียนโค้ดตรงนี้

function allPeople(People1, People2) {
  let allPeople = [...People1, ...People2];
  return allPeople.filter((people) => people.age <= 20);
}
console.log(allPeople(techupPeople, techcoolPeople));