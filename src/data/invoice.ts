interface Invoice {
    id: number;
    name: string;
    amount: number;
    status: string;
    price: number;
    client: {
        name: string;
        lastName: string;
        address: {
            country: string;
            city: string;
            street: string;
            number: number
        },
        company: {
            name: string,
            fiscalNumber: number
        },
        items:{
            product: string;
            quantity: number;
            price: number
        }[]
    },

}

export const invoice: Invoice[] = [{
    id: 10,
    name: 'FacBJX12012',
    amount: 100,
    status: 'pending',
    price: 10,
    client: {
        name: 'Luis',
        lastName: 'mexico',
        address: {
            country: 'USA',
            city: 'California',
            street: '15th street',
            number: 10
        },
        company: {
            name: 'Sams',
            fiscalNumber: 1204912394
        },
        items:[{
            product:'dulce',
            quantity:1,
            price:1
        },
        {
            product:'dulce2',
            quantity:20,
            price:5
        },
        {
            product:'dulce3',
            quantity:3,
            price:7
        }
    ]
    },

},
{
    id: 11,
    name: 'mexico',
    amount: 200,
    status: 'pending',
    price: 10,
    client: {
        name: 'Bodega',
        lastName: 'Aurrera',
        address: {
            country: 'mexico',
            city: 'leon',
            street: 'cumbres',
            number: 120
        },
        company: {
            name: 'Bodega',
            fiscalNumber: 1204912394
        },
        items:[{
            product:'escoba',
            quantity:12,
            price:12
        },
        {
            product:'escoba2',
            quantity:6,
            price:2
        },
        {
            product:'escoba3',
            quantity:50,
            price:8
        }
    ]
    }
}
]