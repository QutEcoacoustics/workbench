---
title: API tokens
description: Get your personal authentication token from your profile, learn how long it lasts, and use it in API requests.
weight: 10
---

Scripts and tools authenticate with your personal **authentication token**
(also called an API token). Treat it like your password: never share it or
paste it into a support request.

## Get your token

1. Sign in to {{< brand >}}.
2. Choose {{< menu-item "profile-view" >}} from the menu.
3. Find the **Authentication Token** card. Choose the show button to reveal
   the token, or use the copy button next to it.

## Use your token

The API accepts the same token in either of two places:

- **Request header (preferred):** `Authorization: Token token="YOUR_TOKEN"`
- **Query string:** `GET /projects/1?user_token=YOUR_TOKEN`

The header keeps your token out of the URL. A URL containing `user_token`
can expose it in browser history, server logs, or shared links.

## When your token expires

Signing out invalidates your token immediately. It also expires after
**24 hours of inactivity** by default. Authenticated activity restarts
that clock: the 24 hours run from your last activity, not from when you
copied the token.

If a script stops working because its token expired:

1. Sign in again and copy the current token from your profile.
2. Replace the expired token in your script's settings.

See the [API authentication reference](https://github.com/QutEcoacoustics/baw-server/wiki/API:-Authentication)
for other sign-in methods.
