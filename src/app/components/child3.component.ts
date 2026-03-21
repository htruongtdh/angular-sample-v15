import { ChangeDetectionStrategy, Component } from "@angular/core";

// Child: Tự xử lý mọi thứ
@Component({
  selector: 'app-child3',
  template: `
    <div>
      <p>Child data: {{ childData }}</p>
      <button (click)="updateData()">Update</button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush // Hoặc Default
})
export class Child3Component {
  childData = 'initial';
  
  updateData() {
    this.childData = 'updated';
    // Cần UI update
  }
}
