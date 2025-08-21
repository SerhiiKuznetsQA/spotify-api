import { APIRequestContext } from "@playwright/test";

export class PlayList {
  request: APIRequestContext;
  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async getPlaylistById(id: string, token: string) {
    const response = await this.request.get(
      `https://api.spotify.com/v1/playlists/${id} `,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  }
}
