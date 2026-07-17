const config = require('./src/config');
require('./src/config/database'); // connects and ensures the schema exists
const app = require('./src/app');

app.listen(config.port, () => {
  console.log(`Server is running on http://localhost:${config.port}`);
});
