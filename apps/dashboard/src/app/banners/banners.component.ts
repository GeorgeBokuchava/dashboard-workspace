import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnInit,
  inject,
  viewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { MatIconModule } from '@angular/material/icon';
import { BannersStore } from '@dashboard/shared/data-access';
import { BannerCardComponent, ButtonComponent } from '@dashboard-workspace/ui';

@Component({
  selector: 'app-banners',
  standalone: true,
  imports: [
    CommonModule,
    DragDropModule,
    ReactiveFormsModule,
    MatIconModule,
    BannerCardComponent,
    ButtonComponent
  ],
  templateUrl: './banners.component.html',
  styleUrl: './banners.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BannersComponent implements OnInit {
  readonly store = inject(BannersStore);
  private readonly fb = inject(FormBuilder);
  private readonly addModal = viewChild<ElementRef<HTMLDialogElement>>('addModal');

  readonly placeholderImg = 'https://placehold.co/600x200/f1f5f9/64748b?text=No+Preview';

  readonly bannerForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(50)]],
    imageUrl: ['', [Validators.required, Validators.pattern('https?://.+')]],
    targetUrl: ['', [Validators.required]],
    isActive: [true]
  });

  ngOnInit(): void {
    if (this.store.banners().length === 0) {
      this.store.loadBanners();
    }
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = this.placeholderImg;
  }

  drop(event: CdkDragDrop<any[]>): void {
    if (event.previousIndex !== event.currentIndex) {
      this.store.reorderBanners(event.previousIndex, event.currentIndex);
    }
  }

  openModal(): void {
    this.bannerForm.reset({ isActive: true });
    this.addModal()?.nativeElement.showModal();
  }

  closeModal(): void {
    this.addModal()?.nativeElement.close();
  }

  onAddBanner(): void {
    if (this.bannerForm.valid) {
      this.store.addBanner(this.bannerForm.getRawValue());
      this.closeModal();
    }
  }

  onPublish(): void {
    this.store.publishOrder();
  }
}