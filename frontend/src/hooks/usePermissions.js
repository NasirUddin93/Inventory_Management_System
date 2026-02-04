export const usePermissions = () => {
    const permissions = new Set([
        'purchase.view',
        'purchase.create',
        'purchase.approve',
        'sales.view',
        'sales.create',
        'inventory.view',
        'inventory.adjust',
        'reports.view',
    ]);

    const can = (permission) => permissions.has(permission);

    return { can };
};
