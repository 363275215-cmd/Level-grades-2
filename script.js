// Array of all 20 numbers used
let  grades = [45, 55, 65, 67, 85, 95, -5, 110, 30, 50, 60, 70, 80, 90, 48, 68, 78, 88, 58, 100];

let i =0;

function findLevel(grade) {

  if (grade < 0) return "Teacher, leave those kids alone!";

  else if (grade < 50) return "R";

  else if (grade < 60) return "1";

  else if (grade < 70) return "2";

  else if (grade < 80) return "3";

  else if (grade <= 100) return "4";

  else return "No bonus marks allowed change immediately !";

}

// Called when button clicked

 run.onclick = function() {

  let grade = grades[i];

  let level = findLevel(grade);

   // This finds the HTML with id="original" and changes its text to show the current grade sam ewith the rest but with other formats 
const original=   document.getElementById("original").innerHTML = "Original Grade: " + grade;

document.getElementById("level").innerHTML = "Level: " + level;

 const progress=  document.getElementById("progress").innerHTML =

    "Progress: " + (i + 1) + " / " + grades.length;
// this makes it so the  progress code keeps going after the first number in my array instead of just stoppinga after one 
  i++;

  if (i>= grades.length) {

    i = 0; // restart cycle

  }

}