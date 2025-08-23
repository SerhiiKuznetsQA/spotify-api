import test, { request } from "@playwright/test";
import { Auth } from "../controllers/Auth.controller";

test(`refresh token`, async ({ request }) => {
  await new Auth(request).refreshAndSaveToken();
});
