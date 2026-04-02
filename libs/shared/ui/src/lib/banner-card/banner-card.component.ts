import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';


export interface BannerViewModel {
    id: string;
    title: string;
    imageUrl: string;
    targetUrl: string;
    isActive: boolean;
}

@Component({
    selector: 'betson-lib-banner-card',
    standalone: true,
    imports: [CommonModule, MatIconModule],
    templateUrl: './banner-card.component.html',
    styleUrl: './banner-card.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class BannerCardComponent {
    banner = input.required<BannerViewModel>();

    onToggle = output<string>();
    onDelete = output<string>();

    readonly placeholderImg = 'https://placehold.co/600x200/f1f5f9/64748b?text=No+Preview';

    onImgError(event: Event): void {
        (event.target as HTMLImageElement).src = this.placeholderImg;
    }
}