import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="container">
        <h1><i class="fas fa-user me-3"></i>{{ isEditing ? 'Edit Profile' : 'Create Profile' }}</h1>
        <p class="lead">{{ isEditing ? 'Update your information' : 'Tell us about yourself to get started with adoptions' }}</p>
      </div>
    </div>

    <div class="container py-4">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <form [formGroup]="profileForm" (ngSubmit)="onSubmit()" class="card">
            <div class="card-body">
              <h4 class="card-title mb-4">Personal Information</h4>
              
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="firstName" class="form-label">First Name *</label>
                  <input type="text" 
                         class="form-control" 
                         id="firstName" 
                         formControlName="firstName"
                         [class.is-invalid]="profileForm.get('firstName')?.invalid && profileForm.get('firstName')?.touched">
                  <div class="invalid-feedback" 
                       *ngIf="profileForm.get('firstName')?.invalid && profileForm.get('firstName')?.touched">
                    First name is required.
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <label for="lastName" class="form-label">Last Name *</label>
                  <input type="text" 
                         class="form-control" 
                         id="lastName" 
                         formControlName="lastName"
                         [class.is-invalid]="profileForm.get('lastName')?.invalid && profileForm.get('lastName')?.touched">
                  <div class="invalid-feedback" 
                       *ngIf="profileForm.get('lastName')?.invalid && profileForm.get('lastName')?.touched">
                    Last name is required.
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="email" class="form-label">Email *</label>
                  <input type="email" 
                         class="form-control" 
                         id="email" 
                         formControlName="email"
                         [class.is-invalid]="profileForm.get('email')?.invalid && profileForm.get('email')?.touched">
                  <div class="invalid-feedback" 
                       *ngIf="profileForm.get('email')?.invalid && profileForm.get('email')?.touched">
                    Valid email is required.
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <label for="phone" class="form-label">Phone *</label>
                  <input type="tel" 
                         class="form-control" 
                         id="phone" 
                         formControlName="phone"
                         [class.is-invalid]="profileForm.get('phone')?.invalid && profileForm.get('phone')?.touched">
                  <div class="invalid-feedback" 
                       *ngIf="profileForm.get('phone')?.invalid && profileForm.get('phone')?.touched">
                    Phone number is required.
                  </div>
                </div>
              </div>

              <h5 class="mt-4 mb-3">Address</h5>
              <div formGroupName="address">
                <div class="mb-3">
                  <label for="street" class="form-label">Street Address *</label>
                  <input type="text" 
                         class="form-control" 
                         id="street" 
                         formControlName="street"
                         [class.is-invalid]="profileForm.get('address.street')?.invalid && profileForm.get('address.street')?.touched">
                  <div class="invalid-feedback" 
                       *ngIf="profileForm.get('address.street')?.invalid && profileForm.get('address.street')?.touched">
                    Street address is required.
                  </div>
                </div>
                <div class="row">
                  <div class="col-md-4 mb-3">
                    <label for="city" class="form-label">City *</label>
                    <input type="text" 
                           class="form-control" 
                           id="city" 
                           formControlName="city"
                           [class.is-invalid]="profileForm.get('address.city')?.invalid && profileForm.get('address.city')?.touched">
                    <div class="invalid-feedback" 
                         *ngIf="profileForm.get('address.city')?.invalid && profileForm.get('address.city')?.touched">
                      City is required.
                    </div>
                  </div>
                  <div class="col-md-4 mb-3">
                    <label for="state" class="form-label">State *</label>
                    <input type="text" 
                           class="form-control" 
                           id="state" 
                           formControlName="state"
                           [class.is-invalid]="profileForm.get('address.state')?.invalid && profileForm.get('address.state')?.touched">
                    <div class="invalid-feedback" 
                         *ngIf="profileForm.get('address.state')?.invalid && profileForm.get('address.state')?.touched">
                      State is required.
                    </div>
                  </div>
                  <div class="col-md-4 mb-3">
                    <label for="zipCode" class="form-label">ZIP Code *</label>
                    <input type="text" 
                           class="form-control" 
                           id="zipCode" 
                           formControlName="zipCode"
                           [class.is-invalid]="profileForm.get('address.zipCode')?.invalid && profileForm.get('address.zipCode')?.touched">
                    <div class="invalid-feedback" 
                         *ngIf="profileForm.get('address.zipCode')?.invalid && profileForm.get('address.zipCode')?.touched">
                      ZIP code is required.
                    </div>
                  </div>
                </div>
              </div>

              <h5 class="mt-4 mb-3">Housing Information</h5>
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label for="housingType" class="form-label">Housing Type *</label>
                  <select class="form-select" 
                          id="housingType" 
                          formControlName="housingType"
                          [class.is-invalid]="profileForm.get('housingType')?.invalid && profileForm.get('housingType')?.touched">
                    <option value="">Select housing type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="condo">Condo</option>
                    <option value="other">Other</option>
                  </select>
                  <div class="invalid-feedback" 
                       *ngIf="profileForm.get('housingType')?.invalid && profileForm.get('housingType')?.touched">
                    Housing type is required.
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="form-check mt-4">
                    <input class="form-check-input" 
                           type="checkbox" 
                           id="hasYard" 
                           formControlName="hasYard">
                    <label class="form-check-label" for="hasYard">
                      I have a yard
                    </label>
                  </div>
                </div>
              </div>

              <h5 class="mt-4 mb-3">Pet Experience</h5>
              <div class="mb-3">
                <div class="form-check">
                  <input class="form-check-input" 
                         type="checkbox" 
                         id="hasPets" 
                         formControlName="hasPets"
                         (change)="onHasPetsChange()">
                  <label class="form-check-label" for="hasPets">
                    I currently have pets
                  </label>
                </div>
              </div>

              <div class="mb-3" *ngIf="profileForm.get('hasPets')?.value">
                <label for="existingPets" class="form-label">Tell us about your current pets</label>
                <textarea class="form-control" 
                          id="existingPets" 
                          rows="3" 
                          formControlName="existingPets"
                          placeholder="List your current pets and their breeds, ages, etc."></textarea>
              </div>

              <div class="mb-3">
                <label for="experience" class="form-label">Pet Experience *</label>
                <textarea class="form-control" 
                          id="experience" 
                          rows="4" 
                          formControlName="experience"
                          placeholder="Tell us about your experience with pets..."
                          [class.is-invalid]="profileForm.get('experience')?.invalid && profileForm.get('experience')?.touched"></textarea>
                <div class="invalid-feedback" 
                     *ngIf="profileForm.get('experience')?.invalid && profileForm.get('experience')?.touched">
                  Please tell us about your pet experience.
                </div>
              </div>

              <div class="d-flex justify-content-between mt-4">
                <button type="button" class="btn btn-outline-secondary" (click)="goBack()">
                  <i class="fas fa-arrow-left me-2"></i>Cancel
                </button>
                <button type="submit" 
                        class="btn btn-primary" 
                        [disabled]="profileForm.invalid || submitting">
                  <span *ngIf="submitting" class="spinner-border spinner-border-sm me-2"></span>
                  <i *ngIf="!submitting" class="fas fa-save me-2"></i>
                  {{ submitting ? 'Saving...' : (isEditing ? 'Update Profile' : 'Create Profile') }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .form-label {
      font-weight: 600;
      color: #333;
    }

    .card {
      border: none;
      border-radius: 15px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    .form-control:focus, .form-select:focus {
      border-color: #8B5A3C;
      box-shadow: 0 0 0 0.2rem rgba(139, 90, 60, 0.25);
    }

    .form-check-input:checked {
      background-color: #8B5A3C;
      border-color: #8B5A3C;
    }

    .form-check-input:focus {
      box-shadow: 0 0 0 0.25rem rgba(139, 90, 60, 0.25);
    }
  `]
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  isEditing = false;
  submitting = false;
  returnUrl = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.profileForm = this.createForm();
  }

  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '';
    this.loadUserProfile();
  }

  createForm(): FormGroup {
    return this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: this.fb.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        state: ['', Validators.required],
        zipCode: ['', Validators.required]
      }),
      housingType: ['', Validators.required],
      hasYard: [false],
      hasPets: [false],
      existingPets: [''],
      experience: ['', Validators.required]
    });
  }

  loadUserProfile(): void {
    const currentUser = this.userService.getCurrentUser();
    if (currentUser) {
      this.isEditing = true;
      this.profileForm.patchValue({
        firstName: currentUser.firstName,
        lastName: currentUser.lastName,
        email: currentUser.email,
        phone: currentUser.phone,
        address: currentUser.address,
        housingType: currentUser.housingType,
        hasYard: currentUser.hasYard,
        hasPets: currentUser.hasPets,
        existingPets: currentUser.existingPets.join(', '),
        experience: currentUser.experience
      });
    }
  }

  onHasPetsChange(): void {
    const hasPets = this.profileForm.get('hasPets')?.value;
    if (!hasPets) {
      this.profileForm.get('existingPets')?.setValue('');
    }
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.submitting = true;
      
      const formValue = this.profileForm.value;
      const userData = {
        ...formValue,
        existingPets: formValue.existingPets ? 
          formValue.existingPets.split(',').map((pet: string) => pet.trim()).filter((pet: string) => pet) : 
          []
      };

      const operation = this.isEditing ? 
        this.userService.updateUser(userData) : 
        this.userService.createUser(userData);

      operation.subscribe({
        next: (user) => {
          this.submitting = false;
          if (this.returnUrl) {
            this.router.navigateByUrl(this.returnUrl);
          } else {
            this.router.navigate(['/pets']);
          }
        },
        error: (error) => {
          this.submitting = false;
          console.error('Error saving profile:', error);
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.profileForm.controls).forEach(key => {
        const control = this.profileForm.get(key);
        control?.markAsTouched();
        if (control instanceof FormGroup) {
          Object.keys(control.controls).forEach(nestedKey => {
            control.get(nestedKey)?.markAsTouched();
          });
        }
      });
    }
  }

  goBack(): void {
    if (this.returnUrl) {
      this.router.navigateByUrl(this.returnUrl);
    } else {
      this.router.navigate(['/']);
    }
  }
}