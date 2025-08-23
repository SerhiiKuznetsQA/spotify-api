import { test as base, expect, request } from "@playwright/test";
import { SpotifyTokenResponse, TokenHelper } from "./TokenHelper";
import { use } from "express/lib/application";
import { APIClient } from "../controllers/APIClient";

type Fixtures = {
  tokens: SpotifyTokenResponse;
  client: APIClient;
};

export const test = base.extend<Fixtures>({
  tokens: async ({}, use) => {
    const apiContext = await request.newContext();

    let tokens = await TokenHelper.getToken();
    tokens = await TokenHelper.refreshTokenIfNeeded(tokens, apiContext);

    await use(tokens);
  },
  request: async ({ tokens }, use) => {
    const context = await request.newContext({
      extraHTTPHeaders: {
        Authorization: `Bearer ${tokens.access_token}`,
      },
    });
    await use(context);
  },
  client: async ({ request }, use) => {
    const client = new APIClient(request);
    await use(client);
  },
});
