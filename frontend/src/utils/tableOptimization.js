import React, { memo, useCallback } from 'react';

/**
 * Higher-order component for memoizing table rows
 * Prevents unnecessary re-renders when parent table data changes
 * @param {React.Component} RowComponent - The row component to memoize
 * @returns {React.Component} Memoized row component
 */
export const withMemoizedTableRow = (RowComponent) => {
    return memo(RowComponent, (prevProps, nextProps) => {
        // Custom comparison to prevent unnecessary re-renders
        // Returns true if props are equal (no re-render needed)
        if (prevProps.item?.id !== nextProps.item?.id) return false;
        if (prevProps.item?.status !== nextProps.item?.status) return false;
        
        // Deep compare callback functions by reference
        return (
            prevProps.onEdit === nextProps.onEdit &&
            prevProps.onDelete === nextProps.onDelete &&
            prevProps.onView === nextProps.onView &&
            prevProps.onApprove === nextProps.onApprove
        );
    });
};

/**
 * Memoized generic table body component
 * Renders multiple table rows with memoization for performance
 */
export const MemoizedTableBody = memo(
    function MemoizedTableBody({ items, rowComponent: RowComponent, ...handlers }) {
        return items.map((item) => (
            <RowComponent key={item.id} item={item} {...handlers} />
        ));
    },
    (prevProps, nextProps) => {
        // Re-render if items count changed or if any handler changed
        return (
            prevProps.items.length === nextProps.items.length &&
            prevProps.items.every(
                (item, idx) => 
                    item.id === nextProps.items[idx]?.id &&
                    item.status === nextProps.items[idx]?.status
            ) &&
            prevProps.onEdit === nextProps.onEdit &&
            prevProps.onDelete === nextProps.onDelete
        );
    }
);

MemoizedTableBody.displayName = 'MemoizedTableBody';

/**
 * Hook to memoize table event handlers
 * Prevents handler recreation on every render
 */
export const useMemoizedTableHandlers = (handlers) => {
    return {
        onEdit: useCallback((id) => handlers.onEdit(id), [handlers.onEdit]),
        onDelete: useCallback((id) => handlers.onDelete(id), [handlers.onDelete]),
        onView: useCallback((id) => handlers.onView(id), [handlers.onView]),
        onApprove: useCallback((id) => handlers.onApprove(id), [handlers.onApprove]),
    };
};
