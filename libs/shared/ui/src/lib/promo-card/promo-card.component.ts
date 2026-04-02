import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

export interface PromoCardViewModel {
    id: string;
    title: string;
    status: string;
    description: string;
    startDate: string;
    endDate: string;
    targetSegment: string;
    priority: string;
}

@Component({
    selector: 'lib-promo-card',
    standalone: true,
    imports: [CommonModule, MatIconModule, TitleCasePipe],
    templateUrl: './promo-card.component.html',
    styleUrl: './promo-card.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PromoCardComponent {
    promo = input.required<PromoCardViewModel>();
    selected = input<boolean>(false);
    cardClicked = output<string>();
}