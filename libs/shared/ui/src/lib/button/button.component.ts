import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';

@Component({
    selector: 'betson-lib-button',
    standalone: true,
    imports: [CommonModule, MatIconModule],
    templateUrl: './button.component.html',
    styleUrl: './button.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ButtonComponent {
    label = input<string>('');
    icon = input<string>('');
    variant = input<ButtonVariant>('primary');
    disabled = input<boolean>(false);
    clicked = output<void>();
}