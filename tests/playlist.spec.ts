import { expect, request } from "@playwright/test";
import { test } from "../fixtures/fixtures";
import { PlayList } from "../controllers/Playlist.controller";

test(`get playlist by id , should be returned`, async ({ request, token }) => {
  const playlist = new PlayList(request);
  const response = await playlist.getPlaylistById(
    `3cEYpjA9oz9GiPac4AsH4n`,
    token
  );

  expect(response.status()).toBe(200);
});
