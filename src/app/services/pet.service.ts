import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Pet, PetFilter } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class PetService {
  private baseUrl = 'http://localhost:3000/api';
  private favoritesSubject = new BehaviorSubject<number[]>([]);
  public favorites$ = this.favoritesSubject.asObservable();

  // Mock data for development
  private mockPets: Pet[] = [
    {
      id: 1,
      name: 'Buddy',
      type: 'dog',
      breed: 'Golden Retriever',
      age: 3,
      gender: 'male',
      size: 'large',
      color: 'Golden',
      description: 'Buddy is a friendly and energetic Golden Retriever who loves to play fetch and go on long walks. He is great with children and other dogs. Buddy is house-trained and knows basic commands. He would be perfect for an active family who can give him the exercise and attention he needs.',
      shortBio: 'Friendly Golden Retriever who loves to play and is great with kids.',
      photos: [
        'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500',
        'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500',
        'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=500'
      ],
      thumbnailPhoto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300',
      vaccinated: true,
      spayedNeutered: true,
      goodWithKids: true,
      goodWithPets: true,
      energyLevel: 'high',
      adoptionFee: 250,
      dateAdded: new Date('2025-09-15'),
      isAvailable: true,
      location: 'Main Shelter'
    },
    {
      id: 2,
      name: 'Luna',
      type: 'cat',
      breed: 'Siamese',
      age: 2,
      gender: 'female',
      size: 'medium',
      color: 'Seal Point',
      description: 'Luna is a beautiful and intelligent Siamese cat with striking blue eyes. She is very social and loves attention from her humans. Luna enjoys playing with toys and watching birds from the window. She would do best in a quiet home without small children.',
      shortBio: 'Beautiful Siamese with blue eyes, social and intelligent.',
      photos: [
        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500',
        'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500'
      ],
      thumbnailPhoto: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300',
      vaccinated: true,
      spayedNeutered: true,
      goodWithKids: false,
      goodWithPets: false,
      energyLevel: 'medium',
      adoptionFee: 150,
      dateAdded: new Date('2025-09-20'),
      isAvailable: true,
      location: 'Main Shelter'
    },
    {
      id: 3,
      name: 'Max',
      type: 'dog',
      breed: 'Labrador Mix',
      age: 1,
      gender: 'male',
      size: 'medium',
      color: 'Black',
      description: 'Max is a young and playful Labrador mix who is full of energy and love. He is still learning his manners but is very eager to please. Max loves treats and is food motivated, making training easier. He would benefit from puppy training classes and an active family.',
      shortBio: 'Young, playful Lab mix who is eager to please and loves treats.',
      photos: [
        'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=500',
        'https://images.unsplash.com/photo-1477884213360-7e9d7dcc1e48?w=500'
      ],
      thumbnailPhoto: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=300',
      vaccinated: true,
      spayedNeutered: false,
      goodWithKids: true,
      goodWithPets: true,
      energyLevel: 'high',
      adoptionFee: 200,
      dateAdded: new Date('2025-09-25'),
      isAvailable: true,
      location: 'Foster Home'
    },
    {
      id: 4,
      name: 'Whiskers',
      type: 'cat',
      breed: 'Domestic Shorthair',
      age: 5,
      gender: 'male',
      size: 'medium',
      color: 'Orange Tabby',
      description: 'Whiskers is a laid-back orange tabby who loves nothing more than a sunny spot for napping and gentle pets. He is an older cat who would prefer a quiet home where he can be the only pet. Whiskers is perfect for someone looking for a calm, loving companion.',
      shortBio: 'Laid-back orange tabby who loves sunny naps and gentle pets.',
      photos: [
        'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=500',
        'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=500'
      ],
      thumbnailPhoto: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=300',
      vaccinated: true,
      spayedNeutered: true,
      goodWithKids: true,
      goodWithPets: false,
      energyLevel: 'low',
      adoptionFee: 100,
      dateAdded: new Date('2025-09-10'),
      isAvailable: true,
      location: 'Main Shelter'
    },
    {
      id: 5,
      name: 'Bella',
      type: 'dog',
      breed: 'Poodle Mix',
      age: 4,
      gender: 'female',
      size: 'small',
      color: 'White',
      description: 'Bella is a sweet and gentle Poodle mix who loves cuddles and quiet time with her humans. She is well-behaved and house-trained. Bella gets along well with children and would make a perfect family pet. She enjoys short walks and playing with soft toys.',
      shortBio: 'Sweet Poodle mix who loves cuddles and is great with children.',
      photos: [
        'https://images.unsplash.com/photo-1616190114687-b7f66e3c8e14?w=500',
        'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500'
      ],
      thumbnailPhoto: 'https://images.unsplash.com/photo-1616190114687-b7f66e3c8e14?w=300',
      vaccinated: true,
      spayedNeutered: true,
      goodWithKids: true,
      goodWithPets: true,
      energyLevel: 'low',
      adoptionFee: 180,
      dateAdded: new Date('2025-09-18'),
      isAvailable: true,
      location: 'Foster Home'
    },
    {
      id: 6,
      name: 'Shadow',
      type: 'cat',
      breed: 'Maine Coon',
      age: 3,
      gender: 'male',
      size: 'large',
      color: 'Black',
      description: 'Shadow is a magnificent Maine Coon with a gentle giant personality. Despite his large size, he is very gentle and affectionate. Shadow enjoys being brushed and loves to follow his humans around the house. He would do well with children and other pets.',
      shortBio: 'Gentle giant Maine Coon who is affectionate and loves being brushed.',
      photos: [
        'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=500',
        'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=500'
      ],
      thumbnailPhoto: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=300',
      vaccinated: true,
      spayedNeutered: true,
      goodWithKids: true,
      goodWithPets: true,
      energyLevel: 'medium',
      adoptionFee: 200,
      dateAdded: new Date('2025-09-22'),
      isAvailable: true,
      location: 'Main Shelter'
    }
  ];

  constructor(private http: HttpClient) {
    // Load favorites from localStorage
    const savedFavorites = localStorage.getItem('petFavorites');
    if (savedFavorites) {
      this.favoritesSubject.next(JSON.parse(savedFavorites));
    }
  }

  getAllPets(): Observable<Pet[]> {
    // In production, this would be: return this.http.get<Pet[]>(`${this.baseUrl}/pets`);
    return of(this.mockPets);
  }

  getPetById(id: number): Observable<Pet | undefined> {
    // In production, this would be: return this.http.get<Pet>(`${this.baseUrl}/pets/${id}`);
    const pet = this.mockPets.find(p => p.id === id);
    return of(pet);
  }

  getFilteredPets(filter: PetFilter): Observable<Pet[]> {
    let filteredPets = [...this.mockPets];

    if (filter.type && filter.type !== 'all') {
      filteredPets = filteredPets.filter(pet => pet.type === filter.type);
    }

    if (filter.breed) {
      filteredPets = filteredPets.filter(pet => 
        pet.breed.toLowerCase().includes(filter.breed!.toLowerCase())
      );
    }

    if (filter.ageMin !== undefined) {
      filteredPets = filteredPets.filter(pet => pet.age >= filter.ageMin!);
    }

    if (filter.ageMax !== undefined) {
      filteredPets = filteredPets.filter(pet => pet.age <= filter.ageMax!);
    }

    if (filter.size && filter.size !== 'all') {
      filteredPets = filteredPets.filter(pet => pet.size === filter.size);
    }

    if (filter.gender && filter.gender !== 'all') {
      filteredPets = filteredPets.filter(pet => pet.gender === filter.gender);
    }

    if (filter.goodWithKids !== undefined) {
      filteredPets = filteredPets.filter(pet => pet.goodWithKids === filter.goodWithKids);
    }

    if (filter.goodWithPets !== undefined) {
      filteredPets = filteredPets.filter(pet => pet.goodWithPets === filter.goodWithPets);
    }

    if (filter.energyLevel && filter.energyLevel !== 'all') {
      filteredPets = filteredPets.filter(pet => pet.energyLevel === filter.energyLevel);
    }

    return of(filteredPets);
  }

  addToFavorites(petId: number): void {
    const currentFavorites = this.favoritesSubject.value;
    if (!currentFavorites.includes(petId)) {
      const newFavorites = [...currentFavorites, petId];
      this.favoritesSubject.next(newFavorites);
      localStorage.setItem('petFavorites', JSON.stringify(newFavorites));
    }
  }

  removeFromFavorites(petId: number): void {
    const currentFavorites = this.favoritesSubject.value;
    const newFavorites = currentFavorites.filter(id => id !== petId);
    this.favoritesSubject.next(newFavorites);
    localStorage.setItem('petFavorites', JSON.stringify(newFavorites));
  }

  isFavorite(petId: number): boolean {
    return this.favoritesSubject.value.includes(petId);
  }

  getFavoritePets(): Observable<Pet[]> {
    const favoriteIds = this.favoritesSubject.value;
    const favoritePets = this.mockPets.filter(pet => favoriteIds.includes(pet.id));
    return of(favoritePets);
  }
}