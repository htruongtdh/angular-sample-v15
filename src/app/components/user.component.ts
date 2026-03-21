import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input } from '@angular/core';
import { CONFIG } from '../helpers/config';
import { log } from '../helpers/log.helper';
const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = ChangeDetectionStrategy[cd];

@Component({
  selector: 'app-user',
  template: `
    <h2>User Info {{couter}} | {{asyncCouter}} | {{asyncData.counter}}</h2>
    <button class="btn btn-primary" (click)="handleClick()">Test</button>
    <hr>
    <!-- <div>Balance 1 {{user.balance | numberFormat}}</div>
    <div>Balance 2 {{transformNumber(user.balance)}}</div> -->
    <!-- <hr> -->
    <code>{{user|json}}</code>
    {{check()}}
  `,
  // styles: [`:host { display: block; padding: 10px;; background-color: #75da89;}`],
  changeDetection: cd,
})
export class UserComponent {
  name = 'User';
  // @Input() increment = 0;
  couter = 0;
  asyncCouter = 0;
  asyncData = { counter: 0 };
  user = { name: 'Huy', age: 30, email: 'huy@gmail.com', balance: 122342342.32 };

  constructor(private cdRef: ChangeDetectorRef) { }

  handleClick() {
    log(`${this.name}[${cdStr}]: clicked`, 1, '#fa8c16');
    this.couter++;

    log(`${this.name}[${cdStr}]: setTimeout waiting...`, 1, '#fa8c16');
    setTimeout(() => {
      log(`${this.name}[${cdStr}]: setTimeout callback`, 1, '#fa8c16');
      this.asyncCouter++;
      this.asyncData = { ...this.asyncData, counter: this.asyncData.counter + 1 };
      // this.cdRef.markForCheck();
    }, 1000);
  }

  ngDoCheck() { 
    if (CONFIG.ngDoCheck) {
      log(`${this.name}[${cdStr}]: ngDoCheck()`, 1, '#fa8c16');
    }
  }

  check() {
    log(`${this.name}[${cdStr}]: check()!!!`, 1, '#fa8c16');
  }


  transformNumber(value: number | string | null | undefined,
    decimalPlaces: number = 2): string {
    log(`${this.name}[${cdStr}]: transformNumber()`, 1, '#fa8c16');

    // Xử lý các trường hợp null/undefined
    if (value === null || value === undefined || value === '') {
      return '';
    }

    // Chuyển đổi sang number
    let num = typeof value === 'string' ? parseFloat(value) : value;

    // Kiểm tra nếu không phải số hợp lệ
    if (isNaN(num)) {
      return '';
    }

    // Format số với dấu phân cách hàng nghìn và số thập phân
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces
    });
  }
}
