import { Transport } from "./Transport";

export interface Rental {
    transport_type: string;
    transport: Transport;
    start_time: Date;
    end_time?: Date;
}