const sync = require("./app/commands/sync");

const command = process.argv[2];

switch (command) {
  case "sync":
    sync();
    break;

  default:
    console.log("Comando não encontrado");
}