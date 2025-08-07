/**
 * Example usage of the extracted CLI framework
 */

import { startCLI, findRipgrepBinary, processError } from "./index.js";

/**
 * Example chat handler function
 * @param {string[]} prompt - Initial prompt arguments
 * @param {object} options - CLI options
 */
async function handleChat(prompt, options) {
  try {
    console.log("Chat handler called with:");
    console.log("  Prompt:", prompt.join(" "));
    console.log("  Options:", options);
    
    // Example: Find and validate ripgrep
    if (!options.skipRipgrep) {
      console.log("Finding ripgrep binary...");
      const rgPath = await findRipgrepBinary();
      console.log("Found ripgrep at:", rgPath);
    }
    
    // Example: Handle different modes
    if (options.print) {
      console.log("Running in print mode for scripts");
      // Handle script/non-interactive mode
    } else {
      console.log("Running in interactive mode");
      // Handle interactive mode
    }
    
    // Example: Handle resume functionality
    if (options.resume) {
      console.log("Resuming chat session:", options.resume);
    }
    
    // Your actual chat implementation would go here
    console.log("Chat implementation would run here...");
    
  } catch (error) {
    await processError("chat.handler", error);
    process.exit(1);
  }
}

/**
 * Example configuration
 */
const config = {
  // Your configuration options would go here
  apiEndpoint: "https://api2.cursor.sh",
  // ... other config
};

/**
 * Example startup
 */
async function main() {
  try {
    await startCLI(handleChat, {
      config,
      isDevMode: process.env.NODE_ENV === "development"
    });
  } catch (error) {
    console.error("Failed to start CLI:", error);
    process.exit(1);
  }
}

// Run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { main, handleChat };
