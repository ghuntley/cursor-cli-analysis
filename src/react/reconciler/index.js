// React Reconciler Index - Core reconciler functionality
export {
  // Core Container Management
  createContainer,
  createHydrationContainer,
  updateContainer,
  updateContainerSync,
  getPublicRootInstance,

  // Rendering Control
  flushSyncFromReconciler,
  flushSyncWork,
  flushPassiveEffects,
  batchedUpdates,
  discreteUpdates,
  deferredUpdates,

  // Hydration
  attemptSynchronousHydration,
  attemptContinuousHydration,
  attemptHydrationAtCurrentPriority,

  // Testing/Development
  findHostInstance,
  findHostInstanceWithNoPortals,
  findHostInstanceWithWarning,
  injectIntoDevTools,
  isAlreadyRendering,

  // Selectors (for testing)
  createComponentSelector,
  createHasPseudoClassSelector,
  createRoleSelector,
  createTestNameSelector,
  createTextSelector,
  findAllNodes,
  findBoundingRects,
  getFindAllNodesFailureDescription,
  focusWithin,
  observeVisibleRects,

  // Portals
  createPortal,

  // Error Handling
  defaultOnCaughtError,
  defaultOnRecoverableError,
  defaultOnUncaughtError,
  shouldError,
  shouldSuspend,

  // Host Transitions
  startHostTransition
} from './module_203.js';
