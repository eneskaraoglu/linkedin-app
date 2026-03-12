import { randomBytes } from "crypto";

export function createOauthState() {
  return randomBytes(16).toString("hex");
}
