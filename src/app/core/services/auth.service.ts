import { Injectable } from '@angular/core';
import { StorageService } from './storage-service';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'auth_token';
  constructor(private storageService: StorageService) { }

  login(username: string, password: string): Observable<{ success: boolean }> {
    if (username === 'admin@gmail.com' && password === '123456') {
      const token = btoa(`${username}:${Date.now()}`);
      this.storageService.set(this.STORAGE_KEY, token);
      return of({ success: true });
    }
    return of({ success: false });
  }

  logout(): void {
    this.storageService.remove(this.STORAGE_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return this.storageService.get(this.STORAGE_KEY);
  }
}
