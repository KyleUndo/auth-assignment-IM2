const serverlessMYSQL = require("serverless-mysql");

const db_conn = serverlessMYSQL({
  config: {
    host: "localhost",
    database: "login_register",
    user: "root",
    password: "",
    port: 3306,
  },
});

// db_conn
//   .connect()
//   .then(() => console.log(`success`))
//   .catch((err) => console.log(err));

module.exports = db_conn;
