import { CommonModule, NgClass } from '@angular/common';
import { Component, ElementRef, HostListener, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PhoneNumbersComponent } from '../phone-numbers/phone-numbers.component';
// import { ClickoutsideDirective } from '../../app/directives/clickoutside.directive';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { SharedService } from '../../app/servisec/search.service';

@Component({
  selector: 'app-contact',
  standalone: true, // Standalone კომპონენტი
  imports: [ReactiveFormsModule, CommonModule, NgClass, PhoneNumbersComponent, NgClass], // ReactiveFormsModule იმპორტი
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'] //styleUrls უნდა იყოს
})
export class ContactComponent {

  profileForm: FormGroup;
  click: boolean = false;
  show:boolean=false
  isRotated:boolean=false
 showBag=inject(SharedService)
    get hideBag(): boolean {
    return !this.showBag.isBag;
  }

  constructor(private formBuilder: FormBuilder) {
    this.profileForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
     phone: ['', []],
      message: ['', Validators.required]
    });
  }
    dropdownPosition: 'top' | 'bottom' = 'bottom';
    @ViewChild('phoneDropdown') phoneDropdown!: ElementRef;
   
  
   @HostListener('document:click', ['$event'])

   onMouseLeave(event: MouseEvent){
    if (this.phoneDropdown && !this.phoneDropdown.nativeElement.contains(event.target)) {
      console.log('Dropdown is closed:', this.phoneDropdown.nativeElement);
      this.show = false;
    }
   const windowHeight = window.innerHeight;
  const cursorY = event.clientY;
    const target = event.target as HTMLElement;
  if (target.tagName.toLowerCase() === 'input' || this.phoneDropdown?.nativeElement.contains(target)) {
  
    return;
  }
  if (cursorY < windowHeight / 2) {
    this.dropdownPosition = 'top';
   
  } else {
    this.dropdownPosition = 'bottom';
   
  }
   }
 ngAfterViewInit() {
    // გვერდის თავზე ასქროლვა
    window.scrollTo({
      top: 0,
      behavior: 'smooth'  // ნაზი ასქროლვა
    });
  }
phoneValidator(selectedCountryCode: string) {
  return (control: AbstractControl): ValidationErrors | null => {
    const phoneValue = control.value;
    if (!phoneValue) return { required: true };

     const fullPhone = selectedCountryCode.startsWith('+')
            ? selectedCountryCode + phoneValue
        : '+' + selectedCountryCode + phoneValue;

    const parsed = parsePhoneNumberFromString(fullPhone);
   
    if (!parsed || !parsed.isValid()) {
      return { invalidPhone: true };
    }

    return null;
  };
}
  


  onSubmit() {
     this.click = true; // როდესაც ფორმა ხდება გაგზავნილი, ეს ტრიალდება true-ს

    if (this.profileForm.valid) {
      console.warn(this.profileForm.value); // ფორმის მონაცემები
    } else {
      console.warn('Form is invalid'); // თუ ფორმა არასწორია
    }
  }
  isPhone(){
    this.show=!this.show;
    this.isRotated = !this.isRotated;
  }
    parentImg: string = '';
 @ViewChild(PhoneNumbersComponent) phoneNumbersComponent!: PhoneNumbersComponent;
  onImgChanged(value: string) {
    this.parentImg = value;
  
    this.show=false;
      // მაგალითისთვის ვიპოვოთ არჩეული ქვეყანა flag-ის მიხედვით
  const selected = this.phoneNumbersComponent.numbers.find(
    (n) => n.flag === value
  );

  if (selected) {
    const countryCode = selected.code;
    const phoneControl = this.profileForm.get('phone');
    phoneControl?.setValidators([this.phoneValidator(countryCode)]);
    phoneControl?.updateValueAndValidity();
    console.log(phoneControl?.updateValueAndValidity())
  }
  
  }
}
