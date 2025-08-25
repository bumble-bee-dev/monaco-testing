declare global {

  export interface IUIComponent {
    componentId: string;
    componentType: string;
    componentName: string;
  }

  export interface IDynamicTable extends IUIComponent {
    componentType: 'dynamic-table';
    columns: string[];
    rows: any[];
  }
}
