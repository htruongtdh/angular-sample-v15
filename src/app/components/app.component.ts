import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONFIG } from '../helpers/config';
import { log } from '../helpers/log.helper';

const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = ChangeDetectionStrategy[cd];
@Component({
  selector: 'app-root',
  template: `
    <!-- {{check()}} -->

    <h1>Hello, World1! {{couter}} | {{asyncCouter}}</h1>
    <button class="btn btn-secondary" (click)="handleClick()">Test</button>
    <hr>

    <div class="container">
      <div class="row">
        <div class="col" style="background-color: #75da89;">
          <app-user></app-user>
        </div>
        <div class="col" style="background-color: #f7b3b3;">
          <app-child1></app-child1>
        </div>
        <div class="col" style="background-color: #b9b7ff;">
          <app-child2></app-child2>
        </div>
      </div>
    </div>
  `,
  styles: [`:host { display: block; padding: 20px}`],
  changeDetection: cd,
})
export class AppComponent {
  title = 'my-app';
  increment = 0;
  asyncCouter = 0;
  couter = 0;

  ngOnInit() { }

  handleClick() {
    this.increment++;
    log(`App[${cdStr}]: clicked`);

    this.couter++;

    // setTimeout(() => {
    //   console.log(`%cApp[${cdStr}]: setTimeout callback`, 'font-weight: bold;');
    //   this.asyncCouter++;
    //   // this.cdRef.markForCheck();
    // }, 1000);
  }
  
  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`App[${cdStr}]: ngDoCheck()`);
    }
  }
  
  check() {
    log(`App[${cdStr}]: check()!!!`);
  }
}


