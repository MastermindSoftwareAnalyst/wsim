import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

interface PortfolioSummary {
  totalValue: number;
  investedAmount: number;
  profitLoss: number;
  profitLossPercent: number;
  goldGrams: number;
  goldValue: number;
  silverGrams: number;
  silverValue: number;
}

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html'
})
export class PortfolioComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('donutChart') donutChartRef!: ElementRef<HTMLCanvasElement>;
  
  private destroy$ = new Subject<void>();
  private donutChart: Chart | null = null;
  
  
  summary: PortfolioSummary = {
    totalValue: 0,
    investedAmount: 0,
    profitLoss: 0,
    profitLossPercent: 0,
    goldGrams: 0,
    goldValue: 0,
    silverGrams: 0,
    silverValue: 0
  };

  constructor(
  ) {}

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initChart();
    }, 100);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.donutChart?.destroy();
  }


  private initChart(): void {
    if (!this.donutChartRef?.nativeElement) return;

    this.donutChart = new Chart(this.donutChartRef.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Gold', 'Silver'],
        datasets: [{
          data: [0, 0],
          backgroundColor: ['#d4af37', '#c0c0c0'],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(30, 30, 40, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            padding: 12,
            cornerRadius: 8,
            callbacks: {
              label: (context: any) => {
                const value = context.raw as number;
                return `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
              }
            }
          }
        }
      }
    } as any);
  }

  private updateChart(): void {
    if (this.donutChart) {
      this.donutChart.data.datasets[0].data = [this.summary.goldValue, this.summary.silverValue];
      this.donutChart.update('none');
    }
  }

  getGoldPercentage(): number {
    return this.summary.totalValue > 0 
      ? (this.summary.goldValue / this.summary.totalValue) * 100 
      : 0;
  }

  getSilverPercentage(): number {
    return this.summary.totalValue > 0 
      ? (this.summary.silverValue / this.summary.totalValue) * 100 
      : 0;
  }
}
