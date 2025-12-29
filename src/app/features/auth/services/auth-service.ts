import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { AuthService as CoreAuthService } from '../../../core/services/auth.service';
import type { LoginData, LoginResponse } from '../dataModel/auth.data';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private authState = new BehaviorSubject<boolean>(false);
  readonly isAuthenticated$ = this.authState.asObservable();

  constructor(private core: CoreAuthService) {
    this.authState.next(this.core.isAuthenticated());
  }

  login(data: LoginData = { username: '', password: '' }): Observable<{ success: boolean }> {
    return this.core.login(data.username, data.password);
  }

  logout(): void {
    this.core.logout();
    this.authState.next(false);
  }

  isAuthenticated(): boolean {
    return this.core.isAuthenticated();
  }

  getToken(): string | null {
    return this.core.getToken();
  }
}
function LoginData() {
  throw new Error('Function not implemented.');
}

