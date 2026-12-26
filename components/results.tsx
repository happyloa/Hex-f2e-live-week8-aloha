"use client";

import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  cityCount,
  hotelHref,
  hotels,
  money,
  stayQuery,
  type Hotel,
  type Query,
  type Stay,
} from "@/lib/catalog";
import { Dialog, openDialog, useCloseOnTablet } from "./dialog";
import { Icon, Stars } from "./icon";
import { Photo } from "./photo";

const filterGroups = [
  {
    id: "deals",
    name: "Deals",
    options: ["Free cancellation", "No prepayment", "Special offers"],
  },
  {
    id: "features",
    name: "Popular Filter",
    options: ["Breakfast included", "Free Wi-Fi", "Swimming pool"],
  },
  {
    id: "ratings",
    name: "Rating",
    options: ["5", "4", "3", "2", "1", "Unrated"],
  },
  {
    id: "types",
    name: "Stay Type",
    options: ["Hotel", "Apartment", "Unique", "Hostel"],
  },
] as const;
type Group = (typeof filterGroups)[number]["id"];
type Filters = Record<Group, string[]> & { min: number; max: number };
/** Ends of the budget slider. The upper end stands for "and above" */
const budget = { min: 800, max: 4000 };
const initialFilters: Filters = {
  deals: [],
  features: [],
  ratings: [],
  types: [],
  ...budget,
};
const sorts: { label: string; compare: (a: Hotel, b: Hotel) => number }[] = [
  { label: "Recommended", compare: () => 0 },
  { label: "Lowest Price", compare: (a, b) => a.price - b.price },
  {
    label: "Best Value",
    compare: (a, b) => b.rating / b.price - a.rating / a.price,
  },
  {
    label: "Distance to City Center",
    compare: (a, b) => a.distance - b.distance,
  },
];
const lastPage = 9;

type View = { page: number; sort: number; filters: Filters };

/** Page, sort order and filters that `writeView` left in the address */
function readView(query: Query): View {
  const picked = (group: (typeof filterGroups)[number]) =>
    [query[group.id] ?? []]
      .flat()
      .filter((value) => (group.options as readonly string[]).includes(value));
  const [deals, features, ratings, types] = filterGroups.map(picked);
  const number = (key: string, fallback: number, min: number, max: number) =>
    Math.max(min, Math.min(max, Math.round(Number(query[key])) || fallback));
  const max = number("max", budget.max, budget.min, budget.max);
  return {
    page: number("page", 1, 1, lastPage),
    sort: Math.max(
      0,
      sorts.findIndex(({ label }) => label === query.sort),
    ),
    filters: {
      deals,
      features,
      ratings,
      types,
      min: number("min", budget.min, budget.min, max),
      max,
    },
  };
}

/** Puts everything that differs from the default view into `query` */
function writeView(query: URLSearchParams, { page, sort, filters }: View) {
  const set = (key: string, values: (string | number)[]) => {
    query.delete(key);
    for (const value of values) query.append(key, String(value));
  };
  set("page", page > 1 ? [page] : []);
  set("sort", sort > 0 ? [sorts[sort].label] : []);
  for (const { id } of filterGroups) set(id, filters[id]);
  set("min", filters.min > budget.min ? [filters.min] : []);
  set("max", filters.max < budget.max ? [filters.max] : []);
}

/** One list of page links per breakpoint */
const pageLists = [
  { slots: 4, className: "md:hidden" },
  { slots: 5, className: "hidden md:flex lg:hidden" },
  { slots: 8, className: "hidden lg:flex" },
];

/** Page links with null for a gap. `slots` is how many fit the screen */
function pageItems(page: number, slots: number) {
  const run = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, index) => from + index);
  const edge = slots - 2;
  if (page <= edge) return [...run(1, edge), null, lastPage];
  if (page > lastPage - edge)
    return [1, null, ...run(lastPage - edge + 1, lastPage)];
  return [1, null, page, null, lastPage];
}

function PriceInput({
  label,
  value,
  onCommit,
}: {
  label: string;
  value: number;
  onCommit: (value: number) => void;
}) {
  const [draft, setDraft] = useState<string>();
  return (
    <label>
      {label}
      <span>
        TWD
        <input
          type="text"
          inputMode="numeric"
          value={
            draft ??
            value.toLocaleString("en-US") + (value === budget.max ? "+" : "")
          }
          onChange={(event) => setDraft(event.target.value.replace(/\D/g, ""))}
          onBlur={() => {
            if (draft) onCommit(Number(draft));
            setDraft(undefined);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.blur();
          }}
        />
      </span>
    </label>
  );
}

function FilterPanel({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (filters: Filters, sliding?: boolean) => void;
}) {
  const setMin = (value: number, sliding?: boolean) =>
    onChange(
      {
        ...filters,
        min: Math.max(budget.min, Math.min(filters.max, value)),
      },
      sliding,
    );
  const setMax = (value: number, sliding?: boolean) =>
    onChange(
      {
        ...filters,
        max: Math.min(budget.max, Math.max(filters.min, value)),
      },
      sliding,
    );
  const position = (value: number) =>
    ((value - budget.min) / (budget.max - budget.min)) * 100 + "%";
  return (
    <div className="filter-panel">
      {filterGroups.map((group) => (
        <Fragment key={group.id}>
          {group.id === "ratings" && (
            <fieldset>
              <legend>Budget</legend>
              <div
                className="budget-track"
                style={
                  {
                    "--from": position(filters.min),
                    "--to": position(filters.max),
                  } as CSSProperties
                }
              >
                <input
                  aria-label="Minimum budget"
                  type="range"
                  {...budget}
                  step="10"
                  value={filters.min}
                  // Keeps the lower handle in reach when both sit on the right
                  className={
                    filters.min > (budget.min + budget.max) / 2
                      ? "z-1"
                      : undefined
                  }
                  onChange={(event) => setMin(Number(event.target.value), true)}
                />
                <input
                  aria-label="Maximum budget"
                  type="range"
                  {...budget}
                  step="10"
                  value={filters.max}
                  onChange={(event) => setMax(Number(event.target.value), true)}
                />
              </div>
              <div className="budget-inputs">
                <PriceInput
                  label="Min price"
                  value={filters.min}
                  onCommit={setMin}
                />
                <span aria-hidden="true">-</span>
                <PriceInput
                  label="Max price"
                  value={filters.max}
                  onCommit={setMax}
                />
              </div>
            </fieldset>
          )}
          <fieldset>
            <legend>{group.name}</legend>
            {group.options.map((option) => {
              const selected = filters[group.id].includes(option);
              return (
                <label className="filter-option" key={option}>
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() =>
                      onChange({
                        ...filters,
                        [group.id]: selected
                          ? filters[group.id].filter(
                              (value) => value !== option,
                            )
                          : [...filters[group.id], option],
                      })
                    }
                  />
                  {group.id === "ratings" && option !== "Unrated" ? (
                    <>
                      <Stars rating={Number(option)} />
                      <span>{option}.0</span>
                    </>
                  ) : (
                    option
                  )}
                </label>
              );
            })}
          </fieldset>
        </Fragment>
      ))}
    </div>
  );
}

function HotelCard({
  hotel,
  stay,
  priority,
}: {
  hotel: Hotel;
  stay: Stay;
  priority: boolean;
}) {
  const href = hotelHref(hotel.slug, stay);
  return (
    <article className="hotel-card">
      <a className="hotel-photo" href={href} aria-label={hotel.name}>
        <Photo
          asset={hotel.photo}
          priority={priority}
          sizes="(min-width: 1024px) 255px, 150px"
        />
      </a>
      <div className="hotel-body">
        <div className="hotel-title">
          <p>
            {hotel.area}, {hotel.city}
            <span>・{hotel.distance} km from center</span>
          </p>
          <h2>
            <a href={href}>{hotel.name}</a>
          </h2>
        </div>
        <p className="hotel-rating">
          <Stars rating={hotel.rating} /> {hotel.rating}.0 ({hotel.reviews})
        </p>
        <p className="hotel-room">
          <strong>{hotel.room}</strong>
          <small>2 guests・{hotel.bed}</small>
        </p>
        <ul className="hotel-tags">
          {hotel.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <p className="hotel-price">
          <small>per night</small>
          {hotel.was && <del>{money(hotel.was)}</del>}
          <strong>
            {hotel.was ? (
              <>
                TWD <span>{money(hotel.price).slice(4)}</span>
              </>
            ) : (
              money(hotel.price)
            )}
          </strong>
        </p>
      </div>
    </article>
  );
}

export function Results({ stay, query }: { stay: Stay; query: Query }) {
  const [interactive, setInteractive] = useState(false);
  const [view, setView] = useState(() => readView(query));
  const { page, sort, filters } = view;
  const [draft, setDraft] = useState(filters);
  const saveTimer = useRef<number>(undefined);
  const heading = useRef<HTMLHeadingElement>(null);
  const filterDialog = useRef<HTMLDialogElement>(null);
  const sortDialog = useRef<HTMLDialogElement>(null);
  useCloseOnTablet(filterDialog);
  useCloseOnTablet(sortDialog);
  useEffect(() => {
    setInteractive(true);
  }, []);
  useEffect(() => {
    // Corrects an address that asked for something this page cannot show
    const url = new URL(window.location.href);
    const before = url.searchParams.toString();
    for (const [key, value] of stayQuery(stay))
      if (url.searchParams.has(key)) url.searchParams.set(key, value);
    writeView(url.searchParams, view);
    if (url.searchParams.toString() !== before)
      window.history.replaceState(window.history.state, "", url);
  }, []);
  const cityHotels = hotels.filter((hotel) => hotel.city === stay.destination);
  const filterHotels = (values: Filters) =>
    cityHotels.filter((hotel) => {
      const dealTags = hotel.was
        ? [...hotel.tags, "Special offers"]
        : hotel.tags;
      return (
        values.deals.every((tag) => dealTags.includes(tag)) &&
        values.features.every((feature) => hotel.features.includes(feature)) &&
        (!values.ratings.length ||
          values.ratings.includes(String(hotel.rating))) &&
        (!values.types.length || values.types.includes(hotel.type)) &&
        (values.min === budget.min || hotel.price >= values.min) &&
        (values.max === budget.max || hotel.price <= values.max)
      );
    });
  const matching = filterHotels(filters).sort(sorts[sort].compare);
  const unfiltered = matching.length === cityHotels.length;
  const total = cityCount(stay.destination) ?? cityHotels.length;

  /** Shows a view and keeps it in the address for Back and reload */
  function show(next: View, sliding?: boolean) {
    setView(next);
    const save = () => {
      const url = new URL(window.location.href);
      writeView(url.searchParams, next);
      window.history.replaceState(window.history.state, "", url);
    };
    window.clearTimeout(saveTimer.current);
    // Browsers limit how often the address may change, so a slider drag is
    // saved once it rests
    if (sliding) saveTimer.current = window.setTimeout(save, 150);
    else save();
  }

  const applyFilters = (next: Filters, sliding?: boolean) =>
    show({ ...view, filters: next, page: 1 }, sliding);
  const applySort = (next: number) => show({ ...view, sort: next, page: 1 });

  function goToPage(next: number) {
    show({ ...view, page: next });
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView();
  }

  return (
    <div className="site-container results-layout">
      <h1 ref={heading} tabIndex={-1}>
        {stay.destination}
        {matching.length > 0 && (
          <sup>
            {unfiltered ? total.toLocaleString("en-US") : matching.length}
          </sup>
        )}
      </h1>
      <div className="mobile-result-controls">
        <button
          type="button"
          disabled={!interactive}
          onClick={(event) => {
            setDraft(filters);
            openDialog(filterDialog, event.currentTarget);
          }}
        >
          <Icon name="filter" /> Filter
        </button>
        <button
          type="button"
          disabled={!interactive}
          onClick={(event) => openDialog(sortDialog, event.currentTarget)}
        >
          <Icon name="sort" /> Sort
        </button>
      </div>
      <nav className="sort-controls" aria-label="Sort results">
        {sorts.map(({ label }, index) => (
          <button
            type="button"
            key={label}
            aria-pressed={sort === index}
            onClick={() => applySort(index)}
          >
            {label}
          </button>
        ))}
      </nav>
      <aside className="desktop-filters" aria-label="Filter results">
        <FilterPanel filters={filters} onChange={applyFilters} />
      </aside>
      <div className="result-list" aria-live="polite">
        {matching.map((hotel, index) => (
          <HotelCard
            hotel={hotel}
            key={hotel.slug}
            stay={stay}
            priority={index === 0}
          />
        ))}
        {matching.length === 0 && (
          <div className="empty-result">
            <h2>No stays match these filters</h2>
            <p>Try fewer filters or a wider budget.</p>
            <button
              type="button"
              className="button button-outline"
              onClick={() => applyFilters(initialFilters)}
            >
              Clear filters
            </button>
          </div>
        )}
        {unfiltered && page > 1 && (
          <p className="result-note">
            Sample data: page {page} lists the same hotels as page 1.
          </p>
        )}
        {unfiltered && (
          <nav className="pagination" aria-label="Result pages">
            <button
              type="button"
              className="button button-outline button-small"
              disabled={page === 1}
              aria-label="Previous page"
              onClick={() => goToPage(page - 1)}
            >
              <span>Previous</span>
              <Icon name="left" />
            </button>
            {pageLists.map(({ slots, className }) => (
              <ol className={"page-numbers " + className} key={slots}>
                {pageItems(page, slots).map((item, index) => (
                  <li key={index}>
                    {item ? (
                      <button
                        type="button"
                        aria-label={"Page " + item}
                        aria-current={item === page ? "page" : undefined}
                        onClick={() => goToPage(item)}
                      >
                        {item}
                      </button>
                    ) : (
                      "…"
                    )}
                  </li>
                ))}
              </ol>
            ))}
            <button
              type="button"
              className="button button-small"
              disabled={page === lastPage}
              aria-label="Next page"
              onClick={() => goToPage(page + 1)}
            >
              <span>Next</span>
              <Icon name="right" />
            </button>
          </nav>
        )}
      </div>
      <Dialog
        ref={filterDialog}
        className="mobile-filter-dialog"
        aria-labelledby="filter-title"
      >
        <div className="dialog-heading">
          <h2 id="filter-title">
            <Icon name="filter" /> Filter
          </h2>
          <button
            className="icon-button"
            aria-label="Close filters"
            onClick={() => filterDialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <FilterPanel filters={draft} onChange={setDraft} />
        <div className="mobile-filter-actions">
          <h3>Find {filterHotels(draft).length} results</h3>
          <button
            className="button button-outline"
            onClick={() => setDraft(initialFilters)}
          >
            Clear
          </button>
          <button
            className="button"
            // A tap may leave the focus in a price field, which saves on blur
            onPointerDown={(event) => event.currentTarget.focus()}
            onClick={() => {
              applyFilters(draft);
              filterDialog.current?.close();
            }}
          >
            Filter
          </button>
        </div>
      </Dialog>
      <Dialog
        ref={sortDialog}
        className="panel-dialog"
        aria-labelledby="sort-title"
      >
        <div className="dialog-heading">
          <h2 id="sort-title">Sort</h2>
          <button
            className="icon-button"
            aria-label="Close sort options"
            onClick={() => sortDialog.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="mobile-sort-options">
          {sorts.map(({ label }, index) => (
            <button
              key={label}
              aria-pressed={sort === index}
              onClick={() => {
                applySort(index);
                sortDialog.current?.close();
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
