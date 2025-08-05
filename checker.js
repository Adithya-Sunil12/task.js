const age = 15;
const nation = true;
if (age >= 18) {
  if (nation) {
    console.log("Eligible to vote");
  } else {
    console.log("Note Indian so cannot vote");
  }
} else if (age > 0 && age < 18) {
  console.log("Cannot vote");
} else {
  console.log("invalid");
}
