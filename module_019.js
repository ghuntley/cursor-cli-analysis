/**
 * Text Map Getter and Setter utilities module
 * Provides default implementations for getting and setting values in text maps (objects)
 */
var textMapModule = he(textMapExports => {
  // Define this as an ES module
  Object.defineProperty(textMapExports, "__esModule", {
    value: true
  });

  // Initialize exports
  textMapExports.defaultTextMapSetter = textMapExports.defaultTextMapGetter = undefined;

  /**
   * Default text map getter implementation
   * Provides safe access to object properties with null checking
   */
  textMapExports.defaultTextMapGetter = {
    /**
     * Gets a value from the text map by key
     * @param {Object|null} textMap - The object to get the value from
     * @param {string} key - The property key to retrieve
     * @returns {*} The value at the specified key, or undefined if textMap is null
     */
    get(textMap, key) {
      if (textMap == null) {
        return;
      }
      return textMap[key];
    },

    /**
     * Gets all keys from the text map
     * @param {Object|null} textMap - The object to get keys from
     * @returns {string[]} Array of property keys, or empty array if textMap is null
     */
    keys(textMap) {
      if (textMap == null) {
        return [];
      }
      return Object.keys(textMap);
    }
  };

  /**
   * Default text map setter implementation
   * Provides safe setting of object properties with null checking
   */
  textMapExports.defaultTextMapSetter = {
    /**
     * Sets a value in the text map by key
     * @param {Object|null} textMap - The object to set the value on
     * @param {string} key - The property key to set
     * @param {*} value - The value to set
     */
    set(textMap, key, value) {
      if (textMap == null) {
        return;
      }
      textMap[key] = value;
    }
  };
});
