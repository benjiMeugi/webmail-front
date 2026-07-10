import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  private readonly authService = inject(AuthService);
  readonly currentUser = this.authService.currentUser;
  readonly isUserMenuOpen = signal(false);


  /** Nom complet affiché, avec repli sur l'email si firstname/lastname sont absents. */
  get displayName(): string {
    const user = this.currentUser();
    if (!user) return '';

    const fullName = [user.firstname, user.lastname].filter(Boolean).join(' ').trim();
    return fullName || user.email;
  }

  /** Email affiché en sous-texte, masqué seulement si le nom complet est déjà l'email (éviter le doublon). */
  get showEmailSubtext(): boolean {
    const user = this.currentUser();
    if (!user) return false;
    return Boolean(user.firstname || user.lastname);
  }

  /** Initiales pour l'avatar : 2 lettres du nom si dispo, sinon 1ère lettre de l'email. */
  get initials(): string {
    const user = this.currentUser();
    if (!user) return '?';

    if (user.firstname && user.lastname) {
      return (user.firstname.charAt(0) + user.lastname.charAt(0)).toUpperCase();
    }
    if (user.firstname) {
      return user.firstname.charAt(0).toUpperCase();
    }
    if (user.lastname) {
      return user.lastname.charAt(0).toUpperCase();
    }
    return user.email.charAt(0).toUpperCase();
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen.update((v) => !v);
  }

  closeUserMenuIfOutside(event: FocusEvent): void {
    const next = event.relatedTarget as HTMLElement | null;
    const container = event.currentTarget as HTMLElement;

    if (next && container.contains(next)) {
      return;
    }
    this.isUserMenuOpen.set(false);
  }

  onResetPassword(): void {
    this.isUserMenuOpen.set(false);
    // TODO: rediriger vers la page de réinitialisation, ou appeler authService.requestPasswordReset()
  }

  onLogout(): void {
    this.isUserMenuOpen.set(false)
    this.authService.logout();
  }
}
