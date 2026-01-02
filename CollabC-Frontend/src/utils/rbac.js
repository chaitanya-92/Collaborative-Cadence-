/**
 * Role-Based Access Control (RBAC) Utilities
 */

export const ROLES = {
  USER: "user",
  ARTIST: "artist",
  PRODUCER: "producer",
  LYRICIST: "lyricist",
};

export const PERMISSIONS = {
  // Content Management
  CREATE_BEAT: ["producer", "artist"],
  UPDATE_BEAT: ["producer", "artist"],
  DELETE_BEAT: ["producer", "artist"],
  CREATE_LYRICS: ["lyricist", "artist"],
  UPDATE_LYRICS: ["lyricist", "artist"],
  DELETE_LYRICS: ["lyricist", "artist"],
  
  // Dashboard Access
  VIEW_PRODUCER_DASHBOARD: ["producer", "artist"],
  VIEW_LYRICIST_DASHBOARD: ["lyricist", "artist"],
  
  // Features
  CREATE_POST: ["user", "artist", "producer", "lyricist"],
  VIEW_FEED: ["user", "artist", "producer", "lyricist"],
  VIEW_EXPLORE: ["user", "artist", "producer", "lyricist"],
};

/**
 * Check if user has permission for an action
 */
export const hasPermission = (user, permission) => {
  if (!user) return false;
  
  const allowedRoles = PERMISSIONS[permission] || [];
  const userRole = user.role;
  const artistType = user.artistType;
  
  // Check direct role match
  if (allowedRoles.includes(userRole)) return true;
  
  // Check artist type for artist role
  if (userRole === ROLES.ARTIST && artistType) {
    return allowedRoles.includes(artistType);
  }
  
  return false;
};

/**
 * Check if user can access a route
 */
export const canAccessRoute = (user, requiredRole) => {
  if (!user) return false;
  
  if (requiredRole === "any") return true;
  
  if (Array.isArray(requiredRole)) {
    return requiredRole.includes(user.role) || 
           (user.role === ROLES.ARTIST && requiredRole.includes(user.artistType));
  }
  
  return user.role === requiredRole || 
         (user.role === ROLES.ARTIST && user.artistType === requiredRole);
};

/**
 * Check if user owns a resource
 */
export const isOwner = (user, resourceUserId) => {
  if (!user || !resourceUserId) return false;
  return user.id === resourceUserId || user._id === resourceUserId;
};

/**
 * Get user's display role
 */
export const getUserDisplayRole = (user) => {
  if (!user) return "Guest";
  
  if (user.role === ROLES.ARTIST && user.artistType) {
    return user.artistType.charAt(0).toUpperCase() + user.artistType.slice(1);
  }
  
  return user.role.charAt(0).toUpperCase() + user.role.slice(1);
};

