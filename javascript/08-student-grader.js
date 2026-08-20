const form = document.getElementById("scoreForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  let math_score = formData.get("maths");
  let english_score = formData.get("english");
  let science_score = formData.get("science");
  let history_score = formData.get("history");

  math_score = Number(math_score);
  english_score = Number(english_score);
  science_score = Number(science_score);
  history_score = Number(history_score);

  const total_score =
    math_score + english_score + science_score + history_score;

  console.log(
    JSON.stringify(
      {
        total_score,
        math_score,
        english_score,
        science_score,
        history_score,
      },
      null,
      2,
    ),
  );
  const student_grade = (total_score / 400) * 100;

  const studentGradeTag = document.querySelector(".student-grade");
  studentGradeTag.innerHTML = student_grade;

  const performanceTag = document.querySelector(".student-perf-review");

  if (student_grade >= 70) {
    performanceTag.innerHTML = "Excellent";
  } else if (student_grade >= 50) {
    performanceTag.innerHTML = "Good";
  } else if (student_grade >= 40) {
    performanceTag.innerHTML = "Average";
  } else {
    performanceTag.innerHTML = "Bad - Keep practicing!";
  }
});
