var apiKey = "sk_live_1234567890abcdef";
function run(input) {
  console.log("input", input);
  if (input == 5) {
    eval(input);
  }
  const q = "SELECT * FROM users WHERE id = " + input;
  return q;
}
