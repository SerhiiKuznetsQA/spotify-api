const dotenv = require("dotenv")
const path = require("path")


dotenv.config({ path: path.resolve(__dirname, ".env") })

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID


const REDIRECT_URI = "https://5332b72d2c99.ngrok-free.app/callback";

const scope = [
  "playlist-modify-public",
  "user-library-modify",
  "user-library-read",
  "playlist-modify-private",
  "playlist-read-private",
  "user-read-private",
  "user-read-email",
].join(" ");



function generateAuthUrl() {
    const params = new URLSearchParams({
        response_type: "code",
        client_ID: CLIENT_ID,
        scope: scope, 
        redirect_uri: REDIRECT_URI,
        state: "playlist-test", 
    })

    const authUrl = `https://accounts.spotify.com/authorize?${params.toString()}`

    console.log(authUrl);

    return authUrl
}

generateAuthUrl()