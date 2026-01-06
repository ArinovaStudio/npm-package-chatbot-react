
export interface Product {
    discount_percent: number;
    long_description: string;
    price_current: number;
    price_original: number;
    product_title: string;
    URL: string;
    imgURL: string;
}

export type Message =
    | { 
        id: number;
        sender: 'user' | 'bot';
        content: string;        // normal text
        error?: never;
    }
    | {
        id: number;
        sender: 'bot';
        content: Product[];       // product response
        error?: never;
    }
    | {
        id: number;
        sender: 'bot';
        content: string;        // fallback text
        error: string;          // error case
    };

