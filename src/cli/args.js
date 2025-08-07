import { Command, Option } from "commander";
import { exitWithError } from "./process.js";

/**
 * Create and configure the main CLI program
 * @returns {Command} Configured Commander program
 */
export function createCLIProgram() {
  const program = new Command()
    .name("cursor-agent")
    .description("Cursor Agent")
    .version("32c684dc5c8a0e364043db77d4e5b9a5dc1e2d3b", "-v, --version", "Output the version number")
    .helpOption("-h, --help", "Display help for command")
    .helpCommand("help [command]", "Display help for command");
  
  // Hidden endpoint option
  program.addOption(
    new Option("-e, --endpoint <url>", "API endpoint URL (defaults to https://api2.cursor.sh)")
      .hideHelp()
  );
  
  // Hidden debug option
  program.addOption(
    new Option("-d, --debug", "Enable debug mode with local log server")
      .hideHelp()
  );
  
  // API key option
  program.option(
    "-a, --api-key <key>", 
    "API key for authentication (can also use CURSOR_API_KEY env var)"
  );
  
  // Hidden insecure option
  program.addOption(
    new Option("-k, --insecure", "Allow insecure HTTPS connections")
      .hideHelp()
  );
  
  // Print option for scripts
  program.option(
    "-p, --print", 
    "Print responses to console (for scripts or non-interactive use). Has access to all tools, including write and bash.", 
    false
  );
  
  // Output format option
  program.option(
    "--output-format <format>", 
    "Output format (only works with --print): text | json | stream-json", 
    "stream-json"
  );
  
  // Fullscreen mode
  program.option(
    "--fullscreen", 
    "Enable fullscreen mode", 
    false
  );
  
  // Resume chat session
  program.option(
    "--resume [chatId]", 
    "Resume a chat session.", 
    false
  );
  
  // Model selection
  program.option(
    "-m, --model <model>", 
    "Model to use (e.g., gpt-5, sonnet-4, sonnet-4-thinking)"
  );
  
  // Force mode
  program.option(
    "-f, --force", 
    "Force allow commands unless explicitly denied", 
    false
  );
  
  return program;
}

/**
 * Add authentication commands to the program
 * @param {Command} program - Commander program
 * @param {object} config - Configuration object
 */
export function addAuthCommands(program, config) {
  // Login command
  program
    .command("login")
    .description("Authenticate with Cursor")
    .action(() => handleLogin(config));
  
  // Logout command
  program
    .command("logout")
    .description("Sign out and clear stored authentication")
    .action(() => handleLogout(config));
  
  // Status command
  program
    .command("status")
    .description("Check authentication status")
    .action(() => handleStatus(config));
}

/**
 * Add development commands to the program (if in dev mode)
 * @param {Command} program - Commander program
 * @param {boolean} isDevMode - Whether development mode is enabled
 */
export function addDevCommands(program, isDevMode) {
  if (!isDevMode) return;
  
  // Development login command
  program
    .command("dev-login")
    .description("authenticate with development backend (dev only)")
    .option("-e, --endpoint <url>", "Development backend URL", "https://localhost:8000")
    .option("-t, --trial", "login with free trial account instead of pro", false)
    .addOption(
      new Option("-k, --insecure", "allow insecure HTTPS connections (ignore SSL certificate errors)")
        .hideHelp()
    )
    .action((options) => handleDevLogin(options));
}

/**
 * Add utility commands to the program
 * @param {Command} program - Commander program
 */
export function addUtilityCommands(program) {
  // Hidden worker server command
  program
    .command("worker-server <socketPath>", { hidden: true })
    .description("run a worker server")
    .action(async (socketPath) => {
      await handleWorkerServer(socketPath);
    });
  
  // Hidden install command
  program
    .command("install <version> <urlPrefix>", { hidden: true })
    .description("Install Cursor Agent with specified version and URL prefix")
    .action(async (version, urlPrefix) => {
      await handleInstall(version, urlPrefix);
    });
  
  // Update command
  program
    .command("update")
    .alias("upgrade")
    .description("Update Cursor Agent to the latest version")
    .action(async () => {
      const options = program.opts();
      await handleUpdate(options);
    });
}

/**
 * Add main chat commands to the program
 * @param {Command} program - Commander program
 * @param {function} chatHandler - Chat handler function
 * @param {boolean} isDevMode - Whether development mode is enabled
 */
export function addChatCommands(program, chatHandler, isDevMode = false) {
  // Default chat command
  const chatCommand = program
    .command("chat", { isDefault: true, hidden: true })
    .description("start the Cursor Agent")
    .argument("[prompt...]", "Initial prompt for the agent")
    .action(async (prompt) => {
      await chatHandler(prompt, chatCommand.optsWithGlobals());
    });
  
  // Development-only options
  if (isDevMode) {
    chatCommand.option("--ian-dev", "Dev-only: run Ian's Ink component demos", false);
    chatCommand.option("--markdown-test", "Dev-only: run Markdown renderer test UI", false);
    chatCommand.option("--tool-gallery", "Dev-only: render a gallery of tool UIs with dummy data", false);
  }
  
  // List/resume commands
  program
    .command("ls")
    .description("Resume a chat session")
    .action(async () => {
      await chatHandler([], { resume: true });
    });
  
  program
    .command("resume")
    .description("Resume the latest chat session")
    .action(async () => {
      await chatHandler([], { resume: "-1" });
    });
}

/**
 * Validate CLI arguments and options
 * @param {object} options - Parsed options
 */
export function validateOptions(options) {
  // Validate output format with print option
  if (options.outputFormat && !options.print) {
    exitWithError(1, "Error: --output-format can only be used with --print");
  }
  
  // Validate output format value
  const validFormats = ["text", "json", "stream-json"];
  if (options.outputFormat && !validFormats.includes(options.outputFormat)) {
    exitWithError(1, `Error: Invalid output format '${options.outputFormat}'. Valid formats: ${validFormats.join(", ")}`);
  }
}

/**
 * Parse output format option
 * @param {string} format - Format string
 * @returns {string} Validated format
 */
export function parseOutputFormat(format) {
  const validFormats = ["text", "json", "stream-json"];
  
  if (!format) {
    return "stream-json"; // default
  }
  
  if (!validFormats.includes(format)) {
    throw new Error(`Invalid output format '${format}'. Valid formats: ${validFormats.join(", ")}`);
  }
  
  return format;
}

// Placeholder handlers - these would be implemented with actual functionality

function handleLogin(config) {
  console.log("Login handler would be implemented here");
}

function handleLogout(config) {
  console.log("Logout handler would be implemented here");
}

function handleStatus(config) {
  console.log("Status handler would be implemented here");
}

function handleDevLogin(options) {
  console.log("Development login handler would be implemented here", options);
}

async function handleWorkerServer(socketPath) {
  console.log(`Worker server handler would be implemented here for socket: ${socketPath}`);
}

async function handleInstall(version, urlPrefix) {
  console.log(`Install handler would be implemented here for version ${version} with URL prefix ${urlPrefix}`);
}

async function handleUpdate(options) {
  console.log("Update handler would be implemented here", options);
}

/**
 * Setup and parse CLI arguments
 * @param {function} chatHandler - Main chat handler function
 * @param {object} config - Configuration object
 * @param {boolean} isDevMode - Whether development mode is enabled
 */
export async function setupCLI(chatHandler, config = {}, isDevMode = false) {
  try {
    const program = createCLIProgram();
    
    addAuthCommands(program, config);
    addDevCommands(program, isDevMode);
    addUtilityCommands(program);
    addChatCommands(program, chatHandler, isDevMode);
    
    await program.parseAsync(process.argv);
  } catch (error) {
    console.error("CLI setup error:", error);
    process.exit(1);
  }
}
