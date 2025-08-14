import { Injectable } from '@angular/core';
import { CanActivate, Route, Router, UrlSegment, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class authGuard implements CanActivate {
  constructor(private router: Router) {}

  private parseJwt(token: string): any {
    try {
      const base64Url = token.split('.')[1]; 
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/'); 
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error('Invalid token:', e);
      return null;
    }
  }

  private checkAuth(expectedRole?: string): boolean {
    const token = localStorage.getItem('authToken');
    if (!token) {
      console.log('No token found, redirecting to login');
      localStorage.removeItem('authToken');
      localStorage.removeItem('Id');
      this.router.navigate(['/']);
      return false;
    }

    const decoded = this.parseJwt(token);
    console.log('Decoded Token:', decoded);

    if (!decoded) {
      console.log('Invalid token, redirecting to login');
      localStorage.removeItem('authToken'); 
      localStorage.removeItem('Id');
      this.router.navigate(['/']);
      return false;
    }

    // Check if the token is expired
    const currentTime = Math.floor(Date.now() / 1000);
    if (decoded.exp < currentTime) {
      console.log('Token expired, redirecting to login');
      localStorage.removeItem('authToken'); 
      localStorage.removeItem('Id');
      this.router.navigate(['/']);
      return false;
    }

    // checking role
    if (expectedRole && decoded.role !== expectedRole) {
      console.log(`Access denied! Expected role: ${expectedRole}, but got ${decoded.role}`);
      localStorage.removeItem('authToken'); 
      localStorage.removeItem('Id');
      this.router.navigate(['/']);
      return false;
    }

    console.log('Access granted');
    return true;
  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const expectedRole = route.data['role'];
    return this.checkAuth(expectedRole);
  }

}
