// number-format.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberFormat',
//   standalone: true // Nếu dùng standalone component
  // Nếu không dùng standalone, bỏ dòng trên và khai báo trong module
})
export class NumberFormatPipe implements PipeTransform {
  
  transform(value: number | string | null | undefined, 
            decimalPlaces: number = 2): string {
    console.log('%cNumberFormatPipe', 'color: red; font-weight: bold;');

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