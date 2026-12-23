"use strict";

const process = require("node:process");

/** @type {string|undefined} */
let hostname;
/** @type {number|undefined} */
let port;
/** @type {string|undefined} */
let path;

if (process.env.AWS_LAMBDA_HTTP_ENDPOINT) {
  // AWS Lambda Web Functions
  let portString;
  [hostname, portString] = process.env.AWS_LAMBDA_HTTP_ENDPOINT.split(":", 2);
  port = Number(portString);
} else if (process.env.PORT) {
  if (Number.isSafeInteger(process.env.PORT)) {
    // Node.js convention
    port = Number(process.env.PORT);
  } else {
    // Azure Web Apps
    path = process.env.PORT;
  }
} else {
  // Node.js convention
  port = 3000;
}

module.exports = {
  hostname,
  port,
  path,
  "acmeChallenge": process.env.SWWB_ACME_CHALLENGE || "",
  "hostnameToken": process.env.SWWB_HOSTNAME_TOKEN || "_SWWB_HOST_",
  "publicHostname": process.env.SWWB_PUBLIC_HOSTNAME || "",
  "redirectToHttps": process.env.SWWB_REDIRECT_TO_HTTPS || false,
  "showFuturePosts": process.env.SWWB_SHOW_FUTURE_POSTS || false,
  "siteRoot": process.env.SWWB_SITE_ROOT || "./sites/sample-text"
};
