import { sep as pathSeparator } from "path";

const defaultSeparator = pathSeparator || "/";

/**
 * Converts a file:// URI to a file path
 * @param {string} uri - The file:// URI to convert
 * @returns {string} The converted file path
 * @throws {TypeError} If the URI is not a valid file:// URI
 */
export function fileUriToPath(uri) {
  if (typeof uri !== "string" || uri.length <= 7 || uri.substring(0, 7) !== "file://") {
    throw new TypeError("must pass in a file:// URI to convert to a file path");
  }

  let decoded = decodeURI(uri.substring(7));
  const slashIndex = decoded.indexOf("/");
  let hostname = decoded.substring(0, slashIndex);
  let pathname = decoded.substring(slashIndex + 1);

  // Handle localhost
  if (hostname === "localhost") {
    hostname = "";
  }

  // Add UNC prefix for network paths
  if (hostname) {
    hostname = defaultSeparator + defaultSeparator + hostname;
  }

  // Convert Windows drive letters
  pathname = pathname.replace(/^(.+)\|/, "$1:");

  // Convert forward slashes to backslashes on Windows
  if (defaultSeparator === "\\") {
    pathname = pathname.replace(/\//g, "\\");
  }

  // Add leading separator for Unix-style paths
  if (!/^.+:/.test(pathname)) {
    pathname = defaultSeparator + pathname;
  }

  return hostname + pathname;
}

export default fileUriToPath;
