import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { UserService } from '../../services/user.service';
import { AdoptionService } from '../../services/adoption.service';
import { Pet, User } from '../../models/models';

@Component({
  selector: 'app-adoption-application',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="page-header">
      <div class="container">
        <h1><i class="fas fa-file-alt me-3"></i>Adoption Application</h1>
        <p class="lead" *ngIf="pet">Apply to adopt {{ pet.name }}</p>
      </div>
    </div>

    <div class="container py-4" *ngIf="pet && user">
      <div class="row">
        <!-- Pet Summary -->
        <div class="col-lg-4 mb-4">
          <div class="card position-sticky" style="top: 100px;">
            <img [src]="pet.thumbnailPhoto" [alt]="pet.name" class="card-img-top" style="height: 200px; object-fit: cover;">
            <div class="card-body">
              <h5 class="card-title">{{ pet.name }}</h5>
              <p class="text-muted mb-2">{{ pet.breed }} • {{ pet.age }} years old</p>
              <p class="card-text">{{ pet.shortBio }}</p>
              <div class="text-success fw-bold">
                <i class="fas fa-dollar-sign"></i>{{ pet.adoptionFee }} adoption fee
              </div>
            </div>
          </div>
        </div>

        <!-- Application Form -->
        <div class="col-lg-8">
          <form [formGroup]="applicationForm" (ngSubmit)="onSubmit()">
            <!-- Personal Information (Pre-filled) -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0"><i class="fas fa-user me-2"></i>Personal Information</h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">First Name</label>
                    <input type="text" class="form-control" formControlName="firstName" readonly>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Last Name</label>
                    <input type="text" class="form-control" formControlName="lastName" readonly>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" formControlName="email" readonly>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Phone</label>
                    <input type="tel" class="form-control" formControlName="phone" readonly>
                  </div>
                </div>
                <p class="text-muted small">
                  <i class="fas fa-info-circle me-1"></i>
                  Information from your profile. <a routerLink="/profile">Update profile</a> to change.
                </p>
              </div>
            </div>

            <!-- Housing Information -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0"><i class="fas fa-home me-2"></i>Housing Information</h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Housing Type</label>
                    <input type="text" class="form-control" [value]="user.housingType | titlecase" readonly>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Have Yard?</label>
                    <input type="text" class="form-control" [value]="user.hasYard ? 'Yes' : 'No'" readonly>
                  </div>
                </div>
                
                <div class="mb-3">
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" id="landlordPermission" 
                           formControlName="landlordPermission"
                           [class.is-invalid]="applicationForm.get('landlordPermission')?.invalid && applicationForm.get('landlordPermission')?.touched">
                    <label class="form-check-label" for="landlordPermission">
                      I have landlord permission to have pets (if renting) *
                    </label>
                    <div class="invalid-feedback" 
                         *ngIf="applicationForm.get('landlordPermission')?.invalid && applicationForm.get('landlordPermission')?.touched">
                      This confirmation is required.
                    </div>
                  </div>
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="householdMembers" class="form-label">Number of Household Members *</label>
                    <input type="number" 
                           class="form-control" 
                           id="householdMembers" 
                           formControlName="householdMembers"
                           min="1"
                           [class.is-invalid]="applicationForm.get('householdMembers')?.invalid && applicationForm.get('householdMembers')?.touched">
                    <div class="invalid-feedback" 
                         *ngIf="applicationForm.get('householdMembers')?.invalid && applicationForm.get('householdMembers')?.touched">
                      Number of household members is required.
                    </div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <div class="form-check mt-4">
                      <input class="form-check-input" type="checkbox" id="allergies" 
                             formControlName="allergies"
                             (change)="onAllergiesChange()">
                      <label class="form-check-label" for="allergies">
                        Anyone in household has pet allergies
                      </label>
                    </div>
                  </div>
                </div>

                <div class="mb-3" *ngIf="applicationForm.get('allergies')?.value">
                  <label for="allergyDetails" class="form-label">Allergy Details *</label>
                  <textarea class="form-control" 
                            id="allergyDetails" 
                            formControlName="allergyDetails"
                            rows="2"
                            placeholder="Please describe the allergies and how they will be managed..."
                            [class.is-invalid]="applicationForm.get('allergyDetails')?.invalid && applicationForm.get('allergyDetails')?.touched"></textarea>
                  <div class="invalid-feedback" 
                       *ngIf="applicationForm.get('allergyDetails')?.invalid && applicationForm.get('allergyDetails')?.touched">
                    Please provide allergy details.
                  </div>
                </div>
              </div>
            </div>

            <!-- Pet Experience -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0"><i class="fas fa-paw me-2"></i>Pet Experience</h5>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Current Pets</label>
                  <input type="text" class="form-control" [value]="user.hasPets ? user.existingPets.join(', ') : 'None'" readonly>
                </div>

                <div class="mb-3">
                  <label for="petExperience" class="form-label">Pet Experience *</label>
                  <textarea class="form-control" 
                            id="petExperience" 
                            formControlName="petExperience"
                            rows="4"
                            placeholder="Describe your experience with pets, training, veterinary care, etc..."
                            [class.is-invalid]="applicationForm.get('petExperience')?.invalid && applicationForm.get('petExperience')?.touched"></textarea>
                  <div class="invalid-feedback" 
                       *ngIf="applicationForm.get('petExperience')?.invalid && applicationForm.get('petExperience')?.touched">
                    Pet experience is required.
                  </div>
                </div>

                <div class="mb-3">
                  <label for="workSchedule" class="form-label">Work Schedule *</label>
                  <textarea class="form-control" 
                            id="workSchedule" 
                            formControlName="workSchedule"
                            rows="3"
                            placeholder="Describe your typical work schedule and how much time you can spend with the pet..."
                            [class.is-invalid]="applicationForm.get('workSchedule')?.invalid && applicationForm.get('workSchedule')?.touched"></textarea>
                  <div class="invalid-feedback" 
                       *ngIf="applicationForm.get('workSchedule')?.invalid && applicationForm.get('workSchedule')?.touched">
                    Work schedule information is required.
                  </div>
                </div>

                <div class="mb-3">
                  <label for="reasonForAdoption" class="form-label">Why do you want to adopt {{ pet.name }}? *</label>
                  <textarea class="form-control" 
                            id="reasonForAdoption" 
                            formControlName="reasonForAdoption"
                            rows="4"
                            placeholder="Tell us why you want to adopt this specific pet..."
                            [class.is-invalid]="applicationForm.get('reasonForAdoption')?.invalid && applicationForm.get('reasonForAdoption')?.touched"></textarea>
                  <div class="invalid-feedback" 
                       *ngIf="applicationForm.get('reasonForAdoption')?.invalid && applicationForm.get('reasonForAdoption')?.touched">
                    Please tell us why you want to adopt this pet.
                  </div>
                </div>
              </div>
            </div>

            <!-- References -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0"><i class="fas fa-users me-2"></i>References</h5>
              </div>
              <div class="card-body">
                <p class="text-muted mb-3">Please provide at least 2 personal references.</p>
                <div formArrayName="references">
                  <div *ngFor="let reference of referencesArray.controls; let i = index" 
                       [formGroupName]="i" 
                       class="border rounded p-3 mb-3">
                    <h6>Reference {{ i + 1 }}</h6>
                    <div class="row">
                      <div class="col-md-4 mb-3">
                        <label class="form-label">Name *</label>
                        <input type="text" 
                               class="form-control" 
                               formControlName="name"
                               [class.is-invalid]="reference.get('name')?.invalid && reference.get('name')?.touched">
                        <div class="invalid-feedback" 
                             *ngIf="reference.get('name')?.invalid && reference.get('name')?.touched">
                          Name is required.
                        </div>
                      </div>
                      <div class="col-md-4 mb-3">
                        <label class="form-label">Relationship *</label>
                        <input type="text" 
                               class="form-control" 
                               formControlName="relationship"
                               placeholder="Friend, Family, etc."
                               [class.is-invalid]="reference.get('relationship')?.invalid && reference.get('relationship')?.touched">
                        <div class="invalid-feedback" 
                             *ngIf="reference.get('relationship')?.invalid && reference.get('relationship')?.touched">
                          Relationship is required.
                        </div>
                      </div>
                      <div class="col-md-4 mb-3">
                        <label class="form-label">Phone *</label>
                        <input type="tel" 
                               class="form-control" 
                               formControlName="phone"
                               [class.is-invalid]="reference.get('phone')?.invalid && reference.get('phone')?.touched">
                        <div class="invalid-feedback" 
                             *ngIf="reference.get('phone')?.invalid && reference.get('phone')?.touched">
                          Phone is required.
                        </div>
                      </div>
                    </div>
                    <button type="button" 
                            class="btn btn-outline-danger btn-sm" 
                            *ngIf="referencesArray.length > 2"
                            (click)="removeReference(i)">
                      <i class="fas fa-trash me-1"></i>Remove
                    </button>
                  </div>
                </div>
                <button type="button" 
                        class="btn btn-outline-primary" 
                        (click)="addReference()">
                  <i class="fas fa-plus me-2"></i>Add Reference
                </button>
              </div>
            </div>

            <!-- Submit -->
            <div class="card">
              <div class="card-body">
                <div class="form-check mb-3">
                  <input class="form-check-input" 
                         type="checkbox" 
                         id="agreeTerms" 
                         [(ngModel)]="agreeToTerms"
                         [ngModelOptions]="{standalone: true}">
                  <label class="form-check-label" for="agreeTerms">
                    I agree that all information provided is accurate and I understand that false information may result in denial of this application. *
                  </label>
                </div>

                <div class="d-flex justify-content-between">
                  <button type="button" class="btn btn-outline-secondary" (click)="goBack()">
                    <i class="fas fa-arrow-left me-2"></i>Cancel
                  </button>
                  <button type="submit" 
                          class="btn btn-primary btn-lg" 
                          [disabled]="applicationForm.invalid || !agreeToTerms || submitting">
                    <span *ngIf="submitting" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!submitting" class="fas fa-paper-plane me-2"></i>
                    {{ submitting ? 'Submitting...' : 'Submit Application' }}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div *ngIf="!pet || !user" class="loading">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  `,
  styles: [`
    .card-header {
      background-color: #f8f9fa;
      border-bottom: 1px solid #dee2e6;
    }

    .form-control[readonly] {
      background-color: #f8f9fa;
    }

    .position-sticky {
      z-index: 1;
    }
  `]
})
export class AdoptionApplicationComponent implements OnInit {
  pet: Pet | undefined;
  user: User | null = null;
  applicationForm: FormGroup;
  submitting = false;
  agreeToTerms = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private petService: PetService,
    private userService: UserService,
    private adoptionService: AdoptionService
  ) {
    this.applicationForm = this.createForm();
  }

  ngOnInit(): void {
    const petId = Number(this.route.snapshot.paramMap.get('petId'));
    this.loadPet(petId);
    this.loadUser();
  }

  createForm(): FormGroup {
    return this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      landlordPermission: [false, Validators.requiredTrue],
      householdMembers: [1, [Validators.required, Validators.min(1)]],
      allergies: [false],
      allergyDetails: [''],
      petExperience: ['', Validators.required],
      workSchedule: ['', Validators.required],
      reasonForAdoption: ['', Validators.required],
      references: this.fb.array([
        this.createReferenceGroup(),
        this.createReferenceGroup()
      ])
    });
  }

  createReferenceGroup(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      relationship: ['', Validators.required],
      phone: ['', Validators.required]
    });
  }

  get referencesArray(): FormArray {
    return this.applicationForm.get('references') as FormArray;
  }

  loadPet(id: number): void {
    this.petService.getPetById(id).subscribe(pet => {
      this.pet = pet;
    });
  }

  loadUser(): void {
    this.user = this.userService.getCurrentUser();
    if (this.user) {
      this.applicationForm.patchValue({
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        email: this.user.email,
        phone: this.user.phone,
        petExperience: this.user.experience
      });
    } else {
      // Redirect to profile creation if no user
      this.router.navigate(['/profile'], { 
        queryParams: { returnUrl: this.router.url } 
      });
    }
  }

  onAllergiesChange(): void {
    const allergies = this.applicationForm.get('allergies')?.value;
    const allergyDetailsControl = this.applicationForm.get('allergyDetails');
    
    if (allergies) {
      allergyDetailsControl?.setValidators([Validators.required]);
    } else {
      allergyDetailsControl?.clearValidators();
      allergyDetailsControl?.setValue('');
    }
    allergyDetailsControl?.updateValueAndValidity();
  }

  addReference(): void {
    this.referencesArray.push(this.createReferenceGroup());
  }

  removeReference(index: number): void {
    this.referencesArray.removeAt(index);
  }

  onSubmit(): void {
    if (this.applicationForm.valid && this.agreeToTerms && this.pet && this.user) {
      this.submitting = true;

      const formValue = this.applicationForm.value;
      const applicationData = {
        petId: this.pet.id,
        userId: this.user.id,
        ...formValue,
        address: this.user.address,
        housingType: this.user.housingType,
        hasYard: this.user.hasYard,
        hasPets: this.user.hasPets,
        existingPets: this.user.existingPets
      };

      this.adoptionService.submitApplication(applicationData).subscribe({
        next: (application) => {
          this.submitting = false;
          // Show success message and redirect
          alert('Application submitted successfully! We will review your application and contact you soon.');
          this.router.navigate(['/pets']);
        },
        error: (error) => {
          this.submitting = false;
          console.error('Error submitting application:', error);
          alert('Error submitting application. Please try again.');
        }
      });
    } else {
      // Mark all fields as touched to show validation errors
      this.markFormGroupTouched(this.applicationForm);
    }
  }

  markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      } else if (control instanceof FormArray) {
        control.controls.forEach(arrayControl => {
          if (arrayControl instanceof FormGroup) {
            this.markFormGroupTouched(arrayControl);
          }
        });
      }
    });
  }

  goBack(): void {
    if (this.pet) {
      this.router.navigate(['/pet', this.pet.id]);
    } else {
      this.router.navigate(['/pets']);
    }
  }
}