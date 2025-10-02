import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { UserService } from '../../services/user.service';
import { Pet } from '../../models/models';

@Component({
  selector: 'app-pet-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4" *ngIf="pet">
      <!-- Back Button -->
      <button class="btn btn-outline-secondary mb-4" (click)="goBack()">
        <i class="fas fa-arrow-left me-2"></i>Back to Pets
      </button>

      <div class="row">
        <!-- Pet Photos -->
        <div class="col-lg-6 mb-4">
          <div class="position-relative">
            <img [src]="selectedPhoto" [alt]="pet.name" 
                 class="img-fluid rounded main-photo w-100" 
                 style="height: 400px; object-fit: cover;">
            <div class="heart-icon-large" 
                 [class.liked]="isFavorite(pet.id)"
                 (click)="toggleFavorite(pet.id)">
              <i [class]="isFavorite(pet.id) ? 'fas fa-heart' : 'far fa-heart'"></i>
            </div>
          </div>
          
          <!-- Photo Thumbnails -->
          <div class="row mt-3" *ngIf="pet.photos.length > 1">
            <div class="col-3" *ngFor="let photo of pet.photos">
              <img [src]="photo" [alt]="pet.name" 
                   class="img-fluid rounded photo-thumbnail"
                   [class.active]="photo === selectedPhoto"
                   (click)="selectedPhoto = photo"
                   style="height: 80px; object-fit: cover; cursor: pointer;">
            </div>
          </div>
        </div>

        <!-- Pet Information -->
        <div class="col-lg-6">
          <div class="mb-3">
            <span class="badge bg-primary fs-6 mb-2">{{ pet.type | titlecase }}</span>
            <h1 class="display-4 mb-0">{{ pet.name }}</h1>
            <p class="text-muted fs-5">{{ pet.breed }}</p>
          </div>

          <div class="row mb-4">
            <div class="col-sm-6 mb-3">
              <div class="info-card">
                <i class="fas fa-birthday-cake text-primary mb-2"></i>
                <h6 class="mb-1">Age</h6>
                <p class="mb-0">{{ pet.age }} {{ pet.age === 1 ? 'year' : 'years' }} old</p>
              </div>
            </div>
            <div class="col-sm-6 mb-3">
              <div class="info-card">
                <i class="fas fa-venus-mars text-primary mb-2"></i>
                <h6 class="mb-1">Gender</h6>
                <p class="mb-0">{{ pet.gender | titlecase }}</p>
              </div>
            </div>
            <div class="col-sm-6 mb-3">
              <div class="info-card">
                <i class="fas fa-ruler text-primary mb-2"></i>
                <h6 class="mb-1">Size</h6>
                <p class="mb-0">{{ pet.size | titlecase }}</p>
              </div>
            </div>
            <div class="col-sm-6 mb-3">
              <div class="info-card">
                <i class="fas fa-palette text-primary mb-2"></i>
                <h6 class="mb-1">Color</h6>
                <p class="mb-0">{{ pet.color }}</p>
              </div>
            </div>
            <div class="col-sm-6 mb-3">
              <div class="info-card">
                <i class="fas fa-battery-three-quarters text-primary mb-2"></i>
                <h6 class="mb-1">Energy Level</h6>
                <p class="mb-0">{{ pet.energyLevel | titlecase }}</p>
              </div>
            </div>
            <div class="col-sm-6 mb-3">
              <div class="info-card">
                <i class="fas fa-dollar-sign text-success mb-2"></i>
                <h6 class="mb-1">Adoption Fee</h6>
                <p class="mb-0 text-success fw-bold">\${{ pet.adoptionFee }}</p>
              </div>
            </div>
          </div>

          <!-- Health & Characteristics -->
          <div class="mb-4">
            <h5 class="mb-3">Health & Characteristics</h5>
            <div class="row">
              <div class="col-sm-6 mb-2">
                <span class="badge" [class]="pet.vaccinated ? 'bg-success' : 'bg-warning'">
                  <i class="fas fa-syringe me-1"></i>
                  {{ pet.vaccinated ? 'Vaccinated' : 'Not Vaccinated' }}
                </span>
              </div>
              <div class="col-sm-6 mb-2">
                <span class="badge" [class]="pet.spayedNeutered ? 'bg-success' : 'bg-warning'">
                  <i class="fas fa-check me-1"></i>
                  {{ pet.spayedNeutered ? 'Spayed/Neutered' : 'Not Spayed/Neutered' }}
                </span>
              </div>
              <div class="col-sm-6 mb-2">
                <span class="badge" [class]="pet.goodWithKids ? 'bg-success' : 'bg-secondary'">
                  <i class="fas fa-child me-1"></i>
                  {{ pet.goodWithKids ? 'Good with Kids' : 'Not Suitable for Kids' }}
                </span>
              </div>
              <div class="col-sm-6 mb-2">
                <span class="badge" [class]="pet.goodWithPets ? 'bg-success' : 'bg-secondary'">
                  <i class="fas fa-paw me-1"></i>
                  {{ pet.goodWithPets ? 'Good with Other Pets' : 'Prefers to be Alone' }}
                </span>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="d-grid gap-2 d-md-flex justify-content-md-start">
            <button class="btn btn-primary btn-lg" (click)="startAdoption()">
              <i class="fas fa-heart me-2"></i>Apply for Adoption
            </button>
            <button class="btn btn-outline-primary btn-lg" (click)="toggleFavorite(pet.id)">
              <i [class]="isFavorite(pet.id) ? 'fas fa-heart' : 'far fa-heart'" class="me-2"></i>
              {{ isFavorite(pet.id) ? 'Remove from' : 'Add to' }} Favorites
            </button>
          </div>
        </div>
      </div>

      <!-- Pet Description -->
      <div class="row mt-5">
        <div class="col-12">
          <div class="card">
            <div class="card-body">
              <h4 class="card-title">About {{ pet.name }}</h4>
              <p class="card-text">{{ pet.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Information -->
      <div class="row mt-4">
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="fas fa-map-marker-alt text-primary me-2"></i>Location
              </h5>
              <p class="card-text">{{ pet.location }}</p>
            </div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">
                <i class="fas fa-calendar text-primary me-2"></i>Date Added
              </h5>
              <p class="card-text">{{ pet.dateAdded | date:'mediumDate' }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <div *ngIf="!pet && !error" class="loading">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <!-- Error State -->
    <div *ngIf="error" class="container py-5 text-center">
      <i class="fas fa-exclamation-triangle text-warning" style="font-size: 4rem;"></i>
      <h3 class="mt-3">Pet Not Found</h3>
      <p class="text-muted">The pet you're looking for doesn't exist or has been adopted.</p>
      <a routerLink="/pets" class="btn btn-primary">
        <i class="fas fa-arrow-left me-2"></i>Back to All Pets
      </a>
    </div>
  `,
  styles: [`
    .heart-icon-large {
      position: absolute;
      top: 15px;
      right: 15px;
      color: #fff;
      font-size: 2rem;
      cursor: pointer;
      transition: color 0.3s ease;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
      
      &.liked {
        color: #e74c3c;
      }
      
      &:hover {
        color: #e74c3c;
      }
    }

    .photo-thumbnail {
      border: 2px solid transparent;
      transition: border-color 0.3s ease;
      
      &:hover {
        border-color: #8B5A3C;
      }
      
      &.active {
        border-color: #8B5A3C;
      }
    }

    .info-card {
      text-align: center;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 10px;
      height: 100%;
      
      i {
        font-size: 1.5rem;
        display: block;
      }
      
      h6 {
        font-weight: 600;
        color: #666;
      }
      
      p {
        font-weight: 500;
        color: #333;
      }
    }

    .main-photo {
      border-radius: 15px;
    }

    .badge {
      font-size: 0.875rem;
      padding: 8px 12px;
    }
  `]
})
export class PetDetailComponent implements OnInit {
  pet: Pet | undefined;
  selectedPhoto = '';
  error = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private petService: PetService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const petId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPet(petId);
  }

  loadPet(id: number): void {
    this.petService.getPetById(id).subscribe(pet => {
      if (pet) {
        this.pet = pet;
        this.selectedPhoto = pet.photos[0] || pet.thumbnailPhoto;
      } else {
        this.error = true;
      }
    });
  }

  isFavorite(petId: number): boolean {
    return this.petService.isFavorite(petId);
  }

  toggleFavorite(petId: number): void {
    if (this.isFavorite(petId)) {
      this.petService.removeFromFavorites(petId);
    } else {
      this.petService.addToFavorites(petId);
    }
  }

  startAdoption(): void {
    if (this.pet) {
      if (this.userService.hasProfile()) {
        this.router.navigate(['/adopt', this.pet.id]);
      } else {
        // Redirect to profile creation with return URL
        this.router.navigate(['/profile'], { 
          queryParams: { returnUrl: `/adopt/${this.pet.id}` } 
        });
      }
    }
  }

  goBack(): void {
    this.router.navigate(['/pets']);
  }
}