import("@trinh178/web-core/app").then((math) => {
  const result = math.sub(10, 5);
  document.body.innerHTML = `Result: ${result}`;
});
