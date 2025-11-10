import { Component, inject } from '@angular/core';
import { SharedService } from '../../app/servisec/search.service';
import { CommonModule } from '@angular/common';
import emailjs from 'emailjs-com';
import { FormControl, FormGroup, Validators, FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  showBag = inject(SharedService);

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    // Create the form with the necessary validators
    this.form = this.fb.group({
      email: new FormControl('', [Validators.email, Validators.required]),
      checkbox: new FormControl(false, [Validators.requiredTrue])  // Validator for checkbox
    });
  }

  get hideBag(): boolean {
    return !this.showBag.isBag;
  }

  // Use getter for easy access to form controls
  get email() {
    return this.form.get('email');
  }

  get checkbox() {
    return this.form.get('checkbox');
  }

  subscribe() {
    if (this.form.invalid) {
      // Trigger validation if the form is invalid
      this.form.markAllAsTouched();
      alert('გთხოვთ, შეიყვანოთ ელ.ფოსტა და დაადასტუროთ ხელმოწერა!');
      return;
    }

    const templateParams = {
      email: this.email?.value,  // Use the user's inputted email
      subscribed: this.checkbox?.value ? "Yes" : "No",  // Checkbox value
    };

    // Send email to the email provided by the user
    emailjs.send('service_iuc9vh9', 'template_n5cvoun', templateParams, 'WiszPCxS2j2u1EuNo')
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        alert('თქვენ წარმატებით გამოწერილი ხართ!');
      })
      .catch((err) => {
        console.log('FAILED...', err);
        alert('მომხდარა შეცდომა, გთხოვთ სცადოთ თავიდან!');
      });
  }
}
