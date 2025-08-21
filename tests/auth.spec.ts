import { expect, request } from "@playwright/test";
import { test } from "../fixtures/fixtures";

test("get token should be valid", async ({ request }) => {
  console.log(process.env.SPOTIFY_CLIENT_ID);
  console.log(process.env.SPOTIFY_CLIENT_SECRET);
  const response = await request.post(
    `https://accounts.spotify.com/api/token`,
    {
      form: {
        grant_type: "client_credentials",
      },
      headers: {
        Authorization:
          "Basic " +
          Buffer.from(
            process.env.SPOTIFY_CLIENT_ID +
              ":" +
              process.env.SPOTIFY_CLIENT_SECRET
          ).toString("base64"),
      },
    }
  );
  console.log(await response.json());
  expect(response.status()).toBe(200);
  const token = (await response.json()).access_token;
  console.log(token);
  expect(token).toBeDefined();
});

test.skip(`get show ,should be a valid`, async ({ request, token }) => {
  const id = `38bS44xjbVVZ3No3ByF1dJ`;
  const response = await request.get(`https://api.spotify.com/v1/shows/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  expect(responseBody).toBeDefined();
});

test.skip(`get show by name using query params should be in a list`, async ({
  request,
  token,
}) => {
  const response = await request.get(`https://api.spotify.com/v1/search`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      q: "qa балачки",
      type: "show",
    },
  });
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  expect(responseBody).toBeDefined();
});
