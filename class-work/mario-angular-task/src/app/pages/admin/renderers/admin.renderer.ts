import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import type { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-admin-renderer',
  standalone: true,
  template: `
    <span class="status-chip" [class.active]="params.value === 'Active'" [class.out-of-stock]="params.value !== 'Active'">
      {{ params.value }}
    </span>
  `,
  styles: [`
    .status-chip {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;

      &.active {
        background: #e6f4ea;
        color: #1e7e34;
      }

      &.out-of-stock {
        background: #fdecea;
        color: #c0392b;
      }
    }
  `]
})
export class AdminRenderer implements ICellRendererAngularComp {

  params!: ICellRendererParams;

  agInit(params: ICellRendererParams): void {
    this.params = params;
  }

  refresh(params: ICellRendererParams): boolean {
    this.params = params;
    return true;
  }

}