import jwt from "jsonwebtoken";
import { TokenData } from "../types";

export const signJWT = (
  data: TokenData,
  secret: string,
  expiry: string
): string => {
  const token = jwt.sign(data, secret, {
    expiresIn: expiry,
  });
  return token;
};

export const verifyJWT = (token: string, secret: string): TokenData | null => {
  const decoded = jwt.verify(token, secret) as TokenData;
  return decoded;
};

export function generateVerificationCode(length: number): string {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}
