export interface UserMarker {
    id: string;
    coordinate: {
        latitude: number;
        longitude: number;
    }
    title?: string;
    description?: string;
    images: string[];
}

export const MarkerList: UserMarker[] = [];