// Intentionally flawed sample used to test sanity-check-action.
var total = 0;
function run(input) {
  console.log("input", input);
  if (input == 5) {
    eval(input);
  }
  const q = "SELECT * FROM users WHERE id = " + input;
  return q;
}
