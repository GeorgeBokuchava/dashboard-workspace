import { ChangeDetectionStrategy, Component, effect, input, output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Promotion, PromotionStatus } from '@dashboard/shared/data-access';
import { ButtonComponent } from '@dashboard-workspace/ui';
import { dateRangeValidator } from '../utils/date.validator';

@Component({
  selector: 'app-promotion-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatIconModule, ButtonComponent],
  templateUrl: './promotion-edit.component.html',
  styleUrl: './promotion-edit.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PromotionEditComponent {
  promotion = input.required<Promotion>();
  save = output<Partial<Promotion>>();
  cancel = output<void>();
  private readonly fb = inject(FormBuilder);

  readonly editForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: [''],
    status: ['draft' as PromotionStatus],
    startDate: ['', Validators.required],
    endDate: ['', Validators.required]
  }, { validators: dateRangeValidator });

  private readonly syncFormEffect = effect(() => {
    const currentPromo = this.promotion();
    this.editForm.patchValue({
      title: currentPromo.title,
      description: currentPromo.description,
      status: currentPromo.status,
      startDate: currentPromo.startDate,
      endDate: currentPromo.endDate
    });
  });

  onSave(): void {
    if (this.editForm.valid) {
      this.save.emit(this.editForm.getRawValue());
    }
  }
}