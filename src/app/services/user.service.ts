import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { User } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = 'http://localhost:3000/api';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    // Load user from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUserSubject.next(JSON.parse(savedUser));
    }
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  createUser(userData: Partial<User>): Observable<User> {
    // In production, this would be: return this.http.post<User>(`${this.baseUrl}/users`, userData);
    
    const newUser: User = {
      id: Date.now(), // Simple ID generation for demo
      firstName: userData.firstName!,
      lastName: userData.lastName!,
      email: userData.email!,
      phone: userData.phone!,
      address: userData.address!,
      housingType: userData.housingType!,
      hasYard: userData.hasYard!,
      hasPets: userData.hasPets!,
      existingPets: userData.existingPets || [],
      experience: userData.experience!,
      createdAt: new Date(),
      favoriteIds: []
    };

    // Save to localStorage for demo
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    this.currentUserSubject.next(newUser);

    return of(newUser);
  }

  updateUser(userData: Partial<User>): Observable<User> {
    // In production, this would be: return this.http.put<User>(`${this.baseUrl}/users/${userData.id}`, userData);
    
    const currentUser = this.currentUserSubject.value;
    if (currentUser) {
      const updatedUser = { ...currentUser, ...userData };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      this.currentUserSubject.next(updatedUser);
      return of(updatedUser);
    }
    
    throw new Error('No current user found');
  }

  getUserById(id: number): Observable<User | undefined> {
    // In production, this would be: return this.http.get<User>(`${this.baseUrl}/users/${id}`);
    const currentUser = this.currentUserSubject.value;
    if (currentUser && currentUser.id === id) {
      return of(currentUser);
    }
    return of(undefined);
  }

  hasProfile(): boolean {
    return this.currentUserSubject.value !== null;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }
}