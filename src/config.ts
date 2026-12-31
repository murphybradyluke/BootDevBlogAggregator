import fs from "fs";
import os from "os";
import path from "path";

export type Config = {
  dbUrl: string;
  currentUserName?: string;
};

export function setUser(username: string): void {
  let configObject = readConfig();
  configObject.currentUserName = username;
  writeConfig(configObject);
}

export function readConfig(): Config {
  const path = getConfigFilePath();
  const json = fs.readFileSync(path, "utf-8");
  const object = JSON.parse(json);
  return validateConfig(object);
}

export function getConfigFilePath(): string {
  const result = path.join(os.homedir(), ".gatorconfig.json");
  return result;
}

export function writeConfig(cfg: Config): void {
  const rawconfig = {
    db_url: cfg.dbUrl,
    current_user_name: cfg.currentUserName,
  };
  fs.writeFileSync(getConfigFilePath(), JSON.stringify(rawconfig));
}

export function validateConfig(rawConfig: any): Config {
  if (!rawConfig || typeof rawConfig !== "object") {
    throw new Error("Config file must be an object");
  }
  if (typeof rawConfig.db_url !== "string") {
    throw new Error("db_url must be a string");
  }
  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };
}
