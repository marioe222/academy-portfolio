import { AbstractControl, ValidationErrors } from '@angular/forms';


export function passwordValidator(
control: AbstractControl
): ValidationErrors | null {


const value = control.value;


if(!value){

return null;

}


const hasNumber = /\d/.test(value);


return hasNumber 
? null 
: {passwordNoNumber:true};


}