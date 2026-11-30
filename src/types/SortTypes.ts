const SortTypes = {
    DEFAULT: "Domyślnie",
    NAME_ASC: "Nazwy",
    PRICE_ASC: "Cena (rosnąco)",
    PRICE_DESC: "Cena (malejąco)",
} as const;

export type SortTypes = (typeof SortTypes)[keyof typeof SortTypes];
export default SortTypes;