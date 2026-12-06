package com.backend.appliboard.shared.dto;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

/**
 * Builds a {@link PageRequest} from raw {@code page}/{@code size} query params. Out-of-range values are clamped
 * instead of rejected: a negative page becomes 0 and the size is kept between 1 and {@link #MAX_PAGE_SIZE},
 * so no request can load a whole table or fail with a 500.
 */
public final class PageRequests {

    /** Matches the largest page size the frontend offers. */
    public static final int MAX_PAGE_SIZE = 50;

    private PageRequests() {
    }

    public static PageRequest of(int page, int size) {
        return of(page, size, Sort.unsorted());
    }

    public static PageRequest of(int page, int size, Sort sort) {
        return PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), MAX_PAGE_SIZE), sort);
    }
}
