const app = require("./src/app.js");

const { APP_PORT } = require("./src/config/app.config");

app.listen(APP_PORT, () => {
  console.log(`Server running at http://localhost:${APP_PORT}`);
});
