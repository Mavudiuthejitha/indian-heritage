// Authentication and Authorization Module

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.token = null;
        this.init();
    }

    init() {
        // Check if user is already logged in
        const savedToken = localStorage.getItem('heritageToken');
        const savedUser = localStorage.getItem('heritageUser');

        if (savedToken && savedUser) {
            this.token = savedToken;
            this.currentUser = JSON.parse(savedUser);
        }
    }

    login(email, password) {
        const result = API.login(email, password);

        if (result.success) {
            this.token = result.token;
            this.currentUser = result.user;

            // Save to localStorage
            localStorage.setItem('heritageToken', result.token);
            localStorage.setItem('heritageUser', JSON.stringify(result.user));

            return { success: true, user: result.user };
        }

        return { success: false, message: result.message };
    }

    register(name, email, password, role) {
        const result = API.register(name, email, password, role);

        if (result.success) {
            this.token = result.token;
            this.currentUser = result.user;

            // Save to localStorage
            localStorage.setItem('heritageToken', result.token);
            localStorage.setItem('heritageUser', JSON.stringify(result.user));

            return { success: true, user: result.user };
        }

        return { success: false, message: result.message };
    }

    logout() {
        this.token = null;
        this.currentUser = null;
        localStorage.removeItem('heritageToken');
        localStorage.removeItem('heritageUser');
    }

    isAuthenticated() {
        return this.token !== null && this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    hasRole(role) {
        return this.currentUser && this.currentUser.role === role;
    }

    hasAnyRole(roles) {
        return this.currentUser && roles.includes(this.currentUser.role);
    }

    canAccess(requiredRoles) {
        if (!this.isAuthenticated()) {
            return false;
        }

        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }

        return this.hasAnyRole(requiredRoles);
    }

    getRoleDisplayName(role) {
        const roleNames = {
            admin: 'Administrator',
            enthusiast: 'Cultural Enthusiast',
            creator: 'Content Creator',
            guide: 'Tour Guide'
        };
        return roleNames[role] || role;
    }

    getRolePermissions(role) {
        const permissions = {
            admin: {
                canManageUsers: true,
                canManageContent: true,
                canManageTours: true,
                canViewAnalytics: true,
                canModerateDiscussions: true,
                canAccessAll: true
            },
            creator: {
                canManageUsers: false,
                canManageContent: true,
                canManageTours: true,
                canViewAnalytics: false,
                canModerateDiscussions: false,
                canAccessAll: false
            },
            guide: {
                canManageUsers: false,
                canManageContent: false,
                canManageTours: true,
                canViewAnalytics: false,
                canModerateDiscussions: false,
                canAccessAll: false
            },
            enthusiast: {
                canManageUsers: false,
                canManageContent: false,
                canManageTours: false,
                canViewAnalytics: false,
                canModerateDiscussions: false,
                canAccessAll: false
            }
        };
        return permissions[role] || permissions.enthusiast;
    }

    hasPermission(permission) {
        if (!this.currentUser) {
            return false;
        }
        const permissions = this.getRolePermissions(this.currentUser.role);
        return permissions[permission] === true;
    }
}

// Create a global auth manager instance
const authManager = new AuthManager();
