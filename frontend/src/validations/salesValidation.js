import * as yup from 'yup';

export const salesOrderSchema = yup.object().shape({
    customer_id: yup.number().required('Customer is required'),
    warehouse_id: yup.number().required('Warehouse is required'),
    order_date: yup.date().required('Order date is required'),
    delivery_date: yup.date()
        .min(yup.ref('order_date'), 'Delivery date must be after order date')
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
    notes: yup.string().max(500).nullable(),
});

export const deliveryNoteSchema = yup.object().shape({
    sales_order_id: yup.number().required('Sales order is required'),
    delivery_date: yup.date().required('Delivery date is required'),
    items: yup.array().of(
        yup.object().shape({
            so_item_id: yup.number().required(),
            delivered_quantity: yup.number()
                .min(0, 'Quantity cannot be negative')
                .required('Delivered quantity is required'),
        })
    ).min(1, 'At least one item is required'),
    notes: yup.string().max(500).nullable(),
});
