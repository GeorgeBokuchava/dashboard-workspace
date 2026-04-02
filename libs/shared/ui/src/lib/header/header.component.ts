import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ButtonComponent } from '../button/button.component';
@Component({
    selector: 'lib-header',
    standalone: true,
    imports: [MatIconModule, ButtonComponent],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
    userName = input.required<string>();
    userRole = input.required<string>();

    onLogout = output<void>();
}