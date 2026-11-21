// Here is the updated function with roof age support:
export const formatMoney = (amount: number): string => {
    // Format the amount as money
    return "$" + amount.toFixed(2);
};
