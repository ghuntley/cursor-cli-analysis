/**
 * Version compatibility module
 * Provides functionality to check if versions are compatible with a given base version
 */
var versionCompatibilityModule = he(exports => {
  // Define this as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize exports
  exports.isCompatible = exports._makeCompatibilityCheck = undefined;
  
  // Import version information (likely contains VERSION constant)
  var versionInfo = uke();
  
  // Regular expression to parse semantic version strings (major.minor.patch-prerelease)
  var semanticVersionRegex = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
  
  /**
   * Creates a compatibility check function for a given base version
   * @param {string} baseVersion - The base version to check compatibility against
   * @returns {function} A function that checks if a given version is compatible
   */
  function makeCompatibilityCheck(baseVersion) {
    // Cache for compatible versions (returns true)
    let compatibleVersions = new Set([baseVersion]);
    
    // Cache for incompatible versions (returns false)
    let incompatibleVersions = new Set();
    
    // Parse the base version using semantic version regex
    let baseVersionMatch = baseVersion.match(semanticVersionRegex);
    
    // If base version doesn't match semantic versioning, return function that always returns false
    if (!baseVersionMatch) {
      return () => false;
    }
    
    // Extract version components from the base version
    let baseVersionParts = {
      major: +baseVersionMatch[1],
      minor: +baseVersionMatch[2], 
      patch: +baseVersionMatch[3],
      prerelease: baseVersionMatch[4]
    };
    
    // If base version has prerelease, only exact matches are compatible
    if (baseVersionParts.prerelease != null) {
      return function checkExactMatch(versionToCheck) {
        return versionToCheck === baseVersion;
      };
    }
    
    /**
     * Helper function to mark a version as incompatible
     * @param {string} version - Version to mark as incompatible
     * @returns {boolean} Always returns false
     */
    function markAsIncompatible(version) {
      incompatibleVersions.add(version);
      return false;
    }
    
    /**
     * Helper function to mark a version as compatible
     * @param {string} version - Version to mark as compatible
     * @returns {boolean} Always returns true
     */
    function markAsCompatible(version) {
      compatibleVersions.add(version);
      return true;
    }
    
    /**
     * Main compatibility check function
     * @param {string} versionToCheck - Version string to check for compatibility
     * @returns {boolean} True if compatible, false otherwise
     */
    return function checkCompatibility(versionToCheck) {
      // Check cache first - if already determined to be compatible
      if (compatibleVersions.has(versionToCheck)) {
        return true;
      }
      
      // Check cache first - if already determined to be incompatible
      if (incompatibleVersions.has(versionToCheck)) {
        return false;
      }
      
      // Parse the version to check
      let versionMatch = versionToCheck.match(semanticVersionRegex);
      
      // If version doesn't match semantic versioning format, mark as incompatible
      if (!versionMatch) {
        return markAsIncompatible(versionToCheck);
      }
      
      // Extract version components
      let versionParts = {
        major: +versionMatch[1],
        minor: +versionMatch[2],
        patch: +versionMatch[3],
        prerelease: versionMatch[4]
      };
      
      // Prerelease versions are not compatible (except exact matches handled above)
      if (versionParts.prerelease != null) {
        return markAsIncompatible(versionToCheck);
      }
      
      // Different major versions are incompatible (breaking changes)
      if (baseVersionParts.major !== versionParts.major) {
        return markAsIncompatible(versionToCheck);
      }
      
      // Special case for major version 0 (development versions)
      // Only compatible if minor version matches and patch is greater or equal
      if (baseVersionParts.major === 0) {
        if (baseVersionParts.minor === versionParts.minor && baseVersionParts.patch <= versionParts.patch) {
          return markAsCompatible(versionToCheck);
        }
        return markAsIncompatible(versionToCheck);
      }
      
      // For stable versions (major >= 1), compatible if minor version is greater or equal
      // (follows semantic versioning backward compatibility rules)
      if (baseVersionParts.minor <= versionParts.minor) {
        return markAsCompatible(versionToCheck);
      }
      
      // Minor version is lower, incompatible
      return markAsIncompatible(versionToCheck);
    };
  }
  
  // Export the compatibility check factory function
  exports._makeCompatibilityCheck = makeCompatibilityCheck;
  
  // Export a pre-configured compatibility check for the current version
  exports.isCompatible = makeCompatibilityCheck(versionInfo.VERSION);
});
