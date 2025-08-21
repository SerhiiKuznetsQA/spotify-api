import { expect, request } from "@playwright/test";
import { test } from "../fixtures/fixtures";
import { PlayList } from "../controllers/Playlist.controller";

test(`get playlist by id , should be returned`, async ({ request }) => {
  const playlist = new PlayList(request);
  const response = await playlist.getPlaylistById(`3cEYpjA9oz9GiPac4AsH4n`);

  expect(response.status()).toBe(200);
});

test(`create playlist , should be created`, async ({ request }) => {
  const data = {
    name: "My First Playlist",
    description: "For My hard feature Training",
    public: false,
  };
  const playlist = new PlayList(request);
  const userIdResponse = await request.get(`https://api.spotify.com/v1/me`, {});
  const userId = (await userIdResponse.json()).id;
  const response = await playlist.createPlayList(`${userId}`, data);
  expect(response.status()).toBe(200);
});
