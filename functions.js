export function capitalise(str) {
    return str.length <= 0 ? str : str.charAt(0).toUpperCase() + str.slice(1);
}