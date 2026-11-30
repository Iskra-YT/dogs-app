const FilterTypes = {
    NONE: "Brak",
    SMALL: "Mały",
    MEDIUM: "Średni",
    BIG: "Duży",
} as const;

export type FilterTypes = (typeof FilterTypes)[keyof typeof FilterTypes];
export default FilterTypes;