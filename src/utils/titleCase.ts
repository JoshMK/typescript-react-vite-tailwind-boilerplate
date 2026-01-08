export const titleCase = (str: string) => {
    const arr = str.substring(1).replaceAll("-", " ").split(" ");
    const newString = arr.map((el) => `${el.charAt(0).toUpperCase()}${el.substring(1)}`).join(" ");
    return newString;
};
