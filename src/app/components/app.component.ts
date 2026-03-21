import { ChangeDetectionStrategy, Component, OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy, SimpleChanges } from '@angular/core';
import { CONFIG, getCDStr } from '../helpers/config';
import { log } from '../helpers/log.helper';

const cd = CONFIG.forceStrategy || ChangeDetectionStrategy.OnPush;
const cdStr = getCDStr(cd);
@Component({
  selector: 'app-root',
  template: `
    {{check()}}

    <h1>Hello, World1! {{couter}} | {{asyncCouter}}</h1>
    <button class="btn btn-secondary" (click)="handleClick()">Test</button>
    <hr>

    <div class="container">
      <div class="row">
        <!-- <div class="col" style="background-color: #75da89;">
          <app-user></app-user>
        </div> -->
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
export class AppComponent implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy {
  title = 'my-app';
  increment = 0;
  asyncCouter = 0;
  couter = 0;

  ngOnChanges(changes: SimpleChanges) {
    if (CONFIG.ngOnChanges) {
      log(`App[${cdStr}]: ngOnChanges()`, 0);
      log(JSON.stringify(changes), 0);
    }
  }

  ngOnInit() {
    if (CONFIG.ngOnInit) {
      log(`App[${cdStr}]: ngOnInit()`, 0);
    }
  }

  ngDoCheck() {
    if (CONFIG.ngDoCheck) {
      log(`App[${cdStr}]: ngDoCheck()`, 0);
    }
  }

  ngAfterContentInit() {
    if (CONFIG.ngAfterContentInit) {
      log(`App[${cdStr}]: ngAfterContentInit()`, 0);
    }
  }

  ngAfterContentChecked() {
    if (CONFIG.ngAfterContentChecked) {
      log(`App[${cdStr}]: ngAfterContentChecked()`, 0);
    }
  }

  ngAfterViewInit() {
    if (CONFIG.ngAfterViewInit) {
      log(`App[${cdStr}]: ngAfterViewInit()`, 0);
    }
  }

  ngAfterViewChecked() {
    if (CONFIG.ngAfterViewChecked) {
      log(`App[${cdStr}]: ngAfterViewChecked()`, 0);
    }
  }

  ngOnDestroy() {
    if (CONFIG.ngOnDestroy) {
      log(`App[${cdStr}]: ngOnDestroy()`, 0);
    }
  }

  handleClick() {
    this.increment++;
    log(`App[${cdStr}]: clicked`, 0);

    this.couter++;

    // setTimeout(() => {
    //   console.log(`%cApp[${cdStr}]: setTimeout callback`, 'font-weight: bold;');
    //   this.asyncCouter++;
    //   // this.cdRef.markForCheck();
    // }, 1000);
  }
  
  check() {
    if (CONFIG.check) {
      log(`App[${cdStr}]: check()!!!`, 0);
    }
    return '';
  }
}


