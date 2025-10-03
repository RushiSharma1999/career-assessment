// require("dotenv").config();
// const express = require("express");
// const app = express();

// app.use(express.json());

// // EXAMPLE ROUTE (keep your existing routes here)
// app.get("/health", (req, res) => res.json({ ok: true }));

// module.exports = app;

// server/app.js
const path = require("path");
const dotenv = require("dotenv");
const express = require("express");
const axios = require("axios");

// Load local env for dev; on Vercel, process.env already has your vars
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config({ path: path.join(__dirname, "..", ".env") }); // fallback

const app = express();
app.use(express.json());

// Helper: figure out the current origin (works on Vercel & local dev)
function getOrigin(req) {
  const proto = req.headers["x-forwarded-proto"] || "http";
  const host = req.headers.host;
  if (proto && host) return `${proto}://${host}`;
  // Fallbacks for local dev
  return (
    process.env.PUBLIC_BASE_URL ||
    process.env.API_BASE_URL ||
    `http://localhost:${process.env.PORT || 4000}`
  );
}

// Optional: if you really need a separate frontend URL, you can still set FRONTEND_BASE_URL in Vercel
function getFrontendBase(req) {
  return process.env.FRONTEND_BASE_URL || getOrigin(req);
}

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "social-auth-server" });
});

// OAuth callback
app.get("/api/social-auth/callback", async (req, res) => {
  const provider = req.query.provider;
  const code = req.query.code;

  if (!provider || !code) {
    return res.redirect(`${getFrontendBase(req)}/?error=missing_params`);
  }

  let user = {};
  let error;

  if (provider === "linkedin") {
    try {
      const clientId =
        process.env.LINKEDIN_CLIENT_ID ||
        process.env.REACT_APP_LINKEDIN_CLIENT_ID ||
        "";
      const clientSecret =
        process.env.LINKEDIN_CLIENT_SECRET ||
        process.env.REACT_APP_LINKEDIN_CLIENT_SECRET ||
        "";

      if (!clientId || !clientSecret) {
        return res.redirect(
          `${getFrontendBase(req)}/?error=server_missing_linkedin_credentials`
        );
      }

      // Build redirect_uri that matches the current deployment’s domain
      const origin = getOrigin(req);
      const redirectUri = `${origin}/api/social-auth/callback?provider=linkedin`;

      const params = new URLSearchParams({
        grant_type: "authorization_code",
        code: String(code),
        redirect_uri: redirectUri,
        client_id: clientId,
        client_secret: clientSecret,
      });

      const tokenResp = await axios.post(
        "https://www.linkedin.com/oauth/v2/accessToken",
        params.toString(),
        { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );

      const tokens = tokenResp.data;
      if (!tokens.access_token) {
        error = "linkedin_token_failed";
      } else {
        const profileResp = await axios.get(
          "https://api.linkedin.com/v2/userinfo",
          { headers: { Authorization: `Bearer ${tokens.access_token}` } }
        );
        const profile = profileResp.data;
        if (!profile || profile.error) {
          error = "linkedin_profile_failed";
        } else {
          user = {
            id: profile.sub,
            name:
              profile.name ||
              (profile.given_name && profile.family_name
                ? `${profile.given_name} ${profile.family_name}`
                : profile.given_name || ""),
            email: profile.email ?? null,
            picture: profile.picture ?? null,
            provider: "linkedin",
          };
        }
      }
    } catch (e) {
      console.error("LinkedIn auth error:", e.response?.data || e.message);
      error = "linkedin_auth_exception";
    }
  } else {
    error = "invalid_provider";
  }

  if (error) {
    return res.redirect(
      `${getFrontendBase(req)}/?error=${encodeURIComponent(error)}`
    );
  }

  const userParam = encodeURIComponent(
    Buffer.from(JSON.stringify(user)).toString("base64")
  );
  return res.redirect(
    `${getFrontendBase(req)}/social-auth-redirect?user=${userParam}`
  );
});

module.exports = app;
