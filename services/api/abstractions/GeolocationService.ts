export interface GeolocationService {
  getCurrentLocation(): Promise<{ latitude: number; longitude: number }>;
  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number;
  searchLocation(query: string): Promise<{ latitude: number; longitude: number; name: string }[]>;
}

export class MockGeolocationService implements GeolocationService {
  async getCurrentLocation() {
    return { latitude: 37.7749, longitude: -122.4194 };
  }

  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(deg: number): number {
    return deg * (Math.PI / 180);
  }

  async searchLocation(query: string) {
    return [{ latitude: 37.7749, longitude: -122.4194, name: 'San Francisco, CA' }];
  }
}
