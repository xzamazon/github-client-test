/**
 * Data processing service
 * Handles various data transformation operations
 */

export interface DataPoint {
  id: string;
  value: number;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export class DataProcessor {
  private data: DataPoint[] = [];

  /**
   * Add a data point to the processor
   */
  addDataPoint(point: DataPoint): void {
    this.data.push(point);
  }

  /**
   * Get all data points
   */
  getAllData(): DataPoint[] {
    return [...this.data];
  }

  /**
   * Calculate average value
   */
  calculateAverage(): number {
    if (this.data.length === 0) return 0;
    const sum = this.data.reduce((acc, point) => acc + point.value, 0);
    return sum / this.data.length;
  }

  /**
   * Find data points above threshold
   */
  filterAboveThreshold(threshold: number): DataPoint[] {
    return this.data.filter(point => point.value > threshold);
  }

  /**
   * Get data points within time range
   */
  getDataInRange(start: Date, end: Date): DataPoint[] {
    return this.data.filter(
      point => point.timestamp >= start && point.timestamp <= end
    );
  }

  /**
   * Clear all data
   */
  clear(): void {
    this.data = [];
  }

  /**
   * Get data count
   */
  getCount(): number {
    return this.data.length;
  }
}
