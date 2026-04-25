import("mathApp/math").then((math) => {
  const result = math.sum(10, 5);
  document.body.innerHTML = `Result: ${result}`;
});
