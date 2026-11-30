// @ts-check
import { appRoot } from "@prisma/composer";
import nodewsService from "./service.mjs";

export default appRoot("aeuio", ({ provision }) => {
  provision(nodewsService);
});
