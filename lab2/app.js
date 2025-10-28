//step 1 
// stepl 1.1
console.log("JS loaded ✅");

var school = "GIC";
let year = 2025;
const maxScore = 100;

school = "GIM";
year = 2027;
// maxScore = 130;
//step 1.2
//it error because maxScore can't be changed when it already declared a value


console.log(school, year, maxScore);

//step 1.3
console.log(a); 
var a = 10;

try{
    console.log(b);
    let b = 20;
}catch(e){
    console.log("b error: ",e.message);
}

//var variable are hoisted - the declaration goes to the top of the scope,
//and it's initialized as undefined. so console.log(a) prints undefined.
//let is also hoisted, but not initialized - it's inside a temporal dead zone until the line of declaration. So console.log(b) gives ReferenceError.
// step 2
function letterGrade(score){
    if(score >=90) return "A";
    else if(score >= 80) return "B";
    else if(score >= 70) return "C";
    else if(score >= 60) return "D";
    else return "F";
}
console.log("Grade(80) =", letterGrade(80));

function mood(emoji){
    switch(emoji){
        case ":)":
            return "Happy";
        case ":(":
            return "Sad";
        case ":|":
            return "Neutral";
        default:
            return "Unknown";
    }
}
console.log("Mood(:|) =", mood(":|"));

//step 3
//for
let sumFor = 0;
for (let i = 1; i <= 5; i++){
    sumFor += i;
}

let sumWhile = 0;
let w = 1;
while (w <= 5){
    sumWhile += w;
    w++;
}
const nums = [1, 2, 3, 4, 5];
let sumOf = 0;
for (let n of nums) sumOf += n;
console.log("sumFor  =", sumFor, "sumWhile =", sumWhile, "sumOf =", sumOf);

//step 4 
const scores = [88, 95, 62];
scores.push(74); // add 74 to end
scores.shift(); // remove first element
console.log("Scores now:", scores);

const highest = Math.max(...scores);
console.log("Highest score:", highest);

const passing = scores.filter(s => s >= 60);
console.log("Passing only:", passing);

//step 5
function square1(n){
    return n * n;
}
const square2 = function (n){
    return n * n;
};
const square3 = n => n * n;
console.log(square1(4), square2(4), square3(4));

//step 6
const student = {name: "Dana", score: 84};
student.passed = student.score >= 60;

function describeStudent(s){
    return `${s.name} scored ${s.score} (${s.passed ? "pass" : "fail"})`;
}
console.log(describeStudent(student));

//step 7
const output = document.getElementById("output");
const nameInput = document.getElementById("nameInput");
const scoreInput = document.getElementById("scoreInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("list");
const stats = document.getElementById("stats");
const showPassToggle = document.getElementById("showPassToggle"); // Add this line

output,textContent = "Ready to practice DOM!";

// Step 8
const state = { students: [] };

// Compute average helper
function computeAverage(arr) {
    if (arr.length === 0) return 0;
    const total = arr.reduce((sum, student) => sum + student.score, 0);
    return (total / arr.length).toFixed(2);
}

// Render function
function renderList() {
    list.innerHTML = "";

    state.students.forEach((student, index) => {
        const li = document.createElement("li");
        li.textContent = `${student.name}: ${student.score}`;
        li.className = student.score >= 60 ? "pass" : "fail";

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.style.marginLeft = "10px";
        removeBtn.onclick = () => {
            state.students.splice(index, 1); // remove by index
            renderList();
        };

        li.appendChild(removeBtn);
        list.appendChild(li);
    });

    const count = state.students.length;
    const avg = computeAverage(state.students);
    const pass = state.students.filter(s => s.score >= 60).length;
    const fail = count - pass;

    stats.textContent = `Count: ${count} | Average: ${avg} | Pass: ${pass} | Fail: ${fail}`;
}

// Add student
addBtn.onclick = function () {
    const name = nameInput.value.trim();
    const score = Number(scoreInput.value);

    if (!name) return alert("Name cannot be empty!");
    if (isNaN(score) || score < 0 || score > 100) return alert("Score must be 0-100");

    state.students.push({ name, score });

    // clear inputs
    nameInput.value = "";
    scoreInput.value = "";

    renderList();
};

// Clear all
clearBtn.onclick = () => {
    state.students = [];
    renderList();
};

// Initial render
renderList();

// JavaScript

// State
const state1 = { 
  students: [],
  showOnlyPass: false
};


// Helpers
function computeAverage(arr) {
  if (arr.length === 0) return 0;
  const total = arr.reduce((sum, s) => sum + s.score, 0);
  return (total / arr.length).toFixed(2);
}

function letterGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

// Render
function renderList() {
  list.innerHTML = "";

  let studentsToShow = [...state.students].sort((a, b) => b.score - a.score);

  if (state.showOnlyPass) {
    studentsToShow = studentsToShow.filter(s => s.score >= 60);
  }

  studentsToShow.forEach(student => {
    const li = document.createElement("li");
    li.textContent = `${student.name} — ${student.score}`;
    li.className = student.score >= 60 ? "pass" : "fail";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.style.marginLeft = "10px";
    removeBtn.onclick = () => {
      const index = state.students.indexOf(student);
      if (index !== -1) {
        state.students.splice(index, 1);
        renderList();
      }
    };

    li.appendChild(removeBtn);
    list.appendChild(li);
  });

  const count = state.students.length;
  const avg = computeAverage(state.students);
  const pass = state.students.filter(s => s.score >= 60).length;
  const fail = count - pass;
  const avgLetter = letterGrade(avg);

  stats.textContent = `Count: ${count} | Avg: ${avg} (${avgLetter}) | Pass: ${pass} | Fail: ${fail}`;
}

// Add student
addBtn.onclick = () => {
  const name = nameInput.value.trim();
  const score = Number(scoreInput.value);

  if (!name) return alert("Name cannot be empty!");
  if (isNaN(score) || score < 0 || score > 100) return alert("Score must be 0-100");

  state.students.push({ name, score });
  nameInput.value = "";
  scoreInput.value = "";

  renderList();
};

// Clear all
clearBtn.onclick = () => {
  state.students = [];
  renderList();
};

// Toggle show only pass
showPassToggle.onclick = () => {
  state.showOnlyPass = !state.showOnlyPass;
  showPassToggle.textContent = state.showOnlyPass ? "Show All" : "Show Only Pass";
  renderList();
};

// Initial render
renderList();
