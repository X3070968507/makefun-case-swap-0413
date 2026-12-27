const fs = require("fs");
const names = fs.readdirSync("/input/");
const name = names[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) {
    data[i] = c ^ 32;
  }
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
