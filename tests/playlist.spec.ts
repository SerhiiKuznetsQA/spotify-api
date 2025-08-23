import { expect, request } from "@playwright/test";
import { test } from "../fixtures/fixtures";
import { PlayList } from "../controllers/Playlist.controller";

test(`get playlist by id , should be returned`, async ({ client }) => {
  const response = await client.playlist.getPlaylistById(
    `1mOPL6DH00l1Rr8bW5TfUn`
  );
  console.log(await response.json());
  expect(response.status()).toBe(200);
});

test(`create playlist , should be created`, async ({ client }) => {
  const data = {
    name: "My First Playlist",
    description: "For My hard feature Training",
    public: false,
  };
  const userIdResponse = await client.users.getCurrentUsersProfile();
  const userId = (await userIdResponse.json()).id;
  console.log(`USER ID ${userId}`);
  const response = await client.playlist.createPlayList(`${userId}`, data);
  console.log(await response.json());
  expect(response.status()).toBe(201);
});
