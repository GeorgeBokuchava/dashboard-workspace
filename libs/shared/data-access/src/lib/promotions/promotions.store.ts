import { inject, computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, pipe, switchMap, tap } from 'rxjs';
import { Promotion, PromotionsState, PromotionStatus } from './promotions.models';
import { PromotionsService } from './promotions.service';

const initialState: PromotionsState = {
  promotions: [],
  isLoading: false,
  error: null,
  searchTerm: '',
  statusFilters: [],
  selectedPromotionId: null,
};

export const PromotionsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withComputed(({ promotions, searchTerm, statusFilters, selectedPromotionId }) => ({
    filteredPromotions: computed(() => {
      const term = searchTerm().toLowerCase();
      const filters = statusFilters();

      return promotions().filter(promo => {
        const matchesSearch = promo.title.toLowerCase().includes(term);
        const matchesFilter = filters.length === 0 || filters.includes(promo.status);
        return matchesSearch && matchesFilter;
      });
    }),
    selectedPromotion: computed(() => {
      const id = selectedPromotionId();
      return id ? promotions().find(p => p.id === id) || null : null;
    })
  })),
  withMethods((store, promotionsService = inject(PromotionsService)) => ({
    updateSearchTerm(term: string): void {
      patchState(store, { searchTerm: term });
    },

    toggleStatusFilter(status: PromotionStatus): void {
      const currentFilters = store.statusFilters();
      const newFilters = currentFilters.includes(status)
        ? currentFilters.filter(s => s !== status)
        : [...currentFilters, status];
      patchState(store, { statusFilters: newFilters });
    },

    selectPromotion(id: string | null): void {
      patchState(store, { selectedPromotionId: id });
    },
    loadPromotions: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { isLoading: true, error: null })),
        switchMap(() =>
          promotionsService.getPromotions().pipe(
            tap((promotions) => patchState(store, { promotions, isLoading: false })),
            catchError((error: Error) => {
              patchState(store, { error: error.message, isLoading: false });
              return [];
            })
          )
        )
      )
    ),
    updatePromotion: rxMethod<{ id: string, updates: Partial<Promotion> }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap(({ id, updates }) =>
          promotionsService.updatePromotion(id, updates).pipe(
            tap((updatedPromo) => {
              const updatedList = store.promotions().map(p =>
                p.id === id ? updatedPromo : p
              );
              patchState(store, {
                promotions: updatedList,
                isLoading: false,
                selectedPromotionId: null
              });
            }),
            catchError((error: Error) => {
              patchState(store, { error: error.message, isLoading: false });
              return [];
            })
          )
        )
      )
    )
  }))
);