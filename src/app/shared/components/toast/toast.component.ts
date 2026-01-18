import { Component, Input, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html'
})
export class ToastComponent implements OnInit, OnDestroy {
  @Input() show = false;
  @Input() message = '';
  @Input() type: 'success' | 'error' | 'warning' | 'info' = 'info';
  @Input() duration = 3000;
  @Input() position: 'top' | 'bottom' = 'bottom';

  private timeout: any;

  get iconClass(): string {
    switch (this.type) {
      case 'success': return 'fa-check-circle text-green-500';
      case 'error': return 'fa-times-circle text-red-500';
      case 'warning': return 'fa-exclamation-triangle text-yellow-500';
      default: return 'fa-info-circle text-blue-500';
    }
  }

  get bgClass(): string {
    switch (this.type) {
      case 'success': return 'bg-green-500/10 border-green-500/30';
      case 'error': return 'bg-red-500/10 border-red-500/30';
      case 'warning': return 'bg-yellow-500/10 border-yellow-500/30';
      default: return 'bg-blue-500/10 border-blue-500/30';
    }
  }

  ngOnInit(): void {
    if (this.show && this.duration > 0) {
      this.timeout = setTimeout(() => {
        this.show = false;
      }, this.duration);
    }
  }

  ngOnDestroy(): void {
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
  }

  close(): void {
    this.show = false;
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
  }
}
