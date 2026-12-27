f = require("fs");
n = f.readdirSync("/input/")[0];
b = f.readFileSync("/input/" + n);
b.forEach((c, j) => {
  if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) b[j] = c ^ 32;
});
f.writeFileSync("/output/" + n.slice(0, -3) + ".out", b);
