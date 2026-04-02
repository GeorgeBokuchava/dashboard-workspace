import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { SegmentUser, UserSegment, SegmentsService } from '@dashboard/shared/data-access';

@Component({
  selector: 'app-segments',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './segments.component.html',
  styleUrl: './segments.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SegmentsComponent {
  segmentsData = input.required<UserSegment[]>();

  private readonly segmentsService = inject(SegmentsService);

  selectedSegment = signal<UserSegment | null>(null);
  segmentUsers = signal<SegmentUser[]>([]);
  isLoadingUsers = signal<boolean>(false);

  onSelectSegment(segment: UserSegment): void {
    if (this.selectedSegment()?.id === segment.id) return;

    this.selectedSegment.set(segment);
    this.isLoadingUsers.set(true);

    this.segmentsService.getUsersForSegment(segment.id).subscribe({
      next: (users: SegmentUser[]) => {
        this.segmentUsers.set(users);
        this.isLoadingUsers.set(false);
      },
      error: () => {
        this.segmentUsers.set([]);
        this.isLoadingUsers.set(false);
      }
    });
  }
}