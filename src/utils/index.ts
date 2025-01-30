import { generateInventoryID } from "./generateProductID";
import { signJWT, verifyJWT } from "./jwt";

const capitalizeEachWord = (str: string) => {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export { signJWT, verifyJWT, generateInventoryID, capitalizeEachWord };
