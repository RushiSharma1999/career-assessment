// // Simple Express server to handle LinkedIn OAuth (Authorization Code + OIDC userinfo).
// // Environment variables (create server/.env):
// //  - PORT (default 4000)
// //  - FRONTEND_BASE_URL (e.g., http://localhost:3000)
// //  - API_BASE_URL (optional, e.g., http://localhost:4000)
// //  - LINKEDIN_CLIENT_ID
// //  - LINKEDIN_CLIENT_SECRET
// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const axios = require("axios");
// const path = require("path");

// // Load server/.env first, then fallback to project root .env (optional)
// dotenv.config({ path: path.join(__dirname, ".env") });
// dotenv.config({ path: path.join(__dirname, "..", ".env") }); // fallback

// const app = express();
// app.use(cors());

// const PORT = process.env.PORT || 4000;
// const FRONTEND_BASE_URL =
//   process.env.FRONTEND_BASE_URL || "http://localhost:3000";
// const API_BASE_URL = process.env.API_BASE_URL || `http://localhost:${PORT}`;

// // Health check
// app.get("/api/health", (_req, res) => {
//   res.json({ ok: true, service: "social-auth-server" });
// });

// app.get("/api/social-auth/callback", async (req, res) => {
//   console.log("Callback hit:", req.originalUrl);
//   const provider = req.query.provider;
//   const code = req.query.code;

//   if (!provider || !code) {
//     return res.redirect(`${FRONTEND_BASE_URL}/?error=missing_params`);
//   }

//   let user = {};
//   let error;

//   if (provider === "linkedin") {
//     try {
//       const clientId =
//         process.env.LINKEDIN_CLIENT_ID ||
//         process.env.REACT_APP_LINKEDIN_CLIENT_ID ||
//         "";
//       const clientSecret =
//         process.env.LINKEDIN_CLIENT_SECRET ||
//         process.env.REACT_APP_LINKEDIN_CLIENT_SECRET ||
//         "";

//       if (!clientId || !clientSecret) {
//         console.error("Missing LinkedIn client id/secret on server");
//         return res.redirect(
//           `${FRONTEND_BASE_URL}/?error=server_missing_linkedin_credentials`
//         );
//       }

//       const redirectUri = `${API_BASE_URL}/api/social-auth/callback?provider=linkedin`;
//       const params = new URLSearchParams({
//         grant_type: "authorization_code",
//         code: String(code),
//         redirect_uri: redirectUri,
//         client_id: clientId,
//         client_secret: clientSecret,
//       });

//       console.log(
//         "Exchanging code for token at LinkedIn. redirect_uri:",
//         redirectUri
//       );

//       const tokenResp = await axios.post(
//         "https://www.linkedin.com/oauth/v2/accessToken",
//         params.toString(),
//         { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
//       );

//       const tokens = tokenResp.data;
//       if (!tokens.access_token) {
//         console.error("No access_token in LinkedIn token response:", tokens);
//         error = "linkedin_token_failed";
//       } else {
//         console.log("Token exchange success. Fetching userinfo...");
//         const profileResp = await axios.get(
//           "https://api.linkedin.com/v2/userinfo",
//           {
//             headers: { Authorization: `Bearer ${tokens.access_token}` },
//           }
//         );

//         const profile = profileResp.data;
//         if (!profile || profile.error) {
//           console.error("LinkedIn userinfo error:", profile);
//           error = "linkedin_profile_failed";
//         } else {
//           user = {
//             id: profile.sub,
//             name:
//               profile.name ||
//               (profile.given_name && profile.family_name
//                 ? `${profile.given_name} ${profile.family_name}`
//                 : profile.given_name || ""),
//             email: profile.email ?? null,
//             picture: profile.picture ?? null,
//             provider: "linkedin",
//           };
//         }
//       }
//     } catch (e) {
//       console.error("LinkedIn auth error:", e.response?.data || e.message);
//       error = "linkedin_auth_exception";
//     }
//   } else {
//     error = "invalid_provider";
//   }

//   if (error) {
//     const url = `${FRONTEND_BASE_URL}/?error=${encodeURIComponent(error)}`;
//     console.log("Redirecting to frontend with error:", url);
//     return res.redirect(url);
//   }
//   const userParam = encodeURIComponent(
//     Buffer.from(JSON.stringify(user)).toString("base64")
//   );
//   const url = `${FRONTEND_BASE_URL}/social-auth-redirect?user=${userParam}`;
//   console.log("Redirecting to frontend success URL:", url);
//   return res.redirect(url);
// });

// app.listen(PORT, () => {
//   console.log(`Auth server listening on ${API_BASE_URL}`);
// });

// server/index.js
const app = require("./app");

if (require.main === module) {
  const port = process.env.PORT || 4000;
  app.listen(port, () =>
    console.log(`Auth server (dev) on http://localhost:${port}`)
  );
}

module.exports = app;
