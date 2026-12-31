import { getConfigFilePath, readConfig, setUser } from "./config";

function main() {
  setUser("brady");
  console.log(readConfig());
}

main();
