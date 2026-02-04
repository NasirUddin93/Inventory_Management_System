<?php

return [
    'timezone' => 'Asia/Dhaka',
    'vat' => [
        'default_rate' => 15.00,
        'rates' => [15.00, 5.00, 0.00],
    ],
    'document_prefixes' => [
        'purchase_order' => 'PO',
        'goods_receive_note' => 'GRN',
        'sales_order' => 'SO',
        'delivery_note' => 'DN',
        'sales_invoice' => 'SI',
        'purchase_return' => 'PR',
        'sales_return' => 'SR',
        'stock_adjustment' => 'ADJ',
    ],
    'stock_transaction_types' => [
        'OPENING',
        'PURCHASE',
        'SALES',
        'RETURN_IN',
        'RETURN_OUT',
        'DAMAGE',
        'LOSS',
        'ADJUSTMENT',
        'TRANSFER_OUT',
        'TRANSFER_IN',
    ],
];
