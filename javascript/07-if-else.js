const age = 10;

let person_status = "";

if (age > 20) {
  person_status = "Grown up";
}
if (age <= 20 && age > 10) {
  person_status = "Teen";
}
if (age <= 10) {
  person_status = "Kid";
}

// console.log(`Persons status: ${person_status}`);

const exam_score = 39;

// if score is greater than 70, that is excellent result
// if score is less than 70, that is a good result
// if score is less than 50, that is a average result
// if score is less than 40, that is a bad result

if (exam_score >= 70) {
  console.log(`You scored ${exam_score}: That is Excellent result`);
} else if (exam_score >= 50) {
  console.log(`You scored ${exam_score}: That is a good result`);
} else if (exam_score >= 40) {
  console.log(`You scored ${exam_score}: That is average result`);
} else {
  console.log(`You scored ${exam_score}: That is Bad result`);
}

// if Mike is at home give Mike the money

// if Mike is at home AND paul is at home - drop the money with them

// if Mike is at home OR paul is at home - drop the money with them

/**
 * and -> && - AND Operator
 * TRUE and TRUE = TRUE
 * TRUE and FALSE = FALSE
 * FALSE and FALSE = FALSE
 *
 * or -> || - OR Operator
 * TRUE or TRUE = TRUE
 * TRUE or FALSE = TRUE
 * FALSE or FALSE = FALSE
 *
 *
 * Greater than: > | age > 20
 * Less than: < | age < 20
 * Greater than and Equal to: >= | age >= 20
 * Less than and Equal to: <= | age <= 20
 *
 */
