import * as yup from 'yup';

export const stockTransferSchema = yup.object().shape({
    from_warehouse_id: yup.number().required('Source warehouse is required'),
    to_warehouse_id: yup.number()
        .required('Destination warehouse is required')
        .notOneOf([yup.ref('from_warehouse_id')], 'Source and destination must be different'),
    transfer_date: yup.date().required('Transfer date is required'),
    items: yup.array().of(
        yup.object().shape({
            item_id: yup.number().required('Item is required'),
            quantity: yup.number()
                .min(0.01, 'Quantity must be greater than 0')
                .required('Quantity is required'),
        })
    ).min(1, 'At least one item is required'),
    notes: yup.string().max(500).nullable(),
});

export const stockAdjustmentSchema = yup.object().shape({
    warehouse_id: yup.number().required('Warehouse is required'),
    adjustment_date: yup.date().required('Adjustment date is required'),
    reason: yup.string().required('Reason is required'),
    items: yup.array().of(
        yup.object().shape({
            item_id: yup.number().required('Item is required'),
            adjustment_quantity: yup.number()
                .required('Adjustment quantity is required')
                .test('not-zero', 'Adjustment cannot be zero', value => value !== 0),
        })
    ).min(1, 'At least one item is required'),
    notes: yup.string().max(500).nullable(),
});
