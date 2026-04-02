import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { SegmentsService } from './segments.service';
import { UserSegment } from './segments.models';

export const segmentsResolver: ResolveFn<UserSegment[]> = () => {
  const segmentsService = inject(SegmentsService);
  return segmentsService.getSegments();
};