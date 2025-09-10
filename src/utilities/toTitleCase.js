function toTitleCase(str) {
    const lower = str.toLowerCase();
    const words = lower.split(" ");
    const capitalized = words.map(
        (word) => word.charAt(0).toUpperCase() + word.slice(1)
    );
    return capitalized.join(" ");
}
export { toTitleCase };
