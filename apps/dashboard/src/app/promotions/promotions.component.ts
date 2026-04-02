import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { Promotion, PromotionStatus } from '@dashboard/shared/data-access';
import { PromotionsStore } from '@dashboard/shared/data-access';
import { PromotionEditComponent } from './promotion-edit/promotion-edit.component';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { PromoCardComponent } from '@dashboard-workspace/ui';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-promotions',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    PromotionEditComponent,
    CommonModule,
    TitleCasePipe,
    PromoCardComponent,
    MatIconModule
  ],
  templateUrl: './promotions.component.html',
  styleUrl: './promotions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PromotionsComponent implements OnInit {
  readonly store = inject(PromotionsStore);

  readonly searchControl = new FormControl('');
  readonly availableStatuses: PromotionStatus[] = ['draft', 'active', 'scheduled', 'expired'];

  private readonly searchSubscription = this.searchControl.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed()
    )
    .subscribe(term => {
      this.store.updateSearchTerm(term || '');
    });

  ngOnInit(): void {
    this.store.loadPromotions();
  }

  onSavePromotion(id: string, updates: Partial<Promotion>): void {
    this.store.updatePromotion({ id, updates });
  }
}