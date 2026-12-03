import { useSearchParams } from "react-router-dom";
import { ApplicationType } from "../models/ApplicationType";
import { Position } from "../models/Position";
import { Status } from "../models/Status";
import { getSearchParamNumber } from "../utils/getSearchParamNumber";
import type { AllJobApplicationsParams, ApplicationsSort } from "../api/jobApplicationService";

type MultiSelectFilterParam = "statuses" | "positions" | "applicationTypes";

const DEFAULT_APPLICATIONS_SORT: ApplicationsSort = "newest";
const APPLICATIONS_SORTS: ApplicationsSort[] = ["newest", "oldest", "least-recently-updated"];

function toApplicationsSort(sortParam: string | null): ApplicationsSort {
    return APPLICATIONS_SORTS.find((sort) => sort === sortParam) ?? DEFAULT_APPLICATIONS_SORT;
}

/** Keeps only known enum values from a repeated URL param, once each, so a stale or mistyped link can't break the list request. */
function toKnownValues<T extends string>(paramValues: string[], knownValues: Record<string, T>): T[] {
    const allowedValues: string[] = Object.values(knownValues);
    const uniqueParamValues = [...new Set(paramValues)];

    return uniqueParamValues.filter((paramValue): paramValue is T => allowedValues.includes(paramValue));
}

const DEFAULT_APPLICATIONS_PAGE = 0;
const DEFAULT_APPLICATIONS_PAGE_SIZE = 12;
const APPLICATIONS_PAGE_SIZE_OPTIONS = [6, 12, 18];

export function useApplicationsFilters() {

    const [searchParams, setSearchParams] = useSearchParams();

    const requestedName = searchParams.get("name") ?? "";
    const showFavoritesOnly = searchParams.get("favorites") === "true";
    const showStaleOnly = searchParams.get("stale") === "true";
    const requestedStatuses = toKnownValues(searchParams.getAll("statuses"), Status);
    const requestedPositions = toKnownValues(searchParams.getAll("positions"), Position);
    const requestedApplicationTypes = toKnownValues(searchParams.getAll("applicationTypes"), ApplicationType);
    const requestedSort = toApplicationsSort(searchParams.get("sort"));

    /** Filters that narrow the list; sorting doesn't count. */
    const activeFilterCount =
        Number(showFavoritesOnly) + Number(showStaleOnly)
        + requestedStatuses.length + requestedPositions.length + requestedApplicationTypes.length;

    const requestedPage = getSearchParamNumber(
        searchParams.get("page"),
        DEFAULT_APPLICATIONS_PAGE,
        0,
    );

    const requestedPageSizeParam = getSearchParamNumber(
        searchParams.get("size"),
        DEFAULT_APPLICATIONS_PAGE_SIZE,
        1,
    );

    const requestedPageSize = APPLICATIONS_PAGE_SIZE_OPTIONS.includes(requestedPageSizeParam)
        ? requestedPageSizeParam
        : DEFAULT_APPLICATIONS_PAGE_SIZE;

    const allJobApplicationsParams: AllJobApplicationsParams = {
        name: requestedName || undefined,
        statuses: requestedStatuses.length ? requestedStatuses : undefined,
        positions: requestedPositions.length ? requestedPositions : undefined,
        applicationTypes: requestedApplicationTypes.length ? requestedApplicationTypes : undefined,
        favorites: showFavoritesOnly ? true : undefined,
        stale: showStaleOnly ? true : undefined,
        sort: requestedSort,
        page: requestedPage,
        size: requestedPageSize,
    };

    const handleSearch = (name: string) => {
        const nextSearchName = name.trim();
        const nextSearchParams = new URLSearchParams(searchParams);

        if (nextSearchName) {
            nextSearchParams.set("name", nextSearchName);
        } else {
            nextSearchParams.delete("name");
        }

        nextSearchParams.set("page", String(DEFAULT_APPLICATIONS_PAGE));
        nextSearchParams.set("size", String(requestedPageSize));
        setSearchParams(nextSearchParams);
    };


    const updatePaginationParams = (nextPage: number) => {
        const nextSearchParams = new URLSearchParams(searchParams);
        const page = Math.max(nextPage, DEFAULT_APPLICATIONS_PAGE);

        nextSearchParams.set("page", String(page));
        nextSearchParams.set("size", String(requestedPageSize));

        setSearchParams(nextSearchParams);
    };

    const updatePageSizeParam = (nextPageSize: number) => {

        const validPageSize = APPLICATIONS_PAGE_SIZE_OPTIONS.includes(nextPageSize)
            ? nextPageSize
            : DEFAULT_APPLICATIONS_PAGE_SIZE;

        const nextSearchParams = new URLSearchParams(searchParams);

        nextSearchParams.set("page", String(DEFAULT_APPLICATIONS_PAGE));
        nextSearchParams.set("size", String(validPageSize));

        setSearchParams(nextSearchParams);
    };

    /** Sets an on/off filter like "favorites" or "stale" and goes back to the first page. */
    const updateToggleFilter = (paramName: "favorites" | "stale", checked: boolean) => {
        const nextSearchParams = new URLSearchParams(searchParams);

        if (checked) {
            nextSearchParams.set(paramName, "true");
        } else {
            nextSearchParams.delete(paramName);
        }

        nextSearchParams.set("page", String(DEFAULT_APPLICATIONS_PAGE));
        nextSearchParams.set("size", String(requestedPageSize));

        setSearchParams(nextSearchParams);
    };

    const updateFavoritesFilter = (checked: boolean) => updateToggleFilter("favorites", checked);

    const updateStaleFilter = (checked: boolean) => updateToggleFilter("stale", checked);

    const updateSortParam = (nextSort: ApplicationsSort) => {
        const nextSearchParams = new URLSearchParams(searchParams);

        if (nextSort === DEFAULT_APPLICATIONS_SORT) {
            nextSearchParams.delete("sort");
        } else {
            nextSearchParams.set("sort", nextSort);
        }

        nextSearchParams.set("page", String(DEFAULT_APPLICATIONS_PAGE));
        nextSearchParams.set("size", String(requestedPageSize));

        setSearchParams(nextSearchParams);
    };

    const resetFilters = () => {
        const nextSearchParams = new URLSearchParams(searchParams);

        nextSearchParams.delete("name");
        nextSearchParams.delete("favorites");
        nextSearchParams.delete("stale");
        nextSearchParams.delete("statuses");
        nextSearchParams.delete("positions");
        nextSearchParams.delete("applicationTypes");
        nextSearchParams.delete("sort");
        nextSearchParams.set("page", String(DEFAULT_APPLICATIONS_PAGE));
        nextSearchParams.set("size", String(requestedPageSize));

        setSearchParams(nextSearchParams);
    };

    /** Adds or removes one value of a multi-select filter like "statuses" and goes back to the first page. */
    const toggleMultiSelectFilter = (paramName: MultiSelectFilterParam, selectedValues: readonly string[], value: string) => {
        const nextSearchParams = new URLSearchParams(searchParams);

        if (selectedValues.includes(value)) {
            // Removes every copy of this value and leaves the param's other values alone.
            nextSearchParams.delete(paramName, value);
        } else {
            nextSearchParams.append(paramName, value);
        }

        nextSearchParams.set("page", String(DEFAULT_APPLICATIONS_PAGE));
        nextSearchParams.set("size", String(requestedPageSize));
        setSearchParams(nextSearchParams);
    };

    const updateStatusFilter = (status: Status) =>
        toggleMultiSelectFilter("statuses", requestedStatuses, status);

    const updatePositionFilter = (position: Position) =>
        toggleMultiSelectFilter("positions", requestedPositions, position);

    const updateApplicationTypeFilter = (applicationType: ApplicationType) =>
        toggleMultiSelectFilter("applicationTypes", requestedApplicationTypes, applicationType);


    return {
        requestedName,
        showFavoritesOnly,
        showStaleOnly,
        requestedStatuses,
        requestedPositions,
        requestedApplicationTypes,
        requestedSort,
        activeFilterCount,
        requestedPage,
        requestedPageSize,
        allJobApplicationsParams,
        APPLICATIONS_PAGE_SIZE_OPTIONS,
        DEFAULT_APPLICATIONS_PAGE,
        DEFAULT_APPLICATIONS_PAGE_SIZE,

        updatePaginationParams,
        updatePageSizeParam,
        updateFavoritesFilter,
        updateStaleFilter,
        updateSortParam,
        resetFilters,
        updateStatusFilter,
        updatePositionFilter,
        updateApplicationTypeFilter,
        handleSearch,
    };
}