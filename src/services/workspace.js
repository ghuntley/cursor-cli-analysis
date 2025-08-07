/**
 * Workspace Detection and Management Service
 * Handles workspace path detection, git repository identification, and workspace configuration
 */

import { access, readFile, constants } from "fs/promises";
import { dirname, resolve, join, parse } from "path";

/**
 * Workspace configuration and state
 */
class WorkspaceManager {
  constructor(basePath = process.cwd()) {
    this.basePath = resolve(basePath);
    this.isRepository = null;
    this.rootPath = null;
    this.gitPath = null;
  }

  /**
   * Gets the current working directory
   */
  getCurrentPath() {
    return this.basePath;
  }

  /**
   * Sets the workspace base path
   */
  setBasePath(path) {
    this.basePath = resolve(path);
    // Reset cached values when path changes
    this.isRepository = null;
    this.rootPath = null;
    this.gitPath = null;
  }

  /**
   * Detects if the current workspace is a git repository
   */
  async detectRepository() {
    if (this.isRepository !== null) {
      return this.isRepository;
    }

    try {
      const gitPath = await this.findGitDirectory();
      this.isRepository = !!gitPath;
      this.gitPath = gitPath;
      return this.isRepository;
    } catch (error) {
      this.isRepository = false;
      return false;
    }
  }

  /**
   * Finds the .git directory by traversing up the directory tree
   */
  async findGitDirectory() {
    let currentPath = resolve(this.basePath);
    const rootPath = parse(currentPath).root;

    while (currentPath !== rootPath) {
      try {
        const gitPath = join(currentPath, ".git");
        await access(gitPath, constants.F_OK);
        return gitPath;
      } catch (error) {
        // .git directory not found, continue searching up
      }

      const parentPath = dirname(currentPath);
      if (parentPath === currentPath) {
        break; // Reached filesystem root
      }
      currentPath = parentPath;
    }

    return null;
  }

  /**
   * Gets the repository root path (directory containing .git)
   */
  async getRepositoryRoot() {
    if (this.rootPath) {
      return this.rootPath;
    }

    const gitPath = await this.findGitDirectory();
    if (gitPath) {
      this.rootPath = dirname(gitPath);
      return this.rootPath;
    }

    return null;
  }

  /**
   * Detects project root by looking for common project indicators
   */
  async detectProjectRoot() {
    let currentPath = resolve(this.basePath);
    const rootPath = parse(currentPath).root;

    const projectIndicators = [
      "package.json",
      "Cargo.toml",
      "pyproject.toml",
      "go.mod",
      ".git",
      "pom.xml",
      "build.gradle",
      "Gemfile",
      "composer.json"
    ];

    while (currentPath !== rootPath) {
      for (const indicator of projectIndicators) {
        try {
          const indicatorPath = join(currentPath, indicator);
          await access(indicatorPath, constants.F_OK);
          return currentPath;
        } catch (error) {
          // Indicator not found, continue checking
        }
      }

      const parentPath = dirname(currentPath);
      if (parentPath === currentPath) {
        break;
      }
      currentPath = parentPath;
    }

    // If no project root found, return the current directory
    return this.basePath;
  }

  /**
   * Gets workspace metadata including git status and project info
   */
  async getWorkspaceInfo() {
    const [isRepo, projectRoot] = await Promise.all([
      this.detectRepository(),
      this.detectProjectRoot()
    ]);

    const info = {
      path: this.basePath,
      isRepository: isRepo,
      projectRoot,
      gitPath: this.gitPath
    };

    if (isRepo) {
      try {
        info.repositoryRoot = await this.getRepositoryRoot();
      } catch (error) {
        // Git info not available
      }
    }

    return info;
  }

  /**
   * Checks if a path is within the current workspace
   */
  isWithinWorkspace(filePath) {
    const resolvedPath = resolve(filePath);
    const workspacePath = resolve(this.basePath);
    return resolvedPath.startsWith(workspacePath);
  }

  /**
   * Gets relative path from workspace root
   */
  getRelativePath(filePath) {
    const resolvedPath = resolve(filePath);
    const workspacePath = resolve(this.basePath);
    
    if (resolvedPath.startsWith(workspacePath)) {
      return resolvedPath.slice(workspacePath.length + 1);
    }
    
    return filePath;
  }

  /**
   * Resolves a path relative to the workspace
   */
  resolvePath(relativePath) {
    return resolve(this.basePath, relativePath);
  }
}

/**
 * Creates a workspace manager for the given path
 */
export function createWorkspaceManager(basePath) {
  return new WorkspaceManager(basePath);
}

/**
 * Detects if the given path is within a git repository
 */
export async function isRepository(path = process.cwd()) {
  const manager = new WorkspaceManager(path);
  return await manager.detectRepository();
}

/**
 * Finds the git repository root for the given path
 */
export async function findRepositoryRoot(path = process.cwd()) {
  const manager = new WorkspaceManager(path);
  return await manager.getRepositoryRoot();
}

/**
 * Detects the project root for the given path
 */
export async function detectProjectRoot(path = process.cwd()) {
  const manager = new WorkspaceManager(path);
  return await manager.detectProjectRoot();
}

/**
 * Gets comprehensive workspace information
 */
export async function getWorkspaceInfo(path = process.cwd()) {
  const manager = new WorkspaceManager(path);
  return await manager.getWorkspaceInfo();
}

/**
 * Checks if the current directory is a workspace
 */
export async function isWorkspace(path = process.cwd()) {
  try {
    const info = await getWorkspaceInfo(path);
    return info.isRepository || info.projectRoot !== path;
  } catch (error) {
    return false;
  }
}

/**
 * Gets the effective workspace root (git root or project root)
 */
export async function getWorkspaceRoot(path = process.cwd()) {
  const info = await getWorkspaceInfo(path);
  return info.repositoryRoot || info.projectRoot || path;
}

// Default workspace manager instance
export const workspace = createWorkspaceManager();
