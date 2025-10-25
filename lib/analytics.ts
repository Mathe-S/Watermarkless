// Privacy-preserving analytics for performance tracking
// No user data is collected or sent to external servers

export interface ProcessingMetrics {
  modelType: string;
  imageSize: number;
  processingTime: number;
  timestamp: number;
  success: boolean;
  errorType?: string;
}

export interface UsageStats {
  totalProcessed: number;
  successRate: number;
  averageProcessingTime: number;
  mostUsedModel: string;
  totalErrors: number;
}

class Analytics {
  private storageKey = "watermarkless_metrics";
  private maxEntries = 100; // Keep last 100 processing attempts

  private getMetrics(): ProcessingMetrics[] {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveMetrics(metrics: ProcessingMetrics[]): void {
    try {
      // Keep only last maxEntries
      const trimmed = metrics.slice(-this.maxEntries);
      localStorage.setItem(this.storageKey, JSON.stringify(trimmed));
    } catch (error) {
      console.error("Failed to save metrics:", error);
    }
  }

  trackProcessing(metric: ProcessingMetrics): void {
    const metrics = this.getMetrics();
    metrics.push(metric);
    this.saveMetrics(metrics);
  }

  getStats(): UsageStats {
    const metrics = this.getMetrics();

    if (metrics.length === 0) {
      return {
        totalProcessed: 0,
        successRate: 0,
        averageProcessingTime: 0,
        mostUsedModel: "none",
        totalErrors: 0,
      };
    }

    const successful = metrics.filter((m) => m.success);
    const totalTime = successful.reduce((sum, m) => sum + m.processingTime, 0);
    const modelCounts: Record<string, number> = {};

    metrics.forEach((m) => {
      modelCounts[m.modelType] = (modelCounts[m.modelType] || 0) + 1;
    });

    const mostUsedModel = Object.entries(modelCounts).sort(
      ([, a], [, b]) => b - a
    )[0]?.[0] || "none";

    return {
      totalProcessed: metrics.length,
      successRate: (successful.length / metrics.length) * 100,
      averageProcessingTime: successful.length > 0 ? totalTime / successful.length : 0,
      mostUsedModel,
      totalErrors: metrics.length - successful.length,
    };
  }

  getRecentMetrics(count: number = 10): ProcessingMetrics[] {
    const metrics = this.getMetrics();
    return metrics.slice(-count).reverse();
  }

  clearHistory(): void {
    try {
      localStorage.removeItem(this.storageKey);
    } catch (error) {
      console.error("Failed to clear history:", error);
    }
  }

  exportMetrics(): string {
    const metrics = this.getMetrics();
    return JSON.stringify(metrics, null, 2);
  }
}

export const analytics = new Analytics();
