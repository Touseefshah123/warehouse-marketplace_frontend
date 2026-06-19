
export const composeAddress = (address: any, full: boolean = false) => {
    if (!address) return "";
    return `${full ? address.streetAddress + ', ' : ''}${address.city}, ${address.country}`;
}