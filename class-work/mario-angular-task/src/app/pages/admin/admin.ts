import { Component, signal } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import type {
  ColDef,
  ValueFormatterParams,
  GridReadyEvent,
  CellValueChangedEvent
} from 'ag-grid-community';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

import { Inventory } from './models/inventory.model';
import { AdminRenderer } from './renderers/admin.renderer';
import { DeleteButtonRenderer } from './renderers/delete-button.renderer';

ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [AgGridAngular],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class AdminComponent {

  rowData = signal<Inventory[]>([
    {
      id: 1,
      name: 'Trenton Modular Sofa',
      description: 'A compact modular sofa with soft cushions.',
      price: 25000,
      status: 'Active'
    },
    {
      id: 2,
      name: 'Granite Dining Table',
      description: 'Solid granite top with oak wood legs.',
      price: 25000,
      status: 'Active'
    },
    {
      id: 3,
      name: 'Outdoor Bar Table',
      description: 'Weather-resistant outdoor bar table set.',
      price: 25000,
      status: 'Out of Stock'
    },
    {
      id: 4,
      name: 'Plain Console with Teak Mirror',
      description: 'Minimalist teak console with mirror.',
      price: 25000,
      status: 'Active'
    },
    {
      id: 5,
      name: 'Grain Coffee Table',
      description: 'Rustic dark wood coffee table.',
      price: 15000,
      status: 'Active'
    },
    {
      id: 6,
      name: 'Kent Coffee Table',
      description: 'Modern square coffee table.',
      price: 225000,
      status: 'Out of Stock'
    },
    {
      id: 7,
      name: 'Asgaard Sofa',
      description: 'Three-seat sofa with navy cushions.',
      price: 250000,
      status: 'Active'
    },
    {
      id: 8,
      name: 'Maya Sofa Three Seater',
      description: 'Cream fabric three-seater sofa.',
      price: 115000,
      status: 'Active'
    }
  ]);

  colDefs: ColDef<Inventory>[] = [
    {
      field: 'id',
      headerName: 'Id',
      width: 90,
      sortable: true,
      filter: 'agNumberColumnFilter'
    },
    {
      field: 'name',
      headerName: 'Name',
      flex: 2,
      sortable: true,
      filter: 'agTextColumnFilter'
    },
    {
      field: 'description',
      headerName: 'Description',
      flex: 3,
      sortable: true,
      filter: 'agTextColumnFilter',
      editable: true,
      cellEditor: 'agTextCellEditor'
    },
    {
      field: 'price',
      headerName: 'Price',
      flex: 1,
      sortable: true,
      filter: 'agNumberColumnFilter',
      valueFormatter: (params: ValueFormatterParams<Inventory>) =>
      new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
      }).format(params.value ?? 0)
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      sortable: true,
      filter: 'agTextColumnFilter',
      cellRenderer: AdminRenderer
    },
    {
      headerName: 'Actions',
      width: 130,
      sortable: false,
      filter: false,
      cellRenderer: DeleteButtonRenderer,
      cellRendererParams: {
        onDelete: (data: Inventory) => this.onDeleteRow(data)
      }
    }
  ];

  defaultColDef: ColDef<Inventory> = {
    resizable: true
  };

  pagination = true;
  paginationPageSize = 10;
  paginationPageSizeSelector = [10, 20, 50];

  onGridReady(params: GridReadyEvent<Inventory>): void {
    params.api.sizeColumnsToFit();
  }

  onDeleteRow(item: Inventory): void {
    this.rowData.update(current =>
      current.filter(row => row.id !== item.id)
    );
  }

  onCellValueChanged(event: CellValueChangedEvent<Inventory>): void {
    console.log('Updated row:', event.data);
  }

}