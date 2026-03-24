import { ChangeDetectionStrategy } from "@angular/core";

export const CONFIG: { forceStrategy?: ChangeDetectionStrategy; ngOnChanges?: boolean; ngOnInit?: boolean; ngDoCheck?: boolean; ngAfterContentInit?: boolean; ngAfterContentChecked?: boolean; ngAfterViewInit?: boolean; ngAfterViewChecked?: boolean; ngOnDestroy?: boolean; check?: boolean } = {
  // forceStrategy: ChangeDetectionStrategy.Default,

  // Lifecycle hook logging toggles
  // ngOnChanges: true,
//   ngOnInit: true,
  ngDoCheck: true,
  // ngAfterContentInit: true,
  ngAfterContentChecked: true,
  // ngAfterViewInit: true,
  ngAfterViewChecked: true,
  // ngOnDestroy: true,

  // check() method logging toggle
  // check: true,
};

export function getCDStr(cd: ChangeDetectionStrategy): string {
  return cd == ChangeDetectionStrategy.Default ? '' : ChangeDetectionStrategy[cd];
}

export function getFullCDStr(cd: ChangeDetectionStrategy): string {
  const cdStr = getCDStr(cd);
  return cdStr ? `[${cdStr}]` : '';
}