import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'upper'
})
export class UpperPipe implements PipeTransform {

  transform(value: string): string {
      let result=''
      for(let char of value){
        if(char>='a'&&char<='z'){
          result+=String.fromCharCode(char.charCodeAt(0)-32);
        }else{
          result+=char;
        }
      }
      return result;
  }

}
