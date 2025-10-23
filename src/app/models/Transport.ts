export interface Transport {
    id: number;
    brand: string;
    model: string;
    yer: number;
    img: string;
    price_per_hour: number;
    is_available: boolean;
    seats?: number;
    transmission?: string;
    bike_type?: string;
    engine_volume?: number;
    has_helmet?: boolean;
}