import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import type { ICellRendererParams } from 'ag-grid-community';

@Component({
  selector: 'app-delete-button',
  standalone: true,
  template: `
    <button type="button" class="delete-btn" (click)="onDelete()" aria-label="Delete row">
      &times; Delete
    </button>
  `,
  styles: [`
    .delete-btn {
      background: #fdecea;
      color: #c0392b;
      border: none;
      border-radius: 4px;
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: 0.2s;

      &:hover {
        background: #c0392b;
        color: #fff;
      }
    }
  `]
})
export class DeleteButtonRenderer<TData = unknown> implements ICellRendererAngularComp {

  params!: ICellRendererParams<TData> & { onDelete: (data: TData) => void };

  agInit(params: ICellRendererParams<TData> & { onDelete: (data: TData) => void }): void {
    this.params = params;
  }

  refresh(): boolean {
    return false;
  }

  onDelete(): void {
    this.params.onDelete(this.params.data as TData);
  }

}