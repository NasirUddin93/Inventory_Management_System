import * as yup from 'yup';

export const purchaseOrderSchema = yup.object().shape({
    supplier_id: yup.number().required('Supplier is required'),
    warehouse_id: yup.number().required('Warehouse is required'),
    order_date: yup.date().required('Order date is required'),
    expected_delivery_date: yup.date()
        .min(yup.ref('order_date'), 'Expected delivery date must be after order date')
        .nullable(),
    items: yup.array().of(
        yup.object().shape({
            item_id: yup.number().required('Item is required'),
            quantity: yup.number()
                .min(0.01, 'Quantity must be greater than 0')
                .required('Quantity is required'),
            unit_price: yup.number()
                .min(0, 'Price cannot be negative')
                .required('Unit price is required'),
        })
    ).min(1, 'At least one item is required'),
    notes: yup.string().max(500, 'Notes cannot exceed 500 characters').nullable(),
});

export const grnSchema = yup.object().shape({
    purchase_order_id: yup.number().required('Purchase order is required'),
    received_date: yup.date().required('Received date is required'),
    items: yup.array().of(
        yup.object().shape({
            po_item_id: yup.number().required(),
            received_quantity: yup.number()
                .min(0, 'Quantity cannot be negative')
                .required('Received quantity is required'),
            batch_number: yup.string().nullable(),
            expiry_date: yup.date().nullable(),
        })
    ).min(1, 'At least one item is required'),
    notes: yup.string().max(500).nullable(),
});
