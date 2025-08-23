import { APIRequestContext } from "@playwright/test";
import { PlayList } from "./Playlist.controller";
import req from "express/lib/request";
import { Auth } from "./Auth.controller";
import { Users } from "./User.controller";

export class APIClient {
  playlist: PlayList;
  auth: Auth;
  users: Users;
  constructor(request: APIRequestContext) {
    this.playlist = new PlayList(request);
    this.auth = new Auth(request);
    this.users = new Users(request);
  }
}
